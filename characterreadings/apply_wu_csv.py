import csv
import json
import re
import sys
import os

base_dir = os.path.dirname(os.path.abspath(__file__))
csv_path = os.path.join(base_dir, 'wu_translation.csv')
html_path = os.path.join(base_dir, 'index.html')

def load_siauzy_map():
    with open(os.path.join(base_dir, 'siauzy_data.js'), 'r', encoding='utf-8') as f:
        siauzy_code = f.read()
        idx1 = siauzy_code.find('const SIAUZY_MAP = {')
        idx2 = siauzy_code.find('};', idx1)
        return json.loads(siauzy_code[idx1 + len('const SIAUZY_MAP = '):idx2+1])

siauzy_map = load_siauzy_map()
def get_sz(k):
    return siauzy_map.get(k, '')

token_map = {
    'chileqda': (get_sz('chiq') or get_sz('chi')) + get_sz('leq') + get_sz('da'),
    'chiqleq': get_sz('chiq') + get_sz('leq'),
    'feqkhie': get_sz('feq') + get_sz('khie'),
    'feqciq': get_sz('feq') + get_sz('ciq'),
    'kukheq': get_sz('ku') + (get_sz('kheq') or get_sz('khie')),
    'kuleq': get_sz('ku') + get_sz('leq'),
    'leqghau': get_sz('leq') + get_sz('ghau'),
    'lishian': get_sz('li') + get_sz('shian'),
    'm meq': get_sz('m') + get_sz('meq'),
    'loma': get_sz('lo') + get_sz('ma'),
    'keq': get_sz('keq'),
    'leq': get_sz('leq'),
    'toq': get_sz('toq'),
    'teq': get_sz('teq'),
    'theq': get_sz('theq'),
    'shian': get_sz('shian'),
    'zy': get_sz('zy'),
    'taq': get_sz('taq'),
    'beq': get_sz('beq'),
    'liau': get_sz('liau'),
    'chin': get_sz('chin'),
    'deu': get_sz('deu'),
    'khie': get_sz('khie'),
    'veq': get_sz('veq'),
    'tiq': get_sz('tiq'),
    'khau': get_sz('khau'),
    'gho': get_sz('gho'),
    'chian': get_sz('chian'),
    'lau': get_sz('lau'),
}
sorted_tokens = sorted(token_map.keys(), key=lambda x: len(x), reverse=True)

def convert_wu_string(text, key=""):
    if not text:
        return ""
    protected = []
    def save_prot(m):
        protected.append(m.group(0))
        return f"__PROT_{len(protected)-1}__"

    s = re.sub(r'\{[a-zA-Z0-9_]+\}', save_prot, text)
    s = re.sub(r'\[[a-zA-Z0-9_]+\]', save_prot, s)
    s = re.sub(r'dict_data\.js', save_prot, s)
    s = re.sub(r'CharacterReadings', save_prot, s)
    s = re.sub(r'CSV', save_prot, s)
    s = re.sub(r'JSON', save_prot, s)
    
    if 'searchPlaceholderPron' in key:
        s = re.sub(r'han、hoe、hie', save_prot, s)

    for tok in sorted_tokens:
        sz = token_map[tok]
        s = re.sub(re.escape(tok), sz, s)

    for i, p in enumerate(protected):
        s = s.replace(f"__PROT_{i}__", p)

    return s

def load_csv():
    trans = {}
    custom_count = 0
    with open(csv_path, 'r', encoding='utf-8-sig') as f:
        reader = csv.DictReader(f)
        for row in reader:
            k = row['鍵名 (Key)'].strip()
            custom = row['您的吳語自定義翻譯 (請填寫/修改)'].strip()
            draft = row['吳語參考草稿'].strip()
            if custom:
                custom_count += 1
                raw_val = custom
            else:
                raw_val = draft
            trans[k] = convert_wu_string(raw_val, k)
    if not trans.get('pronResultCount'):
        trans['pronResultCount'] = f"{{label}} 照「{{q}}」反{token_map['kuleq']}尋：攏共 {{n}} 隻字{{suffix}}"
    return trans, custom_count

