#!/usr/bin/env python3
"""
Reusable Pokémon Legends Z-A 3D GLB Vault Downloader & WebP Optimizer.
- Preserves untouched raw .glb files in assets/models-vault/raw/
- Produces compact 6-clip EXT_texture_webp + KHR_materials_variants (@rare Shiny)
  .glb.js bundles in assets/models-vault/webp/
- Writes tools/pkm-vault-catalog.json so future unit builds know every cached model.
"""
import base64
import concurrent.futures
import copy
import json
import os
import struct
import subprocess
import sys
import tempfile
import time

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VAULT_DIR = os.path.join(REPO_ROOT, "assets", "models-vault")
RAW_DIR = os.path.join(VAULT_DIR, "raw")
WEBP_DIR = os.path.join(VAULT_DIR, "webp")
CATALOG_PATH = os.path.join(REPO_ROOT, "tools", "pkm-vault-catalog.json")
HF_BASE = "https://huggingface.co/datasets/aqi94/pokemon-za-models/resolve/main"

# Curated 70-species roster (distinct from the 13 already live in assets/models/)
# Format: (slug, zh_name, en_name, pm_id, [(form_suffix, form_code, form_zh), ...])
ROSTER_70 = [
    # --- 1. 傳說／幻之霸氣主角 (12) ---
    ("mewtwo", "超夢", "Mewtwo", "0150", [("", "00_00", "原貌"), ("-mega-x", "51_00", "超級超夢 X"), ("-mega-y", "52_00", "超級超夢 Y")]),
    ("groudon", "固拉多", "Groudon", "0383", [("", "00_00", "原貌"), ("-primal", "51_00", "原始固拉多")]),
    ("darkrai", "達克萊伊", "Darkrai", "0491", [("", "00_00", "原貌"), ("-mega", "51_00", "超級達克萊伊")]),
    ("heatran", "席多藍恩", "Heatran", "0485", [("", "00_00", "原貌"), ("-mega", "51_00", "超級席多藍恩")]),
    ("cobalion", "勾帕路翁", "Cobalion", "0638", [("", "00_00", "原貌")]),
    ("terrakion", "代拉基翁", "Terrakion", "0639", [("", "00_00", "原貌")]),
    ("virizion", "畢力吉翁", "Virizion", "0640", [("", "00_00", "原貌")]),
    ("keldeo", "凱路迪歐", "Keldeo", "0647", [("", "11_00", "平常的樣子"), ("-resolute", "12_00", "覺悟的樣子")]),
    ("meloetta", "美洛耶塔", "Meloetta", "0648", [("", "11_00", "歌聲形態"), ("-pirouette", "12_00", "舞步形態")]),
    ("genesect", "蓋諾賽克特", "Genesect", "0649", [("", "11_00", "原貌")]),
    ("diancie", "蒂安希", "Diancie", "0772", [("", "00_00", "原貌"), ("-mega", "51_00", "超級蒂安希")]),
    ("hoopa", "胡帕", "Hoopa", "0774", [("", "11_00", "懲戒胡帕"), ("-unbound", "12_00", "解放胡帕")]),

    # --- 2. 御三家與招牌人氣王 (14) ---
    ("venusaur", "妙蛙花", "Venusaur", "0003", [("", "00_00", "原貌"), ("-mega", "51_00", "超級妙蛙花")]),
    ("charizard", "噴火龍", "Charizard", "0006", [("", "00_00", "原貌"), ("-mega-x", "51_00", "超級噴火龍 X"), ("-mega-y", "52_00", "超級噴火龍 Y")]),
    ("blastoise", "水箭龜", "Blastoise", "0009", [("", "00_00", "原貌"), ("-mega", "51_00", "超級水箭龜")]),
    ("pikachu", "皮卡丘", "Pikachu", "0025", [("", "00_00", "原貌")]),
    ("raichu", "雷丘", "Raichu", "0026", [("", "00_00", "原貌"), ("-mega-x", "51_00", "超級雷丘 X"), ("-mega-y", "52_00", "超級雷丘 Y")]),
    ("meganium", "大竺葵", "Meganium", "0154", [("", "00_00", "原貌"), ("-mega", "51_00", "超級大竺葵")]),
    ("feraligatr", "大力鱷", "Feraligatr", "0160", [("", "00_00", "原貌"), ("-mega", "51_00", "超級大力鱷")]),
    ("sceptile", "蜥蜴王", "Sceptile", "0254", [("", "00_00", "原貌"), ("-mega", "51_00", "超級蜥蜴王")]),
    ("blaziken", "火焰雞", "Blaziken", "0257", [("", "00_00", "原貌"), ("-mega", "51_00", "超級火焰雞")]),
    ("swampert", "巨沼怪", "Swampert", "0260", [("", "00_00", "原貌"), ("-mega", "51_00", "超級巨沼怪")]),
    ("emboar", "炎武王", "Emboar", "0500", [("", "00_00", "原貌"), ("-mega", "51_00", "超級炎武王")]),
    ("delphox", "妖火紅狐", "Delphox", "0719", [("", "00_00", "原貌"), ("-mega", "51_00", "超級妖火紅狐")]),
    ("chesnaught", "布里卡隆", "Chesnaught", "0722", [("", "00_00", "原貌"), ("-mega", "51_00", "超級布里卡隆")]),
    ("hawlucha", "摔角鷹人", "Hawlucha", "0761", [("", "00_00", "原貌"), ("-mega", "51_00", "超級摔角鷹人")]),

    # --- 3. 可愛動物／獸醫夥伴／伊布家族 (16) ---
    ("eevee", "伊布", "Eevee", "0133", [("", "00_00", "原貌")]),
    ("vaporeon", "水伊布", "Vaporeon", "0134", [("", "00_00", "原貌")]),
    ("jolteon", "雷伊布", "Jolteon", "0135", [("", "00_00", "原貌")]),
    ("flareon", "火伊布", "Flareon", "0136", [("", "00_00", "原貌")]),
    ("espeon", "太陽伊布", "Espeon", "0196", [("", "00_00", "原貌")]),
    ("umbreon", "月亮伊布", "Umbreon", "0197", [("", "00_00", "原貌")]),
    ("leafeon", "葉伊布", "Leafeon", "0470", [("", "00_00", "原貌")]),
    ("glaceon", "冰伊布", "Glaceon", "0471", [("", "00_00", "原貌")]),
    ("clefable", "皮可西", "Clefable", "0036", [("", "00_00", "原貌"), ("-mega", "51_00", "超級皮可西")]),
    ("jigglypuff", "胖丁", "Jigglypuff", "0039", [("", "00_00", "原貌")]),
    ("ampharos", "電龍", "Ampharos", "0181", [("", "00_00", "原貌"), ("-mega", "51_00", "超級電龍")]),
    ("altaria", "七夕青鳥", "Altaria", "0334", [("", "00_00", "原貌"), ("-mega", "51_00", "超級七夕青鳥")]),
    ("milotic", "美納斯", "Milotic", "0350", [("", "00_00", "原貌")]),
    ("lopunny", "長耳兔", "Lopunny", "0428", [("", "00_00", "原貌"), ("-mega", "51_00", "超級長耳兔")]),
    ("audino", "差不多娃娃", "Audino", "0531", [("", "00_00", "原貌"), ("-mega", "51_00", "超級差不多娃娃")]),
    ("emolga", "電飛鼠", "Emolga", "0587", [("", "00_00", "原貌")]),

    # --- 4. 帥氣龍系／超能／幽靈／鋼系王牌戰力 (28) ---
    ("pidgeot", "大比鳥", "Pidgeot", "0018", [("", "00_00", "原貌"), ("-mega", "51_00", "超級大比鳥")]),
    ("alakazam", "胡地", "Alakazam", "0065", [("", "00_00", "原貌"), ("-mega", "51_00", "超級胡地")]),
    ("slowbro", "呆殼獸", "Slowbro", "0080", [("", "00_00", "原貌"), ("-mega", "51_00", "超級呆殼獸")]),
    ("gengar", "耿鬼", "Gengar", "0094", [("", "00_00", "原貌"), ("-mega", "51_00", "超級耿鬼")]),
    ("kangaskhan", "袋獸", "Kangaskhan", "0115", [("", "00_00", "原貌"), ("-mega", "51_00", "超級袋獸")]),
    ("starmie", "寶石海星", "Starmie", "0121", [("", "00_00", "原貌"), ("-mega", "51_00", "超級寶石海星")]),
    ("gyarados", "暴鯉龍", "Gyarados", "0130", [("", "00_00", "原貌"), ("-mega", "51_00", "超級暴鯉龍")]),
    ("aerodactyl", "化石翼龍", "Aerodactyl", "0142", [("", "00_00", "原貌"), ("-mega", "51_00", "超級化石翼龍")]),
    ("steelix", "大鋼蛇", "Steelix", "0208", [("", "00_00", "原貌"), ("-mega", "51_00", "超級大鋼蛇")]),
    ("scizor", "巨鉗螳螂", "Scizor", "0212", [("", "00_00", "原貌"), ("-mega", "51_00", "超級巨鉗螳螂")]),
    ("heracross", "赫拉克羅斯", "Heracross", "0214", [("", "00_00", "原貌"), ("-mega", "51_00", "超級赫拉克羅斯")]),
    ("skarmory", "盔甲鳥", "Skarmory", "0227", [("", "00_00", "原貌"), ("-mega", "51_00", "超級盔甲鳥")]),
    ("houndoom", "黑魯加", "Houndoom", "0229", [("", "00_00", "原貌"), ("-mega", "51_00", "超級黑魯加")]),
    ("tyranitar", "班基拉斯", "Tyranitar", "0248", [("", "00_00", "原貌"), ("-mega", "51_00", "超級班基拉斯")]),
    ("mawile", "大嘴娃", "Mawile", "0303", [("", "00_00", "原貌"), ("-mega", "51_00", "超級大嘴娃")]),
    ("aggron", "波士可多拉", "Aggron", "0306", [("", "00_00", "原貌"), ("-mega", "51_00", "超級波士可多拉")]),
    ("manectric", "雷電獸", "Manectric", "0310", [("", "00_00", "原貌"), ("-mega", "51_00", "超級雷電獸")]),
    ("sharpedo", "巨牙鯊", "Sharpedo", "0319", [("", "00_00", "原貌"), ("-mega", "51_00", "超級巨牙鯊")]),
    ("absol", "阿勃梭魯", "Absol", "0359", [("", "00_00", "原貌"), ("-mega", "51_00", "超級阿勃梭魯"), ("-mega-z", "52_00", "超級阿勃梭魯 Z")]),
    ("salamence", "暴飛龍", "Salamence", "0373", [("", "00_00", "原貌"), ("-mega", "51_00", "超級暴飛龍")]),
    ("metagross", "巨金怪", "Metagross", "0376", [("", "00_00", "原貌"), ("-mega", "51_00", "超級巨金怪")]),
    ("staraptor", "姆克鷹", "Staraptor", "0398", [("", "00_00", "原貌"), ("-mega", "51_00", "超級姆克鷹")]),
    ("roserade", "羅絲雷朵", "Roserade", "0407", [("", "00_00", "原貌")]),
    ("garchomp", "烈咬陸鯊", "Garchomp", "0445", [("", "00_00", "原貌"), ("-mega", "51_00", "超級烈咬陸鯊"), ("-mega-z", "52_00", "超級烈咬陸鯊 Z")]),
    ("gallade", "艾路雷朵", "Gallade", "0475", [("", "00_00", "原貌"), ("-mega", "51_00", "超級艾路雷朵")]),
    ("froslass", "雪妖女", "Froslass", "0478", [("", "00_00", "原貌"), ("-mega", "51_00", "超級雪妖女")]),
    ("excadrill", "龍頭地鼠", "Excadrill", "0530", [("", "00_00", "原貌"), ("-mega", "51_00", "超級龍頭地鼠")]),
    ("chandelure", "水晶燈火靈", "Chandelure", "0609", [("", "00_00", "原貌"), ("-mega", "51_00", "超級水晶燈火靈")]),
]


