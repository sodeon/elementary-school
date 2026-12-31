#!/usr/bin/env node
/**
 * Canonical Storybook Micro-Motion Loop Generator, Tripod-Lock Stabilizer & Jitter Auditor
 *
 * Why this exists:
 *   Gemini Omni 1.2 Flash uses a 4x temporal latent VAE (24fps / 4 = 6Hz). On static
 *   illustrated backgrounds (first_frame === last_frame), the VAE decoder introduces a
 *   systematic 4-frame periodic horizontal phase shift (~0.8-1.6px) + tiny scale breathing.
 *   Traditional 2fps visual inspection misses this completely because 2fps samples every
 *   12th frame (exact harmonic of 4).
 *
 *   This tool bakes 4-DOF Affine Sub-Pixel Tripod Lock (tx, ty, sx, sy) directly into the
 *   generation pipeline in a SINGLE Catmull-Rom bicubic pass (1080p raw -> 720p final),
 *   so every newly generated clip is born rock-steady (<0.10px) with zero double-resampling blur.
 *
 * Commands:
 *   1. Generate a rock-steady loop from a base illustration (wraps ~/.local/bin/gemini-api):
 *        node tools/gen-storybook-loop.mjs generate \
 *          --first assets/scene.jpg --prompt "Gentle micro-motion..." --out assets/anim/scene-loop.mp4 \
 *          [--duration 4] [--resolution 1080p] [--poster assets/scene-poster.jpg]
 *
 *   2. Stabilize an existing MP4 clip in-place or to a new path:
 *        node tools/gen-storybook-loop.mjs stabilize \
 *          --in assets/anim/clip.mp4 --out assets/anim/clip.mp4 \
 *          [--preserve-rect x,y,w,h] [--feather 22]
 *
 *   3. Audit all MP4 clips in a directory (or single file):
 *        node tools/gen-storybook-loop.mjs audit [assets/anim]
 */

import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const OUT_W = 1280;
const OUT_H = 720;
const EST_W = 640;
const EST_H = 360;

const TRIPOD_PROMPT_PREFIX =
  'STRICT LOCKED-OFF STATIC TRIPOD CAMERA: 0% camera pan, 0% zoom, 0% tilt, 0% handheld sway, 0% lens breathing, 0% frame shift. ' +
  'All walls, furniture, easels, railings, floor lines, frames, and outer borders stay completely pixel-frozen. ' +
  'Seamless 4-second loop returning smoothly to the exact first/last frame. Only subtle, gentle localized living motion: ';

function parseArgs(argv) {
  const cmd = argv[0] || 'help';
  const flags = {};
  const pos = [];
  for (let i = 1; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const k = a.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        flags[k] = true;
      } else {
        flags[k] = next;
        i++;
      }
    } else {
      pos.push(a);
    }
  }
  return { cmd, flags, pos };
}

function parseRect(str) {
  if (!str) return null;
  const parts = str.split(',').map(Number);
  if (parts.length !== 4 || parts.some((n) => !Number.isFinite(n))) {
    throw new Error(`Invalid --preserve-rect "${str}" (expected x,y,w,h)`);
  }
  return { x: parts[0], y: parts[1], w: parts[2], h: parts[3] };
}

function probeVideo(filePath) {
  const out = execFileSync('ffprobe', [
    '-v', 'error',
    '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height,r_frame_rate,nb_frames',
    '-of', 'json',
    filePath,
  ], { encoding: 'utf8' });
  const st = JSON.parse(out).streams[0];
  return {
    width: Number(st.width),
    height: Number(st.height),
    fps: st.r_frame_rate || '24/1',
    nbFrames: Number(st.nb_frames || 0),
  };
}

function sampleBilinearGray(img, w, h, x, y) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const i00 = y0 * w + x0;
  return (1 - fy) * ((1 - fx) * img[i00] + fx * img[i00 + 1]) +
         fy * ((1 - fx) * img[i00 + w] + fx * img[i00 + w + 1]);
}

/**
 * Solve 4x4 symmetric positive-definite linear system via Gaussian elimination with partial pivoting.
 */
