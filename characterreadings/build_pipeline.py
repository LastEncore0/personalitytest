import sqlite3
import json
import os
import re
import csv
from datetime import datetime

class FullDictionaryBuilder:
    def __init__(self, base_dir=None):
        if base_dir is None:
            base_dir = os.path.dirname(os.path.abspath(__file__))
        self.base_dir = base_dir
        self.assets_dir = os.path.join(base_dir, 'assets')
        self.load_orthography()
        self.load_wu_dicts()

    def load_orthography(self):
        json_dir = os.path.join(self.assets_dir, 'json')
        with open(os.path.join(json_dir, 'mc_initials.json'), 'r', encoding='utf-8') as f:
            self.mc_initials = json.load(f)
        with open(os.path.join(json_dir, 'mc_finals.json'), 'r', encoding='utf-8') as f:
            self.mc_finals = json.load(f)
        with open(os.path.join(json_dir, 'mc_bieng_sjyix.json'), 'r', encoding='utf-8') as f:
            self.mc_bieng_sjyix = json.load(f)
        with open(os.path.join(json_dir, 'pu_pinyin.json'), 'r', encoding='utf-8') as f:
            self.pu_pinyin = json.load(f)
        with open(os.path.join(json_dir, 'pu_bpmf.json'), 'r', encoding='utf-8') as f:
            self.pu_bpmf = json.load(f)
        with open(os.path.join(json_dir, 'kr_initials.json'), 'r', encoding='utf-8') as f:
            self.kr_initials = json.load(f)
        with open(os.path.join(json_dir, 'kr_vowels.json'), 'r', encoding='utf-8') as f:
            self.kr_vowels = json.load(f)
        with open(os.path.join(json_dir, 'kr_finals.json'), 'r', encoding='utf-8') as f:
            self.kr_finals = json.load(f)
        with open(os.path.join(json_dir, 'vn.json'), 'r', encoding='utf-8') as f:
            self.vn = json.load(f)
        with open(os.path.join(json_dir, 'jp.json'), 'r', encoding='utf-8') as f:
            self.jp = json.load(f)

    def unify_entering_tone(self, py):
        if not py: return ""
        def fix_syl(s):
            s = s.strip()
            # if ends with h, and not nh, mh
            if s.endswith('h') and s not in ('nh', 'mh'):
                return s[:-1] + 'q'
            return s
        parts = re.split(r'([,/|\s]+)', py)
        return ''.join(fix_syl(p) if i % 2 == 0 else p for i, p in enumerate(parts))

    def load_wu_dicts(self):
        # Shanghai
        self.zaonhe = {}
        with open(os.path.join(self.assets_dir, 'wu', 'wugniu_zaonhe.dict.yaml'), 'r', encoding='utf-8') as f:
            for line in f:
                parts = line.strip().split('\t')
                if len(parts) >= 2 and len(parts[0]) == 1:
                    char = parts[0]
                    raw_py = re.sub(r'[0-9]+', '', parts[1].strip())
                    py = self.unify_entering_tone(raw_py)
                    if py:
                        pys = self.zaonhe.setdefault(char, [])
                        if py not in pys:
                            pys.append(py)

        # Wenling
        self.wenling = {}
        with open(os.path.join(self.assets_dir, 'wu', 'niohwae.dict.yaml'), 'r', encoding='utf-8') as f:
            for line in f:
                parts = line.strip().split('\t')
                if len(parts) >= 2 and len(parts[0]) == 1:
                    char = parts[0]
                    raw_py = re.sub(r'[0-9]+', '', parts[1].strip())
                    py = self.unify_entering_tone(raw_py)
                    if py:
                        pys = self.wenling.setdefault(char, [])
                        if py not in pys:
                            pys.append(py)

    def format_mc_single(self, item):
        item = item.strip()
        if not item: return ""
        raw = item
        tone = 0
        u = item[:-1] if len(item) > 1 else ""
        last = item[-1]
        cur = item
        if last == 'x':
            tone = 1
            cur = u
        elif last == 'h':
            tone = 2
            cur = u
        elif last == 'd':
            tone = 2
        elif last == 'p':
            tone = 3
            cur = u + 'm'
        elif last == 't':
            tone = 3
            cur = u + 'n'
        elif last == 'k':
            tone = 3
            cur = u + 'ng'

        init = ''
        fin = ''
        p = cur.find('0')
        if p != -1:
            init = '' if cur[:p] == 'i' else cur[:p]
            fin = cur[p+1:]
        else:
            for i in range(min(3, len(cur)), 0, -1):
                if cur[:i] in self.mc_initials:
                    init = cur[:i]
                    fin = cur[i:]
                    break
            if fin and fin[0] == 'j':
                if len(fin) >= 2:
                    fin = fin[1:] if (fin[1] in 'iy') else 'i' + fin[1:]
            if init and init.endswith('r'):
                if fin and fin[0] not in 'iy':
                    fin = 'r' + fin
            elif init and init.endswith('j'):
                if fin and fin[0] not in 'iy':
                    fin = 'i' + fin

        if init in self.mc_initials and fin in self.mc_finals:
            init_info = self.mc_initials[init]
            fin_info = self.mc_finals[fin]
            she = fin_info[0]
            deng = fin_info[1]
            kaihe = fin_info[2]
            rimes = fin_info[3]
            if tone < len(rimes):
                rime_char = rimes[tone]
                pingshui = self.mc_bieng_sjyix.get(rime_char, "")
                detail = f"{init_info}{she}{rime_char}{deng}{kaihe}"
                if pingshui:
                    detail += f" {pingshui}"
                return f"{raw} ({detail})"
        return raw

    def format_mc(self, s):
        if not s: return "", ""
        raw_list = [x.strip() for x in s.split(',') if x.strip()]
        detailed_list = [self.format_mc_single(x) for x in raw_list]
        return ', '.join(raw_list), ', '.join(detailed_list)

    def format_pu(self, s):
        if not s: return "", ""
        raw_list = [x.strip() for x in s.split(',') if x.strip()]
        res_pinyin = []
        vowels = ['a', 'o', 'e', 'i', 'u', 'v', 'n', 'm']
        for item in raw_list:
            if item[-1] in '1234':
                tone = item[-1]
                core = item[:-1]
            else:
                tone = '_'
                core = item
            pos = -1
            if len(core) > 2 and core.endswith('iu'):
                pos = len(core) - 1
            else:
                for v in vowels:
                    idx = core.find(v)
                    if idx != -1:
                        pos = idx
                        break
            if pos == -1:
                res_pinyin.append(item)
                continue
            disp = ''
            for i, c in enumerate(core):
                t = tone if i == pos else '_'
                key = c + t
                disp += self.pu_pinyin.get(key, c + (self.pu_pinyin.get('_' + t, '') if t != '_' else ''))
            res_pinyin.append(disp)
        return ', '.join(res_pinyin), ', '.join(raw_list)

    def to_hangul_single(self, s):
        FIRST_HANGUL = 0xac00
        L = len(s)
        p = 0
        for i in range(min(2, L), 0, -1):
            if s[:i] in self.kr_initials:
                p = i
                break
        init = s[:p]
        x = self.kr_initials.get(init, 0)
        q = L
        for i in range(max(p, L-2), L):
            if s[i:] in self.kr_finals:
                q = i
                break
        fin = s[q:]
        z = self.kr_finals.get(fin, 0)
        vow = s[p:q]
        if vow in self.kr_vowels:
            y = self.kr_vowels[vow]
            code = FIRST_HANGUL + (x * 21 + y) * 28 + z
            return chr(code)
        return s

    def format_kr(self, s):
        if not s: return "", ""
        raw_list = [x.strip() for x in s.split(',') if x.strip()]
        res_annotated = []
        for it in raw_list:
            m = re.match(r'^([a-z]+)\(([a-z]+)\)$', it)
            if m:
                h1 = self.to_hangul_single(m.group(1))
                h2 = self.to_hangul_single(m.group(2))
                res_annotated.append(f"{h1}({h2}) ({it})")
            else:
                h = self.to_hangul_single(it)
                if h != it:
                    res_annotated.append(f"{h} ({it})")
                else:
                    res_annotated.append(it)
        return ', '.join(res_annotated), ', '.join(raw_list)

    def format_vn(self, s):
        if not s: return ""
        raw_list = [x.strip() for x in s.split(',') if x.strip()]
        res = []
        for item in raw_list:
            if item[-1] in ['f', 'r', 'x', 's', 'j']:
                tone = item[-1]
                core = item[:-1]
            else:
                tone = '_'
                core = item
            out = ''
            p = 0
            while p < len(core):
                if p == len(core) - 1:
                    out += core[p]
                    break
                key = core[p:p+2]
                if (key + '_') in self.vn:
                    if key == 'dd' or (p + 4 <= len(core) and core[p:p+4] == 'uwow'):
                        out += self.vn[key + '_']
                    else:
                        out += self.vn.get(key + tone, self.vn[key + '_'])
                        tone = '_'
                    p += 2
                else:
                    out += core[p]
                    p += 1
            if tone != '_':
                v_idx = [i for i, c in enumerate(out) if c in 'aeiouy']
                if v_idx:
                    target_idx = v_idx[-1]
                    c = out[target_idx]
                    out = out[:target_idx] + self.vn.get(c + tone, c) + out[target_idx+1:]
            res.append(out)
        return ', '.join(res)

    def format_jp(self, s):
        if not s: return ""
        hira = self.jp.get('hiragana', {})
        hep = self.jp.get('hepburn', {})

        def convert_single(clean):
            def to_hira(sub):
                out = ''
                p = 0
                while p < len(sub):
                    matched = False
                    for i in range(min(4, len(sub)-p), 0, -1):
                        piece = sub[p:p+i]
                        if piece in hira:
                            out += hira[piece]
                            p += i
                            matched = True
                            break
                    if not matched:
                        out += sub[p]
                        p += 1
                return out

            def to_hepburn(sub):
                out = ''
                p = 0
                while p < len(sub):
                    matched = False
                    for i in range(min(5, len(sub)-p), 0, -1):
                        piece = sub[p:p+i]
                        if piece in hep:
                            out += hep[piece]
                            p += i
                            matched = True
                            break
                    if not matched:
                        out += sub[p]
                        p += 1
                return out

            h = to_hira(clean)
            r = to_hepburn(clean)
            if h and r and h != r:
                return f"{h} ({r})"
            return h or r

        clean = s.replace('*', '').replace('|', '')
        parts = re.split(r'(\[\d+\])', clean)
        if len(parts) > 1:
            out = []
            for p in parts:
                if re.match(r'^\[\d+\]$', p):
                    out.append(p)
                elif p:
                    subparts = [convert_single(x.strip()) for x in p.split(',') if x.strip()]
                    out.append(', '.join(subparts))
            res = ''
            for it in out:
                if re.match(r'^\[\d+\]$', it):
                    res += (' ' if res else '') + it + ' '
                else:
                    res += it
            return res
        else:
            subparts = [convert_single(x.strip()) for x in clean.split(',') if x.strip()]
            return ', '.join(subparts)

    def build(self):
        raw_db_path = os.path.join(self.base_dir, 'characterreadings_raw_original.db')
        if not os.path.exists(raw_db_path):
            raw_db_path = os.path.join(self.base_dir, 'characterreadings.db')
        print(f"Reading original database: {raw_db_path}...")
        conn_in = sqlite3.connect(raw_db_path)
        c_in = conn_in.cursor()

        # Load variants
        variants_map = {}
        for u, j in c_in.execute("SELECT unicode, json FROM characterreadings_variants").fetchall():
            try:
                v_list = json.loads(j)
                variants_map[u] = [chr(int(x, 16)) for x in v_list]
            except:
                pass

        rows = c_in.execute("""
            SELECT unicode, mc, pu, ct, sh, mn, kr, vn, jp_go, jp_kan, jp_tou, jp_kwan, jp_other
            FROM characterreadings
        """).fetchall()
        conn_in.close()

        print(f"Processing {len(rows)} characters...")
        processed_records = []

        for r in rows:
            u = r[0]
            char = chr(int(u, 16))
            mc_raw, mc_detail = self.format_mc(r[1])
            pu_diacritic, pu_raw = self.format_pu(r[2])
            ct = r[3] or ""

            # Wu Chinese: Shanghai (unified entering tone to -q)
            zh_pys = self.zaonhe.get(char, [])
            if not zh_pys and u in variants_map:
                for v_char in variants_map[u]:
                    if v_char in self.zaonhe:
                        zh_pys = self.zaonhe[v_char]
                        break
            if not zh_pys and r[4]:
                old_sh = re.sub(r'[0-9]+', '', r[4])
                old_sh = old_sh.replace('*', '').replace('|', '').replace('[', '').replace(']', '')
                zh_pys = [self.unify_entering_tone(p.strip()) for p in old_sh.split(',') if p.strip()]
            sh_zaonhe = ', '.join(zh_pys) if zh_pys else ""

            # Wu Chinese: Wenling (unified entering tone to -q)
            wl_pys = self.wenling.get(char, [])
            if not wl_pys and u in variants_map:
                for v_char in variants_map[u]:
                    if v_char in self.wenling:
                        wl_pys = self.wenling[v_char]
                        break
            sh_uenlin = ', '.join(wl_pys) if wl_pys else ""

            # Southern Min
            mn = r[5] or ""

            # Korean (with Romaja annotations)
            kr_annotated, kr_romaja = self.format_kr(r[6])

            # Vietnamese
            vn = self.format_vn(r[7])

            # Japanese (with Romaji annotations)
            jp_go = self.format_jp(r[8] or "")
            jp_kan = self.format_jp(r[9] or "")
            jp_tou = self.format_jp(r[10] or "")
            jp_kwan = self.format_jp(r[11] or "")
            jp_other = self.format_jp(r[12] or "")

            variants_chars = ', '.join(variants_map.get(u, []))

            rec = {
                'char': char,
                'unicode': u,
                'mc': mc_raw,
                'mc_detail': mc_detail,
                'pu': pu_diacritic,
                'pu_raw': pu_raw,
                'ct': ct,
                'sh_zaonhe': sh_zaonhe,
                'sh_uenlin': sh_uenlin,
                'mn': mn,
                'kr': kr_annotated,
                'kr_romaja': kr_romaja,
                'vn': vn,
                'jp_go': jp_go,
                'jp_kan': jp_kan,
                'jp_tou': jp_tou,
                'jp_kwan': jp_kwan,
                'jp_other': jp_other,
                'variants': variants_chars
            }
            processed_records.append(rec)

        print(f"Processed {len(processed_records)} records.")

        # 1. Output SQLite Database: characterreadings_custom.db
        db_path = os.path.join(self.base_dir, 'characterreadings_custom.db')
        if os.path.exists(db_path):
            os.remove(db_path)
        conn_out = sqlite3.connect(db_path)
        c_out = conn_out.cursor()

        c_out.execute("""
            CREATE TABLE characterreadings (
                char TEXT PRIMARY KEY,
                unicode TEXT,
                mc TEXT,
                mc_detail TEXT,
                pu TEXT,
                pu_raw TEXT,
                ct TEXT,
                sh_zaonhe TEXT,
                sh_uenlin TEXT,
                mn TEXT,
                kr TEXT,
                kr_romaja TEXT,
                vn TEXT,
                jp_go TEXT,
                jp_kan TEXT,
                jp_tou TEXT,
                jp_kwan TEXT,
                jp_other TEXT,
                variants TEXT
            )
        """)
        c_out.execute("CREATE INDEX idx_char ON characterreadings(char)")
        c_out.execute("CREATE INDEX idx_unicode ON characterreadings(unicode)")
        c_out.execute("CREATE INDEX idx_sh_zh ON characterreadings(sh_zaonhe)")
        c_out.execute("CREATE INDEX idx_sh_wl ON characterreadings(sh_uenlin)")

        c_out.executemany("""
            INSERT INTO characterreadings VALUES (
                :char, :unicode, :mc, :mc_detail, :pu, :pu_raw, :ct,
                :sh_zaonhe, :sh_uenlin, :mn, :kr, :kr_romaja, :vn,
                :jp_go, :jp_kan, :jp_tou, :jp_kwan, :jp_other, :variants
            )
        """, processed_records)
        conn_out.commit()
        conn_out.close()
        print(f"Saved SQLite database: {db_path} ({os.path.getsize(db_path)} bytes)")

        # 2. Output CSV file: characterreadings_custom.csv
        csv_path = os.path.join(self.base_dir, 'characterreadings_custom.csv')
        headers = [
            '漢字', 'Unicode', '中古音(Baxter)', '中古音韻地位', '普通話拼音', '普通話原始',
            '粵語拼音', '吳語上海(無調統一-q)', '吳語台州(無調統一-q)', '閩南語', '韓語(帶羅馬字)', '韓語羅馬字',
            '越南語漢越音', '日語吳音(帶羅馬字)', '日語漢音(帶羅馬字)', '日語唐音', '日語慣用音', '日語其他音', '異體繁簡字'
        ]
        with open(csv_path, 'w', encoding='utf-8-sig', newline='') as f:
            writer = csv.writer(f)
            writer.writerow(headers)
            for r in processed_records:
                writer.writerow([
                    r['char'], r['unicode'], r['mc'], r['mc_detail'], r['pu'], r['pu_raw'],
                    r['ct'], r['sh_zaonhe'], r['sh_uenlin'], r['mn'], r['kr'], r['kr_romaja'],
                    r['vn'], r['jp_go'], r['jp_kan'], r['jp_tou'], r['jp_kwan'], r['jp_other'],
                    r['variants']
                ])
        print(f"Saved CSV export: {csv_path} ({os.path.getsize(csv_path)} bytes)")

        # 3. Output compact JS data for instant web browsing: dict_data.js
        compact_data = []
        for r in processed_records:
            jp_list = []
            if r['jp_go']: jp_list.append(f"吳:{r['jp_go']}")
            if r['jp_kan']: jp_list.append(f"漢:{r['jp_kan']}")
            if r['jp_tou']: jp_list.append(f"唐:{r['jp_tou']}")
            if r['jp_kwan']: jp_list.append(f"慣:{r['jp_kwan']}")
            if r['jp_other']: jp_list.append(f"他:{r['jp_other']}")
            jp_str = ' | '.join(jp_list)

            compact_data.append([
                r['char'],
                r['unicode'],
                r['mc_detail'] or r['mc'],
                r['pu'],
                r['ct'],
                r['sh_zaonhe'],
                r['sh_uenlin'],
                r['mn'],
                r['kr'],
                r['vn'],
                jp_str,
                r['variants']
            ])

        js_path = os.path.join(self.base_dir, 'dict_data.js')
        with open(js_path, 'w', encoding='utf-8') as f:
            f.write("/* CharacterReadings with Wu Chinese (Shanghai & Wenling unified -q, JP/KR Romaji) - Built on " + datetime.now().isoformat() + " */\n")
            f.write("window.CHARACTER_READINGS_DATA = ")
            json.dump(compact_data, f, ensure_ascii=False, separators=(',', ':'))
            f.write(";\n")
        print(f"Saved JS data: {js_path} ({os.path.getsize(js_path)} bytes)")

if __name__ == '__main__':
    builder = FullDictionaryBuilder()
    builder.build()