def build_wuu_object(trans):
    return {
        'title': trans.get('title', '漢字音典 CharacterReadings'),
        'brandTitle': trans.get('brandTitle', '漢字音典'),
        'brandSub': trans.get('brandSub', f'20,903  {token_map["keq"]}漢字'),
        'favLabel': trans.get('favLabel', '生字簿'),
        'favViewTitle': trans.get('favViewTitle', '望生字簿'),
        'themeBtnTitle': trans.get('themeBtnTitle', f'明暗換轉{token_map["leq"]}'),
        'searchPlaceholderChar': trans.get('searchPlaceholderChar', f'漢字輸進{token_map["leq"]}（多字 / 整段話{token_map["toq"]} 輸{token_map["teq"]}進{token_map["keq"]}）…'),
        'searchPlaceholderPron': trans.get('searchPlaceholderPron', f'讀音輸進{token_map["leq"]}尋{token_map["chiqleq"]}，譬如 han、hoe、hie …'),
        'searchBtn': trans.get('searchBtn', '尋字'),
        'clearBtn': trans.get('clearBtn', f'清{token_map["theq"]}'),
        'modeChar': trans.get('modeChar', '照漢字尋'),
        'modePron': trans.get('modePron', '照讀音尋'),
        'pronSelectLabel': trans.get('pronSelectLabel', f'反{token_map["kuleq"]}尋 音系'),
        'pronOptions': {
            'pu': trans.get('pronOptions.pu', '普通話 · 拼音'),
            'ct': trans.get('pronOptions.ct', '廣東言話 · 粵拼'),
            'mn': trans.get('pronOptions.mn', f'閩南言話 · 台灣{token_map["loma"]}字'),
            'sh_zaonhe': trans.get('pronOptions.sh_zaonhe', '呉越言話 · 上海話'),
            'sh_uenlin': trans.get('pronOptions.sh_uenlin', '呉越言話 · 台州話'),
            'mc': trans.get('pronOptions.mc', '中古中國言話'),
            'jp': trans.get('pronOptions.jp', f'日本言話 · 假名 / {token_map["loma"]}字'),
            'kr': trans.get('pronOptions.kr', f'韓國言話 · 諺文 / {token_map["loma"]}字'),
            'vn': trans.get('pronOptions.vn', '越南言話 · 漢越音')
        },
        'expandVariants': trans.get('expandVariants', f'繁簡寫 組隊 顯示{token_map["chiqleq"]}'),
        'examplesLabel': trans.get('examplesLabel', f'試々{token_map["shian"]}'),
        'chipNong': trans.get('chipNong', f'呉越言話{token_map["keq"]}「儂」'),
        'chipSentence': trans.get('chipSentence', '整句話'),
        'chipSh': trans.get('chipSh', f'反{token_map["kuleq"]}尋上海話{token_map["keq"]} [hoe]'),
        'chipTz': trans.get('chipTz', f'反{token_map["kuleq"]}尋台州話{token_map["keq"]} [hie]'),
        'loadingData': trans.get('loadingData', f'字典數據 加載{token_map["chileqda"]}…'),
        'dataNotFound': trans.get('dataNotFound', f'尋{token_map["feqciq"]} dict_data.js，{token_map["zy"]}佢{token_map["taq"]} {token_map["keq"]}網頁 勒同樣{token_map["keq"]}文件夾{token_map["lishian"]}。'),
        'recommended': trans.get('recommended', f'常日用{token_map["keq"]}字· 輸入{token_map["beq"]}查{token_map["liau"]}'),
        'resultCount': trans.get('resultCount', '攏共 {n} 隻字'),
        'pronResultCount': trans.get('pronResultCount', f'{{label}} 照「{{q}}」反{token_map["kuleq"]}尋：攏共 {{n}} 隻字{{suffix}}'),
        'top300Suffix': trans.get('top300Suffix', f'（單{token_map["chin"]}顯示{token_map["deu"]} 300 {token_map["khie"]}）'),
        'emptyTitle': trans.get('emptyTitle', f'尋{token_map["feqciq"]}'),
        'emptyDesc': trans.get('emptyDesc', f'查查{token_map["shian"]}輸入 ，要{token_map["veq"]}試々{token_map["shian"]}「繁簡寫 組隊 顯示{token_map["chiqleq"]}」。'),
        'loadMore': trans.get('loadMore', f'多{token_map["tiq"]} 加入'),
        'groupMcChinese': trans.get('groupMcChinese', '中古 ·中國言話'),
        'variantsLabel': trans.get('variantsLabel', '異體 / 繁簡'),
        'wuTags': {
            'sh': trans.get('wuTags.sh', '上海'),
            'tz': trans.get('wuTags.tz', '台州')
        },
        'jpTags': {
            '吳': trans.get('jpTags.吳', '吳音'),
            '漢': trans.get('jpTags.漢', '漢音'),
            '唐': trans.get('jpTags.唐', '唐音'),
            '慣': trans.get('jpTags.慣', '慣用音'),
            '他': trans.get('jpTags.他', f'個{token_map["khie"]}')
        },
        'favAdd': trans.get('favAdd', '加進生字簿'),
        'favRemove': trans.get('favRemove', f'生字簿{token_map["teq"]}移出{token_map["leq"]}'),
        'copyReadings': trans.get('copyReadings', f'全部讀音 複製{token_map["kukheq"]}'),
        'myFavorites': trans.get('myFavorites', '我個生字簿 · 攏總 {n} 隻字'),
        'toastFavRemoved': trans.get('toastFavRemoved', f'{token_map["beq"]}「{{char}}」勒 生字簿{token_map["teq"]} 移出{token_map["leqghau"]}'),
        'toastFavAdded': trans.get('toastFavAdded', f'{token_map["beq"]}「{{char}}」勒 生字簿{token_map["teq"]} 加進{token_map["leqghau"]}'),
        'toastCopySuccess': trans.get('toastCopySuccess', f'「{{char}}」{token_map["keq"]} 全部讀法 複製{token_map["khau"]}'),
        'toastCopyFail': trans.get('toastCopyFail', f'複製{token_map["feqkhie"]} 自己手動複製{token_map["gho"]}'),
        'noExportData': trans.get('noExportData', f'{token_map["chian"]} 數據{token_map["m meq"]}'),
        'toastExportCsv': trans.get('toastExportCsv', f'{{n}} 條 CSV匯出{token_map["lau"]}'),
        'toastExportJson': trans.get('toastExportJson', f'{{n}} 條 JSON匯出{token_map["lau"]}'),
        'copyLabels': {
            'mc': trans.get('copyLabels.mc', '中古中國言話'),
            'pu': trans.get('copyLabels.pu', '普通話'),
            'ct': trans.get('copyLabels.ct', '廣東言話'),
            'mn': trans.get('copyLabels.mn', '閩南言話'),
            'shZh': trans.get('copyLabels.shZh', '呉越上海話'),
            'shWl': trans.get('copyLabels.shWl', '呉越台州話'),
            'jp': trans.get('copyLabels.jp', '日本言話'),
            'kr': trans.get('copyLabels.kr', '韓國言話'),
            'vn': trans.get('copyLabels.vn', '越南言話')
        },
        'langs': {
            'mc': { 'name': trans.get('langs.mc.name', '中古中國言話'), 'note': trans.get('langs.mc.note', '切韻 · 廣韻') },
            'pu': { 'name': trans.get('langs.pu.name', '普通話'), 'note': trans.get('langs.pu.note', '拼音') },
            'ct': { 'name': trans.get('langs.ct.name', '廣東言話'), 'note': trans.get('langs.ct.note', '粵拼') },
            'mn': { 'name': trans.get('langs.mn.name', '閩南言話'), 'note': trans.get('langs.mn.note', '臺羅') },
            'wu': { 'name': trans.get('langs.wu.name', '吳越言話'), 'note': trans.get('langs.wu.note', '小字 · 拼音') },
            'jp': { 'name': trans.get('langs.jp.name', '日本言話'), 'note': trans.get('langs.jp.note', f'漢字音 · {token_map["loma"]}字') },
            'kr': { 'name': trans.get('langs.kr.name', '韓國言話'), 'note': trans.get('langs.kr.note', f'諺文 · {token_map["loma"]}字') },
            'vn': { 'name': trans.get('langs.vn.name', '越南言話'), 'note': trans.get('langs.vn.note', '漢越音') }
        }
    }