function solve4x4(A, b) {
  const M = [
    [A[0], A[1], A[2], A[3], b[0]],
    [A[4], A[5], A[6], A[7], b[1]],
    [A[8], A[9], A[10], A[11], b[2]],
    [A[12], A[13], A[14], A[15], b[3]],
  ];
  for (let col = 0; col < 4; col++) {
    let piv = col;
    for (let r = col + 1; r < 4; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r;
    }
    if (Math.abs(M[piv][col]) < 1e-10) return [0, 0, 0, 0];
    if (piv !== col) [M[col], M[piv]] = [M[piv], M[col]];
    const div = M[col][col];
    for (let c = col; c < 5; c++) M[col][c] /= div;
    for (let r = 0; r < 4; r++) {
      if (r === col) continue;
      const f = M[r][col];
      for (let c = col; c < 5; c++) M[r][c] -= f * M[col][c];
    }
  }
  return [M[0][4], M[1][4], M[2][4], M[3][4]];
}

/**
 * Estimate per-frame 4-DOF affine warp (dx, dy, sx, sy) relative to Frame 0
 * in normalized 1280x720 pixel coordinates:
 *   src_x = x + dx + sx * (x - 640)
 *   src_y = y + dy + sy * (y - 360)
 * Excludes preserveRect (if provided) so static pre-composited overlays do not bias estimation.
 */
function estimateAffineTrack(filePath, preserveRect = null) {
  const buf = execFileSync('ffmpeg', [
    '-v', 'error', '-i', filePath,
    '-vf', `scale=${EST_W}:${EST_H}:flags=bicubic,format=gray`,
    '-f', 'rawvideo', '-',
  ], { maxBuffer: 256 * 1024 * 1024 });

  const fsize = EST_W * EST_H;
  const n = Math.floor(buf.length / fsize);
  const ref = new Float32Array(fsize);
  for (let i = 0; i < fsize; i++) ref[i] = buf[i];

  const gx = new Float32Array(fsize);
  const gy = new Float32Array(fsize);
  const pts = [];

  // Map preserveRect (1280x720) -> EST_W x EST_H with 24px exclusion margin
  let ex0 = -1, ex1 = -1, ey0 = -1, ey1 = -1;
  if (preserveRect) {
    const pad = 24;
    ex0 = (preserveRect.x - pad) * (EST_W / OUT_W);
    ey0 = (preserveRect.y - pad) * (EST_H / OUT_H);
    ex1 = (preserveRect.x + preserveRect.w + pad) * (EST_W / OUT_W);
    ey1 = (preserveRect.y + preserveRect.h + pad) * (EST_H / OUT_H);
  }

  for (let y = 6; y < EST_H - 6; y += 2) {
    for (let x = 6; x < EST_W - 6; x += 2) {
      if (preserveRect && x >= ex0 && x <= ex1 && y >= ey0 && y <= ey1) continue;
      const idx = y * EST_W + x;
      const ix = 0.5 * (ref[idx + 1] - ref[idx - 1]);
      const iy = 0.5 * (ref[idx + EST_W] - ref[idx - EST_W]);
      gx[idx] = ix;
      gy[idx] = iy;
      if (ix * ix + iy * iy > 36) pts.push(x, y);
    }
  }

  const cx0 = EST_W * 0.5;
  const cy0 = EST_H * 0.5;
  const scaleTo720 = OUT_W / EST_W; // 2.0

  const track = [{ dx: 0, dy: 0, sx: 0, sy: 0 }];
  const cur = new Float32Array(fsize);

  for (let f = 1; f < n; f++) {
    const off = f * fsize;
    for (let i = 0; i < fsize; i++) cur[i] = buf[off + i];

    let dx = 0, dy = 0, sx = 0, sy = 0;
    for (let iter = 0; iter < 8; iter++) {
      const H = new Float64Array(16);
      const b = new Float64Array(4);
      const sigma2 = iter < 3 ? 225.0 : 100.0; // Tighten Cauchy kernel on later iterations
      for (let k = 0; k < pts.length; k += 2) {
        const x = pts[k];
        const y = pts[k + 1];
        const rx = x - cx0;
        const ry = y - cy0;
        const wx = x + dx + sx * rx;
        const wy = y + dy + sy * ry;
        if (wx < 2 || wx >= EST_W - 3 || wy < 2 || wy >= EST_H - 3) continue;
        const idx = y * EST_W + x;
        const ix = gx[idx];
        const iy = gy[idx];
        const err = sampleBilinearGray(cur, EST_W, EST_H, wx, wy) - ref[idx];
        const w = 1.0 / (1.0 + (err * err) / sigma2);

        const j0 = ix;
        const j1 = iy;
        const j2 = ix * rx;
        const j3 = iy * ry;

        H[0] += w * j0 * j0; H[1] += w * j0 * j1; H[2] += w * j0 * j2; H[3] += w * j0 * j3;
        H[5] += w * j1 * j1; H[6] += w * j1 * j2; H[7] += w * j1 * j3;
        H[10] += w * j2 * j2; H[11] += w * j2 * j3;
        H[15] += w * j3 * j3;

        b[0] -= w * j0 * err;
        b[1] -= w * j1 * err;
        b[2] -= w * j2 * err;
        b[3] -= w * j3 * err;
      }
      // Mirror symmetric upper triangle + tiny Tikhonov regularization on scale terms
      H[4] = H[1]; H[8] = H[2]; H[9] = H[6]; H[12] = H[3]; H[13] = H[7]; H[14] = H[11];
      H[10] += 1e-2;
      H[15] += 1e-2;

      const [ddx, ddy, dsx, dsy] = solve4x4(H, b);
      dx += ddx;
      dy += ddy;
      sx += dsx;
      sy += dsy;
      if (Math.abs(ddx) < 1e-4 && Math.abs(ddy) < 1e-4 && Math.abs(dsx) < 1e-6 && Math.abs(dsy) < 1e-6) break;
    }

    // Clamp to safe physical bounds
    const dx720 = Math.max(-6, Math.min(6, dx * scaleTo720));
    const dy720 = Math.max(-6, Math.min(6, dy * scaleTo720));
    const sxClamped = Math.max(-0.006, Math.min(0.006, sx));
    const syClamped = Math.max(-0.006, Math.min(0.006, sy));
    track.push({ dx: dx720, dy: dy720, sx: sxClamped, sy: syClamped });
  }

  return track;
}

