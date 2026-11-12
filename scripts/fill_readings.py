#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CharacterReadings Min Nan (mn) & Cantonese (ct) Automated Missing Readings Filling Pipeline
Author: Antigravity Assistant
"""

import sqlite3
import shutil
import os
import sys
import re
import csv
import io
import json
import zipfile
import urllib.request

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHAR_DIR = os.path.join(BASE_DIR, 'characterreadings')
DATA_DIR = os.path.join(BASE_DIR, 'scripts', 'data')
RAW_DB = os.path.join(CHAR_DIR, 'characterreadings_raw_original.db')
BAK_DB = os.path.join(CHAR_DIR, 'characterreadings_raw_original.db.bak')

os.makedirs(DATA_DIR, exist_ok=True)

def download_file(url, dest_name):
    dest_path = os.path.join(DATA_DIR, dest_name)
    if not os.path.exists(dest_path):
        print(f"Downloading {dest_name} from {url}...")
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=60) as resp:
            with open(dest_path, 'wb') as f:
                f.write(resp.read())
        print(f"  Saved {dest_name} ({os.path.getsize(dest_path)} bytes)")
    return dest_path

def norm_tailo(s):
    if not s: return ""
    s = s.strip().lower()
    s = s.replace('ⁿ', 'nn').replace('nⁿ', 'nn')
    s = s.replace('o͘', 'oo').replace('o\u0358', 'oo').replace('ó͘', 'óo')
    s = s.replace('chh', 'tsh').replace('ch', 'ts')
    s = s.replace('oa', 'ua').replace('oe', 'ue')
    s = re.sub(r'e(ng|k)', r'i\1', s)
    s = re.sub(r'[^a-z0-9\-]', '', s)
    if not s: return ""
    m = re.search(r'([a-z]+)(\d)$', s)
    if m:
        return f"{m.group(1)}{m.group(2)}"
    if s.endswith(('p', 't', 'k', 'h')):
        return f"{s}4"
    else:
        return f"{s}1"

def main():
    print("==================================================================")
    print(" CharacterReadings Min Nan (mn) & Cantonese (ct) Filling Pipeline")
    print("==================================================================")

    # 1. Backup raw database
    if not os.path.exists(BAK_DB):
        print(f"Creating backup of raw database: {BAK_DB}")
        shutil.copyfile(RAW_DB, BAK_DB)
    else:
        print(f"Using existing raw database backup: {BAK_DB}")

    # 2. Connect to raw database
    conn = sqlite3.connect(RAW_DB)
    c = conn.cursor()

    # Load all characters and existing readings
    c.execute("SELECT unicode, ct, mn FROM characterreadings ORDER BY unicode")
    all_rows = c.fetchall()
    total_count = len(all_rows)

    orig_ct_map = {}
    orig_mn_map = {}
    char_to_u = {}
    u_to_char = {}

    for u, ct, mn in all_rows:
        ch = chr(int(u, 16))
        char_to_u[ch] = u
        u_to_char[u] = ch
        if ct and ct.strip():
            orig_ct_map[u] = ct.strip()
        if mn and mn.strip():
            orig_mn_map[u] = mn.strip()

    orig_ct_count = len(orig_ct_map)
    orig_mn_count = len(orig_mn_map)

    print(f"Total characters: {total_count}")
    print(f"Original ct count: {orig_ct_count} ({orig_ct_count/total_count*100:.2f}%)")
    print(f"Original mn count: {orig_mn_count} ({orig_mn_count/total_count*100:.2f}%)")

    # Load variants map
    variants_map = {}
    for u, j in c.execute("SELECT unicode, json FROM characterreadings_variants").fetchall():
        try:
            variants_map[u] = json.loads(j)
        except:
            pass

    # ---------------------------------------------------------
    # PART A: CANTONESE (ct) FILLING
    # ---------------------------------------------------------
    print("\n--- Processing Cantonese (ct) Sources ---")
    # Priority 1: Rime Cantonese chars dict
    rime_chars_path = download_file(
        "https://raw.githubusercontent.com/rime/rime-cantonese/master/jyut6ping3.chars.dict.yaml",
        "jyut6ping3.chars.dict.yaml"
    )
    rime_ct = {}
    with open(rime_chars_path, 'r', encoding='utf-8') as f:
        for line in f:
            if not line or line.startswith('#'): continue
            parts = line.strip().split('\t')
            if len(parts) >= 2 and len(parts[0]) == 1:
                ch = parts[0]
                jp = parts[1].strip().lower()
                if re.match(r'^[a-z]+[1-6]$', jp):
                    pys = rime_ct.setdefault(ch, [])
                    if jp not in pys:
                        pys.append(jp)

    # Priority 3: Unicode Unihan kCantonese
    unihan_zip_path = download_file(
        "https://www.unicode.org/Public/UCD/latest/ucd/Unihan.zip",
        "Unihan.zip"
    )
    unihan_ct = {}
    with zipfile.ZipFile(unihan_zip_path) as z:
        with z.open('Unihan_Readings.txt') as f:
            for line in io.TextIOWrapper(f, encoding='utf-8'):
                if 'kCantonese' in line:
                    parts = line.strip().split('\t')
                    if len(parts) >= 3 and parts[1] == 'kCantonese':
                        u = parts[0].replace('U+', '')
                        readings = [r.strip().lower() for r in parts[2].split() if re.match(r'^[a-z]+[1-6]$', r.strip().lower())]
                        if readings:
                            unihan_ct[u] = readings

    new_ct_map = dict(orig_ct_map)
    ct_source_stats = {'existing': orig_ct_count, 'rime': 0, 'unihan': 0, 'variant': 0}

    for u, ch in u_to_char.items():
        if u in new_ct_map:
            continue
        # 1. Rime
        if ch in rime_ct:
            new_ct_map[u] = ','.join(rime_ct[ch])
            ct_source_stats['rime'] += 1
        # 2. Unihan
        elif u in unihan_ct:
            new_ct_map[u] = ','.join(unihan_ct[u])
            ct_source_stats['unihan'] += 1
        # 3. Variant fallback
        else:
            found = False
            for vu in variants_map.get(u, []):
                vch = chr(int(vu, 16))
                if vu in orig_ct_map:
                    new_ct_map[u] = orig_ct_map[vu]
                    found = True
                elif vch in rime_ct:
                    new_ct_map[u] = ','.join(rime_ct[vch])
                    found = True
                elif vu in unihan_ct:
                    new_ct_map[u] = ','.join(unihan_ct[vu])
                    found = True
                if found:
                    ct_source_stats['variant'] += 1
                    break

    # ---------------------------------------------------------
    # PART B: MIN NAN (mn) FILLING
    # ---------------------------------------------------------
    print("\n--- Processing Min Nan (mn) Sources ---")
    kam_path = download_file(
        "https://raw.githubusercontent.com/ChhoeTaigi/ChhoeTaigiDatabase/master/ChhoeTaigiDatabase/ChhoeTaigi_KamJitian.csv",
        "ChhoeTaigi_KamJitian.csv"
    )
    taijit_path = download_file(
        "https://raw.githubusercontent.com/ChhoeTaigi/ChhoeTaigiDatabase/master/ChhoeTaigiDatabase/ChhoeTaigi_TaijitToaSutian.csv",
        "ChhoeTaigi_TaijitToaSutian.csv"
    )
    kau_path = download_file(
        "https://raw.githubusercontent.com/ChhoeTaigi/ChhoeTaigiDatabase/master/ChhoeTaigiDatabase/ChhoeTaigi_KauiokpooTaigiSutian.csv",
        "ChhoeTaigi_KauiokpooTaigiSutian.csv"
    )
    banlam_path = download_file(
        "https://raw.githubusercontent.com/a-thok/rime-hokkien/master/banlam.dict.yaml",
        "banlam.dict.yaml"
    )

    # Parse KamJitian (with lit/vern separation)
    kam_entries = {}
    with open(kam_path, 'r', encoding='utf-8', errors='ignore') as f:
        reader = csv.reader(f)
        next(reader)
        for row in reader:
            if len(row) > 11 and row[3] and len(row[3]) == 1:
                ch = row[3]
                vern = norm_tailo(row[9])
                lit = norm_tailo(row[11])
                e = kam_entries.setdefault(ch, {'vern': [], 'lit': []})
                if vern and vern not in e['vern']:
                    e['vern'].append(vern)
                if lit and lit not in e['lit']:
                    e['lit'].append(lit)

    kam_map = {}
    for ch, e in kam_entries.items():
        v, l = e['vern'], e['lit']
        if l and v:
            kam_map[ch] = ','.join([f"*{x}*" for x in l] + [f"|{x}|" for x in v])
        elif l:
            kam_map[ch] = ','.join([f"*{x}*" for x in l])
        elif v:
            kam_map[ch] = ','.join(v)

    # Parse Taijit
    taijit_map = {}
    with open(taijit_path, 'r', encoding='utf-8', errors='ignore') as f:
        reader = csv.reader(f)
        next(reader)
        for row in reader:
            if len(row) > 10 and row[5] and len(row[5]) == 1:
                ch = row[5]
                py = norm_tailo(row[10] or row[3])
                if py and py not in taijit_map.setdefault(ch, []):
                    taijit_map[ch].append(py)

    # Parse Kauiokpoo
    kau_map = {}
    with open(kau_path, 'r', encoding='utf-8', errors='ignore') as f:
        reader = csv.reader(f)
        next(reader)
        for row in reader:
            if len(row) > 9 and row[9] and len(row[9]) == 1:
                ch = row[9]
                py = norm_tailo(row[7])
                if py and py not in kau_map.setdefault(ch, []):
                    kau_map[ch].append(py)

    # Parse Banlam
    banlam_map = {}
    with open(banlam_path, 'r', encoding='utf-8', errors='ignore') as f:
        for line in f:
            if not line or line.startswith('#'): continue
            parts = line.strip().split('\t')
            if len(parts) >= 2 and len(parts[0]) == 1:
                ch = parts[0]
                py = norm_tailo(parts[1])
                if py and py not in banlam_map.setdefault(ch, []):
                    banlam_map[ch].append(py)

    # Build known lookup for variant inheritance
    all_known_mn = {}
    for ch, v in kam_map.items(): all_known_mn[ch] = v
    for ch, v in taijit_map.items():
        if ch not in all_known_mn: all_known_mn[ch] = ','.join(v)
    for ch, v in kau_map.items():
        if ch not in all_known_mn: all_known_mn[ch] = ','.join(v)
    for ch, v in banlam_map.items():
        if ch not in all_known_mn: all_known_mn[ch] = ','.join(v)
    for u, mn in orig_mn_map.items():
        all_known_mn[chr(int(u, 16))] = mn

    new_mn_map = dict(orig_mn_map)
    mn_source_stats = {'existing': orig_mn_count, 'kam': 0, 'taijit': 0, 'kau': 0, 'banlam': 0, 'variant': 0}

    for u, ch in u_to_char.items():
        if u in new_mn_map:
            continue
        if ch in kam_map:
            new_mn_map[u] = kam_map[ch]
            mn_source_stats['kam'] += 1
        elif ch in taijit_map:
            new_mn_map[u] = ','.join(taijit_map[ch])
            mn_source_stats['taijit'] += 1
        elif ch in kau_map:
            new_mn_map[u] = ','.join(kau_map[ch])
            mn_source_stats['kau'] += 1
        elif ch in banlam_map:
            new_mn_map[u] = ','.join(banlam_map[ch])
            mn_source_stats['banlam'] += 1
        else:
            # Variant inheritance
            found = False
            for vu in variants_map.get(u, []):
                vch = chr(int(vu, 16))
                if vch in all_known_mn:
                    new_mn_map[u] = all_known_mn[vch]
                    mn_source_stats['variant'] += 1
                    found = True
                    break

    # ---------------------------------------------------------
    # PART C: DATABASE UPDATE & REBUILD
    # ---------------------------------------------------------
    print("\nUpdating database characterreadings_raw_original.db...")
    update_data = []
    for u in u_to_char:
        ct_val = new_ct_map.get(u, "")
        mn_val = new_mn_map.get(u, "")
        update_data.append((ct_val, mn_val, u))

    c.executemany("UPDATE characterreadings SET ct = ?, mn = ? WHERE unicode = ?", update_data)
    conn.commit()
    conn.close()
    print("Database characterreadings_raw_original.db successfully updated.")

    # ---------------------------------------------------------
    # PART D: RUN BUILD PIPELINE
    # ---------------------------------------------------------
    print("\nExecuting build_pipeline.py to update custom.db, custom.csv, and dict_data.js...")
    sys.path.insert(0, CHAR_DIR)
    from build_pipeline import FullDictionaryBuilder
    builder = FullDictionaryBuilder(base_dir=CHAR_DIR)
    builder.build()

    # ---------------------------------------------------------
    # PART E: REPORT GENERATION
    # ---------------------------------------------------------
    final_ct_count = len(new_ct_map)
    final_mn_count = len(new_mn_map)

    new_ct_added = final_ct_count - orig_ct_count
    new_mn_added = final_mn_count - orig_mn_count

    print("\n" + "="*70)
    print("       CharacterReadings 補齊前後覆蓋率對比報告")
    print("="*70)
    print(f"總漢字量（U+4E00 至 U+9FA5）: {total_count:,} 字")
    print("-" * 70)
    print("【粵語 (ct)】")
    print(f"  - 補齊前有音字數 : {orig_ct_count:>6,} 字 ({orig_ct_count/total_count*100:6.2f}%)")
    print(f"  - 補齊後有音字數 : {final_ct_count:>6,} 字 ({final_ct_count/total_count*100:6.2f}%)")
    print(f"  - 新增字數       : +{new_ct_added:>5,} 字")
    print(f"  - 數據來源分解   : Rime={ct_source_stats['rime']}, Unihan={ct_source_stats['unihan']}, 繁簡異體={ct_source_stats['variant']}")
    print("-" * 70)
    print("【閩南語 (mn)】")
    print(f"  - 補齊前有音字數 : {orig_mn_count:>6,} 字 ({orig_mn_count/total_count*100:6.2f}%)")
    print(f"  - 補齊後有音字數 : {final_mn_count:>6,} 字 ({final_mn_count/total_count*100:6.2f}%)")
    print(f"  - 新增字數       : +{new_mn_added:>5,} 字")
    print(f"  - 數據來源分解   : 甘字典={mn_source_stats['kam']}, 台日={mn_source_stats['taijit']}, 教典={mn_source_stats['kau']}, 泉漳={mn_source_stats['banlam']}, 繁簡異體={mn_source_stats['variant']}")
    print("=" * 70)

    # Spot-check 10 characters previously missing
    spot_check_candidates = ['丂', '丏', '噍', '壚', '斲', '槱', '韁', '麤', '专', '东']
    print("\n【抽查 10 個原先缺音的次常用字／生僻字／簡化字 補齊結果】")
    print(f"{'漢字':^4} | {'Unicode':^7} | {'閩南語讀音 (mn)':^24} | {'粵語讀音 (ct)':^16} | {'補齊狀態'}")
    print("-" * 75)
    for ch in spot_check_candidates:
        u = f"{ord(ch):04X}"
        mn_val = new_mn_map.get(u, "—")
        ct_val = new_ct_map.get(u, "—")
        note = "雙語補齊" if (u not in orig_mn_map and u not in orig_ct_map) else ("閩南語補齊" if u not in orig_mn_map else "粵語補齊")
        print(f" {ch}   | U+{u}  | {mn_val:<24} | {ct_val:<16} | {note}")
    print("-" * 75)

if __name__ == '__main__':
    main()