def main():
    print(f"讀取吳語翻譯檔案: {csv_path}")
    trans, custom_count = load_csv()
    print(f"共讀取 {len(trans)} 個詞條，其中自定義填寫項: {custom_count} 項（已自動轉換虛詞為吳小字）")

    wuu_obj = build_wuu_object(trans)
    s = json.dumps(wuu_obj, ensure_ascii=False, indent=4)
    lines = s.split('\n')
    indented = '\n'.join(('            ' + l if i > 0 else l) for i, l in enumerate(lines))
    new_wuu_entry = f"        'wuu': {indented},"

    with open(html_path, 'r', encoding='utf-8') as f:
        html = f.read()

    pos_start = html.find("        'wuu': {")
    if pos_start == -1:
        print("錯誤：在 index.html 中未找到 'wuu' 語系區塊！")
        sys.exit(1)
    
    pos_end = html.find("        'en': {", pos_start)
    if pos_end == -1:
        print("錯誤：在 index.html 中未找到 'en' 語系區塊！")
        sys.exit(1)

    new_html = html[:pos_start] + new_wuu_entry + "\n" + html[pos_end:]

    with open(html_path, 'w', encoding='utf-8') as f:
        f.write(new_html)

    print(f"已成功將最新吳語翻譯（包含吳小字虛詞）更新至 {html_path}！")

if __name__ == '__main__':
    main()