function summarizeTrack(track) {
  let minX = 0, maxX = 0, minY = 0, maxY = 0;
  let maxStepX = 0, maxStepY = 0, sumSqX = 0, sumSqY = 0;
  for (let i = 0; i < track.length; i++) {
    const t = track[i];
    if (t.dx < minX) minX = t.dx;
    if (t.dx > maxX) maxX = t.dx;
    if (t.dy < minY) minY = t.dy;
    if (t.dy > maxY) maxY = t.dy;
    if (i > 0) {
      const sx = Math.abs(t.dx - track[i - 1].dx);
      const sy = Math.abs(t.dy - track[i - 1].dy);
      if (sx > maxStepX) maxStepX = sx;
      if (sy > maxStepY) maxStepY = sy;
      sumSqX += sx * sx;
      sumSqY += sy * sy;
    }
  }
  const n = track.length;
  return {
    n,
    ptpX: maxX - minX,
    ptpY: maxY - minY,
    maxStepX,
    maxStepY,
    rmsX: n > 1 ? Math.sqrt(sumSqX / (n - 1)) : 0,
    rmsY: n > 1 ? Math.sqrt(sumSqY / (n - 1)) : 0,
  };
}

/**
 * Catmull-Rom cubic kernel weights for fractional offset t in [0, 1).
 */
function cubicWeights(t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return [
    -0.5 * t + t2 - 0.5 * t3,
    1.0 - 2.5 * t2 + 1.5 * t3,
    0.5 * t + 2.0 * t2 - 1.5 * t3,
    -0.5 * t2 + 0.5 * t3,
  ];
}

/**
 * Build smooth cosine-feathered alpha mask (0 = warp/stabilize, 1 = keep unwarped original overlay)
 */
function buildPreserveMask(rect, feather = 22) {
  if (!rect) return null;
  const mask = new Float32Array(OUT_W * OUT_H);
  const x0 = rect.x, y0 = rect.y, x1 = rect.x + rect.w, y1 = rect.y + rect.h;
  const smooth = (t) => {
    const c = Math.max(0, Math.min(1, t));
    return 0.5 - 0.5 * Math.cos(Math.PI * c);
  };
  for (let y = 0; y < OUT_H; y++) {
    const wy = Math.min(smooth((y - y0) / feather), smooth((y1 - y) / feather));
    if (wy <= 0) continue;
    const row = y * OUT_W;
    for (let x = 0; x < OUT_W; x++) {
      const wx = Math.min(smooth((x - x0) / feather), smooth((x1 - x) / feather));
      if (wx > 0) mask[row + x] = wx * wy;
    }
  }
  return mask;
}

