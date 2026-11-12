"""Regenerate the browser's character forms from Unihan, OpenCC and Noto Serif CJK."""

import argparse
import json
import re
import unicodedata
from collections import defaultdict
from functools import lru_cache
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageDraw, ImageFilter, ImageFont
from fontTools.ttLib import TTFont


DICTIONARY = Path(__file__).resolve().parents[1] / "characterreadings"
UNIHAN_FIELDS = {"kSimplifiedVariant", "kTraditionalVariant", "kJoyoKanji", "kJinmeiyoKanji", "kTGH"}
# These characters also have independent uses in traditional Chinese.
INDEPENDENT = "万云于余仆儿党几出刮制卜只台后咸回困圣复夫姜家干并广征御扎折据斗松板沈沄注涂游范系累胡芸苏苹蔑虫表里郁采面须谷弁叶"


def read_unihan(path):
    data = defaultdict(dict)
    with ZipFile(path) as archive:
        for name in ("Unihan_Variants.txt", "Unihan_OtherMappings.txt"):
            for line in archive.read(name).decode("utf-8").splitlines():
                if line and not line.startswith("#"):
                    code, field, value = line.split("\t")
                    if field in UNIHAN_FIELDS:
                        data[field][chr(int(code[2:], 16))] = value
    return data


def ideographs(value):
    return [chr(int(code, 16)) for code in re.findall(r"U\+([0-9A-F]+)", value)]


def opencc_entries(path):
    for line in path.read_text(encoding="utf-8").splitlines():
        if line and not line.startswith("#"):
            source, targets = line.split("\t")
            yield source, targets.split()


def glyph_comparison(paths):
    fonts = {}
    cmaps = {}
    for region, path in paths.items():
        font = ImageFont.truetype(str(path), 96)
        font.set_variation_by_axes([600])
        fonts[region] = font
        with TTFont(path, lazy=True) as reference:
            cmaps[region] = reference.getBestCmap()

    @lru_cache(maxsize=256)
    def rasterize(char, region):
        image = Image.new("L", (128, 128))
        ImageDraw.Draw(image).text((12, 12), char, font=fonts[region], fill=255)
        return (
            int.from_bytes(image.point(lambda x: 255 if x >= 128 else 0, "1").tobytes(), "big"),
            int.from_bytes(image.filter(ImageFilter.MaxFilter(5)).point(
                lambda x: 255 if x >= 128 else 0, "1"
            ).tobytes(), "big"),
        )

    def visibly_different(left, left_region, right, right_region):
        if ord(left) not in cmaps[left_region] or ord(right) not in cmaps[right_region]:
            return left != right
        # The top component of 骨 uses three regional forms with similar overall ink coverage.
        if left == right == "骨":
            return left_region != right_region
        a, a_near = rasterize(left, left_region)
        b, b_near = rasterize(right, right_region)
        union = (a | b).bit_count()
        outside_tolerance = (a & ~b_near).bit_count() + (b & ~a_near).bit_count()
        return union > 0 and outside_tolerance / union >= 0.12

    return visibly_different


def build_forms(args):
    rows = json.loads((DICTIONARY / "dict_data.js").read_text(encoding="utf-8").split(
        "window.CHARACTER_READINGS_DATA = ", 1
    )[1].strip().removesuffix(";"))
    characters = {row[0] for row in rows}
    unihan = read_unihan(args.unihan)
    simplified = defaultdict(set)
    for traditional, forms in unihan["kSimplifiedVariant"].items():
        simplified[traditional].update(set(ideographs(forms)) - {traditional})
    for form, traditional in unihan["kTraditionalVariant"].items():
        for char in set(ideographs(traditional)) - {form}:
            simplified[char].add(form)

    # Use Taiwan's preferred traditional form where the two traditional spellings
    # already share a simplified form. Keep unrelated historical variants searchable.
    taiwan = {
        source: targets[0]
        for source, targets in opencc_entries(args.tw)
        if len(targets) == 1 and targets[0] in characters and targets[0] != source
        and simplified.get(source, set()) & simplified.get(targets[0], set())
    }
    taiwan.update({"竝": "並", "凛": "凜"})
    japanese = defaultdict(list)
    joyo = unihan["kJoyoKanji"]
    jinmeiyo = unihan["kJinmeiyoKanji"]
    for modern, old_forms in opencc_entries(args.jp):
        # Self-mappings in OpenCC preserve historical compatibility.
        if modern in old_forms and modern not in joyo and modern not in jinmeiyo:
            continue
        for old in old_forms:
            canonical = taiwan.get(old, unicodedata.normalize("NFC", old))
            if canonical != modern:
                japanese[canonical].append(modern)

    traditional_aliases = defaultdict(set)
    for source, target in taiwan.items():
        simplified[target].update(simplified[source])
        traditional_aliases[target].add(source)

    different = glyph_comparison({"TC": args.font_tc, "SC": args.font_sc, "JP": args.font_jp})
    forms = {}
    for char in sorted(characters - taiwan.keys()):
        cn = simplified.get(char, set())
        jp_candidates = japanese.get(char, [])
        if not jp_candidates and char not in joyo and char not in jinmeiyo:
            jp_candidates = sorted(c for c in cn if c in joyo and c not in INDEPENDENT)
        jp = min(jp_candidates, key=lambda c: (c not in joyo, c not in jinmeiyo), default="")
        aliases = cn | traditional_aliases[char] | set(jp_candidates)
        visible_cn = {c for c in cn if different(char, "TC", c, "SC")}
        if not cn and char in unihan["kTGH"] and different(char, "TC", char, "SC"):
            visible_cn.add(char)
        if not jp and (char in joyo or char in jinmeiyo) and different(char, "TC", char, "JP"):
            jp = char
        shared = ""
        if jp in visible_cn and not different(jp, "SC", jp, "JP"):
            visible_cn.remove(jp)
            shared, jp = jp, ""
        if visible_cn or jp or shared or aliases:
            forms[char] = ["".join(sorted(visible_cn)), jp, shared, "".join(sorted(aliases))]

    output = DICTIONARY / "character_forms.js"
    header = """/* Generated by scripts/build-character-forms.py.
 * Data from Unicode Unihan 17.0.0 and OpenCC (JPShinjitaiCharacters, TWVariants).
 * Regional glyph comparisons use Noto Serif CJK. See character_forms_sources.md.
 */
"""
    lines = [f"  {json.dumps(char, ensure_ascii=False)}:{json.dumps(value, ensure_ascii=False, separators=(',', ':'))}"
             for char, value in forms.items()]
    output.write_text(header + "window.CHARACTER_FORMS = {\n" + ",\n".join(lines) +
                      "\n};\n" + f'window.CHARACTER_FORMS_INDEPENDENT = "{INDEPENDENT}";\n',
                      encoding="utf-8", newline="\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for arg in ("unihan", "jp", "tw", "font-tc", "font-sc", "font-jp"):
        parser.add_argument(f"--{arg}", type=Path, required=True)
    build_forms(parser.parse_args())