def parse_glb(path):
    raw = open(path, "rb").read()
    magic, version, _ = struct.unpack("<4sII", raw[:12])
    assert magic == b"glTF" and version == 2, f"Invalid GLB: {path}"
    off = 12
    j = None
    bin_buf = b""
    while off < len(raw):
        clen, ctype = struct.unpack("<I4s", raw[off : off + 8])
        cdata = raw[off + 8 : off + 8 + clen]
        off += 8 + clen
        if ctype == b"JSON":
            j = json.loads(cdata.decode("utf-8"))
        elif ctype == b"BIN\x00":
            bin_buf = cdata
    return j, bin_buf


def pack_glb(j, bin_buf):
    j_bytes = json.dumps(j, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    while len(j_bytes) % 4 != 0:
        j_bytes += b" "
    b_bytes = bytes(bin_buf)
    while len(b_bytes) % 4 != 0:
        b_bytes += b"\x00"
    total = 12 + 8 + len(j_bytes) + 8 + len(b_bytes)
    header = struct.pack("<4sII", b"glTF", 2, total)
    j_chunk = struct.pack("<I4s", len(j_bytes), b"JSON") + j_bytes
    b_chunk = struct.pack("<I4s", len(b_bytes), b"BIN\x00") + b_bytes
    return header + j_chunk + b_chunk


def convert_to_webp(img_bytes, mime, tmpdir, idx):
    ext = ".png" if "png" in (mime or "") else (".jpg" if "jpeg" in (mime or "") else ".webp")
    if ext == ".webp":
        return img_bytes
    in_p = os.path.join(tmpdir, f"in_{idx}{ext}")
    out_p = os.path.join(tmpdir, f"out_{idx}.webp")
    with open(in_p, "wb") as f:
        f.write(img_bytes)
    dim_out = subprocess.check_output(["sips", "-g", "pixelWidth", "-g", "pixelHeight", in_p], text=True)
    w = h = 0
    for line in dim_out.splitlines():
        if "pixelWidth:" in line:
            w = int(line.split(":")[1].strip())
        elif "pixelHeight:" in line:
            h = int(line.split(":")[1].strip())
    cmd = ["cwebp", "-quiet", "-q", "85"]
    if max(w, h) > 1024:
        cmd += ["-resize", "1024", "0"] if w >= h else ["-resize", "0", "1024"]
    cmd += [in_p, "-o", out_p]
    subprocess.check_call(cmd)
    return open(out_p, "rb").read()


def collect_tex_indices(obj, out_set):
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k.endswith("Texture") and isinstance(v, dict) and "index" in v:
                out_set.add(v["index"])
            else:
                collect_tex_indices(v, out_set)
    elif isinstance(obj, list):
        for x in obj:
            collect_tex_indices(x, out_set)


def remap_tex_indices(obj, tex_map):
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k.endswith("Texture") and isinstance(v, dict) and "index" in v:
                v["index"] = tex_map[v["index"]]
            else:
                remap_tex_indices(v, tex_map)
    elif isinstance(obj, list):
        for x in obj:
            remap_tex_indices(x, tex_map)


def pick_best_clips(anims, is_mega):
    """Auto-select 6 signature official game clips with friendly Chinese labels."""
    names = [a.get("name", "") for a in anims]
    by_name = {a.get("name", ""): a for a in anims}

    def find_first(prefixes, used):
        # Prefer base (no [set...]) first, then [set1], then [set2], then any
        for pref in prefixes:
            exact_candidates = [pref, f"{pref} [set1]", f"{pref} [set2]"]
            for c in exact_candidates:
                if c in by_name and c not in used:
                    return c
            for nm in names:
                if nm.startswith(pref) and nm not in used:
                    return nm
        return None

    slots = [
        ("待機", ["battlewait01_loop", "defaultwait01_loop"]),
        ("超級登場" if is_mega else "帥氣登場", ["megaappeal01", "appeal01", "battleidle02", "defaultidle01"]),
        ("疾風巡航", ["run01_loop", "walk01_loop", "charge01_loop"]),
        ("咆哮" if is_mega else "開心歡呼", ["roar01", "glad01", "refresh01", "appeal01"] if is_mega else ["glad01", "roar01", "refresh01", "notice01"]),
        ("近戰突擊", ["attack01", "attack03_loop", "attack03_start"]),
        ("必殺絕招", ["rangeattack01", "rangeattack02_loop", "attack03_loop", "roar01"]),
    ]

    picked = []
    used = set()
    for zh_label, prefs in slots:
        hit = find_first(prefs, used)
        if hit:
            used.add(hit)
            a = copy.deepcopy(by_name[hit])
            a["name"] = zh_label
            picked.append((hit, zh_label, a))
    return picked


def optimize_one_glb(raw_path, key, out_js_path, is_mega):
    j, bin_buf = parse_glb(raw_path)
    picked = pick_best_clips(j.get("animations", []), is_mega)
    kept_anims = [item[2] for item in picked]
    picked_summary = [item[1] for item in picked]

    used_accessors = set()
    used_materials = set()

    for m in j.get("meshes", []):
        for prim in m.get("primitives", []):
            for acc in prim.get("attributes", {}).values():
                used_accessors.add(acc)
            if "indices" in prim:
                used_accessors.add(prim["indices"])
            for tgt in prim.get("targets", []):
                for acc in tgt.values():
                    used_accessors.add(acc)
            if "material" in prim:
                used_materials.add(prim["material"])
            ext_var = (prim.get("extensions") or {}).get("KHR_materials_variants")
            if ext_var:
                for mp in ext_var.get("mappings", []):
                    if "material" in mp:
                        used_materials.add(mp["material"])

    for sk in j.get("skins", []):
        if "inverseBindMatrices" in sk:
            used_accessors.add(sk["inverseBindMatrices"])

    for a in kept_anims:
        for smp in a.get("samplers", []):
            used_accessors.add(smp["input"])
            used_accessors.add(smp["output"])

    used_textures = set()
    for mid in sorted(used_materials):
        collect_tex_indices(j["materials"][mid], used_textures)

    used_images = set()
    for tid in sorted(used_textures):
        t = j["textures"][tid]
        src = t.get("source")
        if src is None and "extensions" in t and "EXT_texture_webp" in t["extensions"]:
            src = t["extensions"]["EXT_texture_webp"].get("source")
        if src is not None:
            used_images.add(src)

    old_bvs = j.get("bufferViews", [])
    old_accs = j.get("accessors", [])

    new_bin = bytearray()
    new_bvs = []
    bv_map = {}

    def copy_old_bv(old_bv_idx):
        if old_bv_idx in bv_map:
            return bv_map[old_bv_idx]
        bv = copy.deepcopy(old_bvs[old_bv_idx])
        boff = bv.get("byteOffset", 0)
        blen = bv["byteLength"]
        while len(new_bin) % 4 != 0:
            new_bin.append(0)
        new_off = len(new_bin)
        new_bin.extend(bin_buf[boff : boff + blen])
        bv["buffer"] = 0
        bv["byteOffset"] = new_off
        new_idx = len(new_bvs)
        new_bvs.append(bv)
        bv_map[old_bv_idx] = new_idx
        return new_idx

    new_accs = []
    acc_map = {}
    for old_acc_idx in sorted(used_accessors):
        acc = copy.deepcopy(old_accs[old_acc_idx])
        if "bufferView" in acc:
            acc["bufferView"] = copy_old_bv(acc["bufferView"])
        if "sparse" in acc:
            sp = acc["sparse"]
            if "indices" in sp and "bufferView" in sp["indices"]:
                sp["indices"]["bufferView"] = copy_old_bv(sp["indices"]["bufferView"])
            if "values" in sp and "bufferView" in sp["values"]:
                sp["values"]["bufferView"] = copy_old_bv(sp["values"]["bufferView"])
        acc_map[old_acc_idx] = len(new_accs)
        new_accs.append(acc)

    new_images = []
    img_map = {}
    with tempfile.TemporaryDirectory() as tmpdir:
        for old_img_idx in sorted(used_images):
            im = copy.deepcopy(j["images"][old_img_idx])
            old_bv = old_bvs[im["bufferView"]]
            boff = old_bv.get("byteOffset", 0)
            blen = old_bv["byteLength"]
            raw_img = bin_buf[boff : boff + blen]
            webp_bytes = convert_to_webp(raw_img, im.get("mimeType"), tmpdir, old_img_idx)
            while len(new_bin) % 4 != 0:
                new_bin.append(0)
            new_off = len(new_bin)
            new_bin.extend(webp_bytes)
            new_bv_idx = len(new_bvs)
            new_bvs.append({"buffer": 0, "byteOffset": new_off, "byteLength": len(webp_bytes)})
            new_im = {"mimeType": "image/webp", "bufferView": new_bv_idx}
            if im.get("name"):
                new_im["name"] = im["name"]
            img_map[old_img_idx] = len(new_images)
            new_images.append(new_im)

    new_textures = []
    tex_map = {}
    for old_tex_idx in sorted(used_textures):
        t = copy.deepcopy(j["textures"][old_tex_idx])
        src = t.pop("source", None)
        if src is None and "extensions" in t and "EXT_texture_webp" in t["extensions"]:
            src = t["extensions"]["EXT_texture_webp"]["source"]
        new_t = {}
        if "sampler" in t:
            new_t["sampler"] = t["sampler"]
        new_t["extensions"] = {"EXT_texture_webp": {"source": img_map[src]}}
        tex_map[old_tex_idx] = len(new_textures)
        new_textures.append(new_t)

    new_materials = []
    mat_map = {}
    for old_mat_idx in sorted(used_materials):
        mat = copy.deepcopy(j["materials"][old_mat_idx])
        remap_tex_indices(mat, tex_map)
        mat_map[old_mat_idx] = len(new_materials)
        new_materials.append(mat)

    new_meshes = copy.deepcopy(j.get("meshes", []))
    for m in new_meshes:
        for prim in m.get("primitives", []):
            prim["attributes"] = {k: acc_map[v] for k, v in prim.get("attributes", {}).items()}
            if "indices" in prim:
                prim["indices"] = acc_map[prim["indices"]]
            if "targets" in prim:
                prim["targets"] = [{k: acc_map[v] for k, v in tgt.items()} for tgt in prim["targets"]]
            if "material" in prim:
                prim["material"] = mat_map[prim["material"]]
            ext_var = (prim.get("extensions") or {}).get("KHR_materials_variants")
            if ext_var:
                for mp in ext_var.get("mappings", []):
                    if "material" in mp:
                        mp["material"] = mat_map[mp["material"]]

    new_skins = copy.deepcopy(j.get("skins", []))
    for sk in new_skins:
        if "inverseBindMatrices" in sk:
            sk["inverseBindMatrices"] = acc_map[sk["inverseBindMatrices"]]

    for a in kept_anims:
        for smp in a.get("samplers", []):
            smp["input"] = acc_map[smp["input"]]
            smp["output"] = acc_map[smp["output"]]

    out_j = {
        "asset": {"version": "2.0", "generator": "elementary-pokedex-optimizer"},
        "scene": j.get("scene", 0),
        "scenes": j.get("scenes", [{"nodes": [0]}]),
        "nodes": j.get("nodes", []),
        "meshes": new_meshes,
        "skins": new_skins,
        "materials": new_materials,
        "textures": new_textures,
        "images": new_images,
        "samplers": j.get("samplers", []),
        "accessors": new_accs,
        "bufferViews": new_bvs,
        "buffers": [{"byteLength": len(new_bin)}],
        "animations": kept_anims,
        "extensionsUsed": ["EXT_texture_webp"],
        "extensionsRequired": ["EXT_texture_webp"],
    }
    has_rare = False
    if j.get("extensions") and "KHR_materials_variants" in j["extensions"]:
        out_j["extensions"] = {"KHR_materials_variants": j["extensions"]["KHR_materials_variants"]}
        out_j["extensionsUsed"].append("KHR_materials_variants")
        variants = j["extensions"]["KHR_materials_variants"].get("variants", [])
        has_rare = any(v.get("name") == "rare" for v in variants)

    glb_bytes = pack_glb(out_j, new_bin)
    b64 = base64.b64encode(glb_bytes).decode("ascii")
    with open(out_js_path, "w", encoding="utf-8") as f:
        f.write(f'window.__PKM_GLB__=window.__PKM_GLB__||{{}};window.__PKM_GLB__["{key}"]="{b64}";')

    return {
        "key": key,
        "raw_kb": os.path.getsize(raw_path) // 1024,
        "webp_glb_kb": len(glb_bytes) // 1024,
        "webp_js_kb": os.path.getsize(out_js_path) // 1024,
        "total_raw_anims": len(j.get("animations", [])),
        "clips": picked_summary,
        "has_rare": has_rare,
    }


def download_one(task):
    raw_file, url = task
    out_path = os.path.join(RAW_DIR, raw_file)
    if os.path.exists(out_path) and os.path.getsize(out_path) > 10000:
        with open(out_path, "rb") as f:
            if f.read(4) == b"glTF":
                return (raw_file, True, "cached")
    tmp_path = out_path + ".part"
    subprocess.check_call(["curl", "-fsSL", "--retry", "3", url, "-o", tmp_path])
    with open(tmp_path, "rb") as f:
        hdr = f.read(4)
    if hdr != b"glTF":
        os.remove(tmp_path)
        raise RuntimeError(f"Downloaded non-GLB for {raw_file}")
    os.replace(tmp_path, out_path)
    return (raw_file, True, "downloaded")


def process_one(task):
    key, raw_file, is_mega = task
    raw_path = os.path.join(RAW_DIR, raw_file)
    out_js = os.path.join(WEBP_DIR, f"{key}.glb.js")
    info = optimize_one_glb(raw_path, key, out_js, is_mega)
    info["raw_file"] = raw_file
    return info


def main():
    assert len(ROSTER_70) == 70, f"Expected 70 species, got {len(ROSTER_70)}"
    os.makedirs(RAW_DIR, exist_ok=True)
    os.makedirs(WEBP_DIR, exist_ok=True)

    dl_tasks = []
    opt_tasks = []
    for slug, zh, en, pm_id, forms in ROSTER_70:
        for suffix, code, form_zh in forms:
            key = f"{slug}{suffix}"
            raw_file = f"za__pm{pm_id}_{code}__model.glb"
            url = f"{HF_BASE}/{raw_file}"
            is_mega = ("mega" in suffix) or ("primal" in suffix) or ("unbound" in suffix)
            dl_tasks.append((raw_file, url))
            opt_tasks.append((key, raw_file, is_mega))

    print(f"=== Step 1: Downloading {len(dl_tasks)} raw GLBs for {len(ROSTER_70)} species ===", flush=True)
    t0 = time.time()
    dl_ok = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
        futs = {ex.submit(download_one, t): t[0] for t in dl_tasks}
        for f in concurrent.futures.as_completed(futs):
            rf, ok, status = f.result()
            dl_ok += 1
            if dl_ok % 20 == 0 or dl_ok == len(dl_tasks):
                print(f"  Downloaded {dl_ok}/{len(dl_tasks)} ({time.time()-t0:.1f}s)", flush=True)

    print(f"=== Step 2: Optimizing {len(opt_tasks)} GLBs to WebP .glb.js ===", flush=True)
    t1 = time.time()
    results = {}
    done = 0
    with concurrent.futures.ProcessPoolExecutor(max_workers=min(8, os.cpu_count() or 4)) as ex:
        futs = {ex.submit(process_one, t): t[0] for t in opt_tasks}
        for f in concurrent.futures.as_completed(futs):
            info = f.result()
            results[info["key"]] = info
            done += 1
            if done % 20 == 0 or done == len(opt_tasks):
                print(f"  Optimized {done}/{len(opt_tasks)} ({time.time()-t1:.1f}s)", flush=True)

    # Save catalog JSON
    catalog = {
        "source": "aqi94/pokemon-za-models",
        "vault_raw_dir": "assets/models-vault/raw",
        "vault_webp_dir": "assets/models-vault/webp",
        "species_count": len(ROSTER_70),
        "model_count": len(opt_tasks),
        "species": [],
    }
    total_raw_kb = 0
    total_webp_js_kb = 0
    for slug, zh, en, pm_id, forms in ROSTER_70:
        entry = {"slug": slug, "zh": zh, "en": en, "pm_id": pm_id, "forms": []}
        for suffix, code, form_zh in forms:
            key = f"{slug}{suffix}"
            r = results[key]
            total_raw_kb += r["raw_kb"]
            total_webp_js_kb += r["webp_js_kb"]
            entry["forms"].append({
                "key": key,
                "label": form_zh,
                "raw_file": r["raw_file"],
                "raw_kb": r["raw_kb"],
                "webp_js_kb": r["webp_js_kb"],
                "total_raw_anims": r["total_raw_anims"],
                "clips": r["clips"],
                "has_rare": r["has_rare"],
            })
        catalog["species"].append(entry)

    with open(CATALOG_PATH, "w", encoding="utf-8") as f:
        json.dump(catalog, f, ensure_ascii=False, indent=2)

    print(
        f"DONE! {len(ROSTER_70)} species ({len(opt_tasks)} models) | "
        f"Raw={total_raw_kb/1024:.1f}MB | WebP .glb.js={total_webp_js_kb/1024:.1f}MB | "
        f"Total time={time.time()-t0:.1f}s",
        flush=True,
    )


if __name__ == "__main__":
    main()