/**
 * Single-pass Catmull-Rom bicubic 4-DOF affine tripod-lock warp -> 1280x720 H.264 MP4.
 * Reads native resolution (e.g. 1920x1080 or 1280x720) and outputs directly to 1280x720
 * in ONE resampling pass (zero double-resampling blur!).
 */
async function stabilizeVideo(inPath, outPath, opts = {}) {
  const preserveRect = opts.preserveRect || null;
  const feather = opts.feather || 22;
  const crf = String(opts.crf || 21);

  const info = probeVideo(inPath);
  const srcW = info.width;
  const srcH = info.height;
  const scaleX = srcW / OUT_W;
  const scaleY = srcH / OUT_H;

  const track = estimateAffineTrack(inPath, preserveRect);
  const before = summarizeTrack(track);

  // Decode native RGB24 stream frame by frame via streaming child process
  // and pipe warped 1280x720 RGB24 directly into ffmpeg encoder!
  const tmpOut = outPath + `.tmp.${Date.now()}.mp4`;
  const preserveMask = buildPreserveMask(preserveRect, feather);

  // Precompute per-row / per-col mappings efficiently inside each frame
  const dec = spawn('ffmpeg', [
    '-v', 'error', '-i', inPath,
    '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-',
  ], { stdio: ['ignore', 'pipe', 'inherit'] });

  const enc = spawn('ffmpeg', [
    '-y', '-v', 'error',
    '-f', 'rawvideo', '-pix_fmt', 'rgb24',
    '-s', `${OUT_W}x${OUT_H}`, '-r', info.fps,
    '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', crf,
    '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart',
    tmpOut,
  ], { stdio: ['pipe', 'ignore', 'inherit'] });

  const srcFrameBytes = srcW * srcH * 3;
  const outFrame = Buffer.allocUnsafe(OUT_W * OUT_H * 3);
  const srcIdxX = new Int32Array(OUT_W * 4);
  const srcWtX = new Float32Array(OUT_W * 4);

  // Separate buffers if preserveMask is used AND src != OUT (usually preserveMask is on 720p)
  const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

  let frameIdx = 0;
  let pendingChunks = [];
  let pendingLen = 0;

  function warpFrame(srcBuf, t) {
    const { dx, dy, sx, sy } = t;
    const isIdentity = (Math.abs(dx) < 1e-5 && Math.abs(dy) < 1e-5 && Math.abs(sx) < 1e-7 && Math.abs(sy) < 1e-7 && srcW === OUT_W && srcH === OUT_H);
    if (isIdentity) {
      srcBuf.copy(outFrame, 0, 0, outFrame.length);
      return;
    }

    // Precompute X bicubic tap indices & weights for all 1280 columns!
    // Mapping: out x -> base720 = x + dx + sx*(x - 640), then to native src coords:
    // src_x = (base720 + 0.5) * scaleX - 0.5
    const cx = OUT_W * 0.5;
    const cy = OUT_H * 0.5;
    for (let x = 0; x < OUT_W; x++) {
      const x720 = x + dx + sx * (x - cx);
      const sxPos = clamp((x720 + 0.5) * scaleX - 0.5, 0, srcW - 1.0001);
      const ix = Math.floor(sxPos);
      const fx = sxPos - ix;
      const w = cubicWeights(fx);
      const base = x * 4;
      srcIdxX[base] = clamp(ix - 1, 0, srcW - 1) * 3;
      srcIdxX[base + 1] = clamp(ix, 0, srcW - 1) * 3;
      srcIdxX[base + 2] = clamp(ix + 1, 0, srcW - 1) * 3;
      srcIdxX[base + 3] = clamp(ix + 2, 0, srcW - 1) * 3;
      srcWtX[base] = w[0];
      srcWtX[base + 1] = w[1];
      srcWtX[base + 2] = w[2];
      srcWtX[base + 3] = w[3];
    }

    const rowStride = srcW * 3;
    for (let y = 0; y < OUT_H; y++) {
      const y720 = y + dy + sy * (y - cy);
      const syPos = clamp((y720 + 0.5) * scaleY - 0.5, 0, srcH - 1.0001);
      const iy = Math.floor(syPos);
      const fy = syPos - iy;
      const wy = cubicWeights(fy);
      const r0 = clamp(iy - 1, 0, srcH - 1) * rowStride;
      const r1 = clamp(iy, 0, srcH - 1) * rowStride;
      const r2 = clamp(iy + 1, 0, srcH - 1) * rowStride;
      const r3 = clamp(iy + 2, 0, srcH - 1) * rowStride;
      const wy0 = wy[0], wy1 = wy[1], wy2 = wy[2], wy3 = wy[3];

      const outRow = y * OUT_W * 3;
      const maskRow = preserveMask ? y * OUT_W : -1;

      for (let x = 0; x < OUT_W; x++) {
        const b = x * 4;
        const x0 = srcIdxX[b], x1 = srcIdxX[b + 1], x2 = srcIdxX[b + 2], x3 = srcIdxX[b + 3];
        const wx0 = srcWtX[b], wx1 = srcWtX[b + 1], wx2 = srcWtX[b + 2], wx3 = srcWtX[b + 3];

        let rr = 0, gg = 0, bb = 0;
        // Row 0
        rr += wy0 * (wx0 * srcBuf[r0 + x0] + wx1 * srcBuf[r0 + x1] + wx2 * srcBuf[r0 + x2] + wx3 * srcBuf[r0 + x3]);
        gg += wy0 * (wx0 * srcBuf[r0 + x0 + 1] + wx1 * srcBuf[r0 + x1 + 1] + wx2 * srcBuf[r0 + x2 + 1] + wx3 * srcBuf[r0 + x3 + 1]);
        bb += wy0 * (wx0 * srcBuf[r0 + x0 + 2] + wx1 * srcBuf[r0 + x1 + 2] + wx2 * srcBuf[r0 + x2 + 2] + wx3 * srcBuf[r0 + x3 + 2]);
        // Row 1
        rr += wy1 * (wx0 * srcBuf[r1 + x0] + wx1 * srcBuf[r1 + x1] + wx2 * srcBuf[r1 + x2] + wx3 * srcBuf[r1 + x3]);
        gg += wy1 * (wx0 * srcBuf[r1 + x0 + 1] + wx1 * srcBuf[r1 + x1 + 1] + wx2 * srcBuf[r1 + x2 + 1] + wx3 * srcBuf[r1 + x3 + 1]);
        bb += wy1 * (wx0 * srcBuf[r1 + x0 + 2] + wx1 * srcBuf[r1 + x1 + 2] + wx2 * srcBuf[r1 + x2 + 2] + wx3 * srcBuf[r1 + x3 + 2]);
        // Row 2
        rr += wy2 * (wx0 * srcBuf[r2 + x0] + wx1 * srcBuf[r2 + x1] + wx2 * srcBuf[r2 + x2] + wx3 * srcBuf[r2 + x3]);
        gg += wy2 * (wx0 * srcBuf[r2 + x0 + 1] + wx1 * srcBuf[r2 + x1 + 1] + wx2 * srcBuf[r2 + x2 + 1] + wx3 * srcBuf[r2 + x3 + 1]);
        bb += wy2 * (wx0 * srcBuf[r2 + x0 + 2] + wx1 * srcBuf[r2 + x1 + 2] + wx2 * srcBuf[r2 + x2 + 2] + wx3 * srcBuf[r2 + x3 + 2]);
        // Row 3
        rr += wy3 * (wx0 * srcBuf[r3 + x0] + wx1 * srcBuf[r3 + x1] + wx2 * srcBuf[r3 + x2] + wx3 * srcBuf[r3 + x3]);
        gg += wy3 * (wx0 * srcBuf[r3 + x0 + 1] + wx1 * srcBuf[r3 + x1 + 1] + wx2 * srcBuf[r3 + x2 + 1] + wx3 * srcBuf[r3 + x3 + 1]);
        bb += wy3 * (wx0 * srcBuf[r3 + x0 + 2] + wx1 * srcBuf[r3 + x1 + 2] + wx2 * srcBuf[r3 + x2 + 2] + wx3 * srcBuf[r3 + x3 + 2]);

        let R = rr < 0 ? 0 : rr > 255 ? 255 : Math.round(rr);
        let G = gg < 0 ? 0 : gg > 255 ? 255 : Math.round(gg);
        let B = bb < 0 ? 0 : bb > 255 ? 255 : Math.round(bb);

        const oi = outRow + x * 3;
        if (preserveMask && srcW === OUT_W && srcH === OUT_H) {
          const a = preserveMask[maskRow + x];
          if (a > 0) {
            if (a >= 0.999) {
              R = srcBuf[oi]; G = srcBuf[oi + 1]; B = srcBuf[oi + 2];
            } else {
              const ia = 1 - a;
              R = Math.round(R * ia + srcBuf[oi] * a);
              G = Math.round(G * ia + srcBuf[oi + 1] * a);
              B = Math.round(B * ia + srcBuf[oi + 2] * a);
            }
          }
        }
        outFrame[oi] = R;
        outFrame[oi + 1] = G;
        outFrame[oi + 2] = B;
      }
    }
  }

  await new Promise((resolve, reject) => {
    let writing = Promise.resolve();
    dec.stdout.on('data', (chunk) => {
      pendingChunks.push(chunk);
      pendingLen += chunk.length;
      if (pendingLen >= srcFrameBytes) {
        dec.stdout.pause();
        const combined = Buffer.concat(pendingChunks, pendingLen);
        let offset = 0;
        const framesToProcess = [];
        while (offset + srcFrameBytes <= combined.length) {
          framesToProcess.push(combined.subarray(offset, offset + srcFrameBytes));
          offset += srcFrameBytes;
        }
        const rem = combined.subarray(offset);
        pendingChunks = rem.length ? [rem] : [];
        pendingLen = rem.length;

        writing = writing.then(async () => {
          for (const fbuf of framesToProcess) {
            const t = track[Math.min(frameIdx, track.length - 1)];
            warpFrame(fbuf, t);
            frameIdx++;
            if (!enc.stdin.write(outFrame)) {
              await new Promise((r) => enc.stdin.once('drain', r));
            }
          }
          dec.stdout.resume();
        }).catch(reject);
      }
    });
    dec.on('error', reject);
    enc.on('error', reject);
    dec.on('close', (code) => {
      if (code !== 0) return reject(new Error(`ffmpeg decode exited ${code}`));
      writing.then(() => {
        enc.stdin.end();
      }).catch(reject);
    });
    enc.on('close', (code) => {
      if (code !== 0) return reject(new Error(`ffmpeg encode exited ${code}`));
      resolve();
    });
  });

  fs.renameSync(tmpOut, outPath);
  const afterTrack = estimateAffineTrack(outPath, preserveRect);
  const after = summarizeTrack(afterTrack);
  return { before, after };
}

async function cmdAudit(target) {
  const files = fs.statSync(target).isDirectory()
    ? fs.readdirSync(target).filter((f) => f.endsWith('.mp4')).sort().map((f) => path.join(target, f))
    : [target];

  console.log(`Auditing ${files.length} clip(s) (1280x720 px)...`);
  console.log(`${'CLIP'.padEnd(32)} ${'N'.padStart(3)} ${'PTP_X'.padStart(6)} ${'PTP_Y'.padStart(6)} ${'STEPX'.padStart(6)} ${'STEPY'.padStart(6)} ${'RMS_X'.padStart(6)} ${'RMS_Y'.padStart(6)}  STATUS`);
  console.log('-'.repeat(92));

  let failCount = 0;
  for (const f of files) {
    const r = summarizeTrack(estimateAffineTrack(f));
    const maxPtp = Math.max(r.ptpX, r.ptpY);
    const maxRms = Math.max(r.rmsX, r.rmsY);
    let status = '✅ STEADY';
    if (maxRms >= 0.12 || (maxPtp >= 0.45 && maxRms >= 0.08)) {
      status = '🔴 JITTER';
      failCount++;
    } else if (maxPtp >= 0.32 || maxRms >= 0.08) {
      status = '🟡 MILD';
    }
    console.log(
      `${path.basename(f).padEnd(32)} ${String(r.n).padStart(3)} ${r.ptpX.toFixed(2).padStart(6)} ${r.ptpY.toFixed(2).padStart(6)} ${r.maxStepX.toFixed(2).padStart(6)} ${r.maxStepY.toFixed(2).padStart(6)} ${r.rmsX.toFixed(2).padStart(6)} ${r.rmsY.toFixed(2).padStart(6)}  ${status}`
    );
  }
  console.log(`\nAudit complete: ${files.length - failCount}/${files.length} rock-steady, ${failCount} flagged 🔴.`);
  process.exit(failCount > 0 ? 1 : 0);
}

async function cmdStabilize(flags) {
  const inPath = flags.in;
  const outPath = flags.out || inPath;
  if (!inPath) throw new Error('Missing --in <video.mp4>');
  const preserveRect = parseRect(flags['preserve-rect']);
  const feather = flags.feather ? Number(flags.feather) : 22;
  const crf = flags.crf ? Number(flags.crf) : 21;

  const { before, after } = await stabilizeVideo(inPath, outPath, { preserveRect, feather, crf });
  console.log(
    `✅ ${path.basename(outPath).padEnd(30)} ` +
    `PTP (${before.ptpX.toFixed(2)},${before.ptpY.toFixed(2)}) -> (${after.ptpX.toFixed(2)},${after.ptpY.toFixed(2)}) px | ` +
    `RMS (${before.rmsX.toFixed(2)},${before.rmsY.toFixed(2)}) -> (${after.rmsX.toFixed(2)},${after.rmsY.toFixed(2)}) px`
  );
}

async function cmdGenerate(flags) {
  const first = flags.first;
  const last = flags.last || first;
  const outPath = flags.out;
  const prompt = flags.prompt;
  const duration = String(flags.duration || '4');
  const resolution = String(flags.resolution || '1080p');
  if (!first || !outPath || !prompt) {
    throw new Error('Usage: generate --first <img.jpg> --prompt "..." --out <out.mp4> [--last <img.jpg>] [--duration 4] [--resolution 1080p] [--poster <poster.jpg>]');
  }

  const geminiCli = path.join(os.homedir(), '.local/bin/gemini-api');
  if (!fs.existsSync(geminiCli)) {
    throw new Error(`gemini-api CLI not found at ${geminiCli}`);
  }

  const rawPath = flags['keep-raw'] || path.join(os.tmpdir(), `omni-raw-${Date.now()}.mp4`);
  const fullPrompt = prompt.startsWith('STRICT LOCKED-OFF') ? prompt : (TRIPOD_PROMPT_PREFIX + prompt);

  console.log(`🎬 [1/3] Generating ${resolution} ${duration}s loop via gemini-omni-1.2-flash...`);
  execFileSync(geminiCli, [
    'video', 'generate', fullPrompt,
    '--first-frame', first,
    '--last-frame', last,
    '--duration', duration,
    '--resolution', resolution,
    '--aspect-ratio', '16:9',
    '--output', rawPath,
  ], { stdio: 'inherit' });

  console.log(`📐 [2/3] Applying single-pass 4-DOF Affine Tripod Lock (${resolution} -> 1280x720)...`);
  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  const { before, after } = await stabilizeVideo(rawPath, outPath, { crf: flags.crf ? Number(flags.crf) : 21 });

  if (!flags['keep-raw']) {
    try { fs.unlinkSync(rawPath); } catch {}
  }

  if (flags.poster) {
    execFileSync('ffmpeg', [
      '-y', '-v', 'error', '-i', outPath,
      '-frames:v', '1', '-q:v', '2', flags.poster,
    ]);
  }

  console.log(
    `🛡️ [3/3] Built-in Tripod Gate: PTP (${before.ptpX.toFixed(2)},${before.ptpY.toFixed(2)}) -> (${after.ptpX.toFixed(2)},${after.ptpY.toFixed(2)}) px | ` +
    `RMS (${before.rmsX.toFixed(2)},${before.rmsY.toFixed(2)}) -> (${after.rmsX.toFixed(2)},${after.rmsY.toFixed(2)}) px`
  );
  if (Math.max(after.ptpX, after.ptpY) > 0.30 || Math.max(after.rmsX, after.rmsY) > 0.08) {
    console.error('❌ Generated clip still exceeds tripod-lock threshold — inspect raw motion!');
    process.exit(2);
  }
  console.log(`🎉 Rock-steady storybook loop ready: ${outPath}`);
}

async function main() {
  const { cmd, flags, pos } = parseArgs(process.argv.slice(2));
  if (cmd === 'audit') {
    await cmdAudit(pos[0] || 'assets/anim');
  } else if (cmd === 'stabilize') {
    await cmdStabilize(flags);
  } else if (cmd === 'generate') {
    await cmdGenerate(flags);
  } else {
    console.log('Usage: node tools/gen-storybook-loop.mjs <generate|stabilize|audit> [options]');
  }
}

main().catch((err) => {
  console.error('❌ Error:', err.message || err);
  process.exit(1);
});
