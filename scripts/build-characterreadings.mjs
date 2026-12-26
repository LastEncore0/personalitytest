import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const ORIGIN = "https://zerostudio.cc";
const CR_LOCALES = {
  "zh-Hant": {
    path: "/characterreadings/",
    studioPrefix: "/",
    atlasUrl: `${ORIGIN}/atlas/`,
    personalityUrl: `${ORIGIN}/personality/`,
    title: "漢字音典 CharacterReadings｜中古漢語、方言與域外漢音對照",
    description:
      "收錄 20,902 個漢字的跨語種音韻字典：一次對照中古漢語（切韻音系）、普通話、粵語、閩南語、吳語（上海・台州）及日語（吳音・漢音）、韓語、越南語讀音，支援讀音反查與異體字歸併。",
    brandHtml: "漢字音典<em>CharacterReadings</em>",
    brandSub: "20,902 漢字 · 中古音韻 · 方言語音",
    searchPlaceholder: "輸入漢字（支援多字 / 整段文字）…",
    searchBtn: "查詢",
    modeChar: "漢字查音",
    modePron: "讀音反查",
    pronSelectLabel: "反查音系",
    expandVariants: "展開其他異體字",
    examplesLabel: "試試：",
    favLabel: "生字本",
    clearBtn: "清除",
    chipNong: "吳語「你」",
    chipSentence: "整句",
    chipShHtml: '<span class="chip-meta">反查吳語</span><span class="chip-code">hoe</span>',
    loadingData: "正在載入字典數據…",
    loadMore: "載入更多…",
    pronOptions: [
      ["pu", "普通話 · 拼音"],
      ["ct", "粵語 · 粵拼"],
      ["mn", "閩南話 · 臺羅"],
      ["wu", "吳語 · 拼音"],
      ["mc", "中古漢語"],
      ["jp", "日語 · 假名 / 羅馬字"],
      ["kr", "韓語 · 諺文 / 羅馬字"],
      ["vn", "越南語 · 漢越音"],
    ],
    anchorLabel: "音系覆蓋、代表字讀音範例與術語速查 ↓",
    footerBrand: "© 2026 Zero Studio · 漢字音典 CharacterReadings",
    footerDesc: "中古漢語 · 方言音系 · 域外漢音 對照字典",
    footerNavLabel: "導覽列",
    footerLinks: {
      studio: "Zero Studio",
      atlas: "世界地圖",
      personality: "性格診斷",
      about: "關於工作室",
      privacy: "隱私說明",
      terms: "使用條款",
      contact: "聯絡",
    },
    faq: [
      {
        q: "漢字音典支援哪些檢索方式？可以一次查詢整句古詩或用讀音反查嗎？",
        a: "支援單字、多字詞彙、整段古詩文批次查詢，以及「讀音反查」模式。切換至讀音反查後，可選擇普通話、粵語、閩南語、吳語、中古漢語、日語、韓語或越南語，輸入拉丁拼音或假名／諺文反查對應漢字。",
      },
      {
        q: "卡片中閩南語的 *星號* 與 |直線|、日語的吳音／漢音標籤分別代表什麼？",
        a: "閩南語欄位中，以星號包圍（或標示為文讀）代表讀書音（文讀），直線標記代表口語常用白讀；日語欄位將漢字音細分為吳音、漢音、唐音、慣用音與其他層次，方便直接比較不同歷史時期傳入日本的語音特徵。",
      },
      {
        q: "生字本與偏好設定會上傳到伺服器嗎？可以匯出查詢結果嗎？",
        a: "不會。所有檢索、異體字展開、生字本收藏與介面偏好皆在瀏覽器本機端執行與儲存（localStorage），無須註冊帳號。你也可以一鍵將目前的查詢結果匯出為 UTF-8 CSV 或 JSON 檔案留存。",
      },
    ],
  },
  en: {
    path: "/characterreadings/en/",
    studioPrefix: "/en/",
    atlasUrl: `${ORIGIN}/atlas/en/`,
    personalityUrl: `${ORIGIN}/personality/en/`,
    title: "CharacterReadings | Middle Chinese, Sinitic Dialects & Sino-Xenic Lexicon",
    description:
      "Cross-reference 20,902 Chinese characters across Middle Chinese, Mandarin, Cantonese, Hokkien, Shanghainese, Taizhou Wu, Japanese (Go-on & Kan-on), Korean, and Sino-Vietnamese with reverse phonetic lookup.",
    brandHtml: "CharacterReadings",
    brandSub: "20,902 Characters · Historical & Regional Phonology",
    searchPlaceholder: "Enter characters, words, or a line of text…",
    searchBtn: "Search",
    modeChar: "By Character",
    modePron: "Reverse Lookup",
    pronSelectLabel: "Phonology",
    expandVariants: "Include other variants",
    examplesLabel: "Try:",
    favLabel: "Saved",
    clearBtn: "Clear",
    chipNong: "Wu “you”",
    chipSentence: "Verse",
    chipShHtml: '<span class="chip-meta">Reverse Wu</span><span class="chip-code">hoe</span>',
    loadingData: "Loading dictionary data…",
    loadMore: "Load more…",
    pronOptions: [
      ["pu", "Mandarin · Pinyin"],
      ["ct", "Cantonese · Jyutping"],
      ["mn", "Hokkien · Tai-lo"],
      ["wu", "Wu · Romanization"],
      ["mc", "Middle Chinese"],
      ["jp", "Japanese · Kana / Romaji"],
      ["kr", "Korean · Hangul / Romaja"],
      ["vn", "Vietnamese · Quoc ngu"],
    ],
    anchorLabel: "Phonological Scope, Real Examples & Glossary ↓",
    footerBrand: "© 2026 Zero Studio · CharacterReadings",
    footerDesc: "Historical Phonology · Sinitic Varieties · Sino-Xenic Lexicon",
    footerNavLabel: "Footer navigation",
    footerLinks: {
      studio: "Zero Studio",
      atlas: "Atlas Studio",
      personality: "Personality Tests",
      about: "About",
      privacy: "Privacy",
      terms: "Terms",
      contact: "Contact",
    },
    faq: [
      {
        q: "What lookup modes does CharacterReadings support?",
        a: "You can paste a single character, a multi-character compound, or an entire line of classical poetry to compare nine phonological traditions side by side, or switch to Reverse Lookup to search characters by romanization, kana, or Hangul across eight varieties.",
      },
      {
        q: "How do I read Hokkien literary/colloquial markers and Japanese reading strata?",
        a: "In Hokkien entries, literary readings (wen) reflect formal reading traditions while colloquial readings (bai) reflect older everyday spoken strata. In Japanese entries, readings are separated into Go-on, Kan-on, To-on, Kan'yo-on, and other layers so historical sound shifts stay visible.",
      },
      {
        q: "Is my favorites list sent to a server, and can I export lookup results?",
        a: "No. All searches, variant expansions, favorites, and theme preferences stay strictly inside your browser with no account required. Any current result set can be exported locally as UTF-8 CSV or JSON.",
      },
    ],
  },
  ja: {
    path: "/characterreadings/ja/",
    studioPrefix: "/ja/",
    atlasUrl: `${ORIGIN}/atlas/ja/`,
    personalityUrl: `${ORIGIN}/personality/ja/`,
    title: "漢字音典 CharacterReadings｜中古漢語・中国方言・日韓越漢字音の対照辞典",
    description:
      "20,902字の漢字について中古漢語（広韻音系）・普通話・広東語・閩南語・呉語（上海・台州）・日本語（呉音・漢音・唐音）・韓国語・ベトナム語漢字音を横断検索。読みからの逆引きや異体字統合にも対応。",
    brandHtml: "漢字音典<em>CharacterReadings</em>",
    brandSub: "20,902字 · 中古音韻 · 方言・域外漢字音",
    searchPlaceholder: "漢字・熟語・漢詩の一節を入力…",
    searchBtn: "検索",
    modeChar: "漢字から検索",
    modePron: "読みから逆引き",
    pronSelectLabel: "逆引き音系",
    expandVariants: "他の異体字を展開",
    examplesLabel: "例：",
    favLabel: "単語帳",
    clearBtn: "クリア",
    chipNong: "呉語「あなた」",
    chipSentence: "漢詩の一節",
    chipShHtml: '<span class="chip-meta">呉語逆引き</span><span class="chip-code">hoe</span>',
    loadingData: "辞書データを読み込み中…",
    loadMore: "さらに表示…",
    pronOptions: [
      ["pu", "普通話 · ピンイン"],
      ["ct", "広東語 · 粤拼"],
      ["mn", "閩南語 · 台羅"],
      ["wu", "呉語 · ローマ字"],
      ["mc", "中古漢語"],
      ["jp", "日本語 · 仮名 / ローマ字"],
      ["kr", "韓国語 · ハングル / ローマ字"],
      ["vn", "ベトナム語 · 漢越音"],
    ],
    anchorLabel: "収録音系・代表字の読み対照・用語早見 ↓",
    footerBrand: "© 2026 Zero Studio · 漢字音典 CharacterReadings",
    footerDesc: "中古漢語 · 方言音系 · 域外漢字音 対照辞典",
    footerNavLabel: "フッターナビゲーション",
    footerLinks: {
      studio: "Zero Studio",
      atlas: "世界地図",
      personality: "性格診断",
      about: "スタジオについて",
      privacy: "プライバシー",
      terms: "利用案内",
      contact: "お問い合わせ",
    },
    faq: [
      {
        q: "どのような検索方法に対応していますか？漢詩の一節や読みからの逆引きはできますか？",
        a: "単漢字だけでなく熟語や漢詩の一文をまとめて入力して並列比較できるほか、「読みから逆引き」モードで普通話・広東語・閩南語・呉語・中古漢語・日本語・韓国語・ベトナム語の音表記から該当漢字を一覧検索できます。",
      },
      {
        q: "閩南語の文白異読や日本語の呉音・漢音ラベルはどう見分けますか？",
        a: "閩南語では読書音（文読）と日常口語音（白読）が区別して表示され、日本語では呉音・漢音・唐音・慣用音・その他が層ごとに整理されています。時代差や伝来経路による音韻の違いを一目で確認できます。",
      },
      {
        q: "単語帳や設定はサーバーに送信されますか？結果の書き出しは可能ですか？",
        a: "送信されません。検索処理・異体字展開・お気に入り保存・テーマ設定はすべてブラウザー内で完結し、アカウント登録は不要です。現在の検索結果はそのまま UTF-8 の CSV または JSON で書き出せます。",
      },
    ],
  },
};

function renderFaq(items) {
  return `<div class="faq-list">${items
    .map(({ q, a }) => `<div class="faq-item"><h3>${q}</h3><p>${a}</p></div>`)
    .join("")}</div>`;
}

function buildArticleBody(locale) {
  if (locale === "zh-Hant") {
    return `
      <div class="methodology-container">
        <section class="doc-section">
          <h2 id="characterreadings-methodology-title">收錄語種與音系覆蓋範圍</h2>
          <p data-provenance>字形歸併參考 Unicode Unihan 17.0 與 OpenCC。中古音欄列出《廣韻》音韻地位及 Baxter 式轉寫。各地方讀音與域外音來自本站整合字庫，部分條目的原始辭書及版本以本站整合字庫所收錄者為準。空欄表示未收錄，不能據此斷定當地沒有這個讀音。 <a href="https://www.unicode.org/reports/tr38/">Unihan ↗</a> · <a href="https://github.com/BYVoid/OpenCC">OpenCC ↗</a></p>
          <p><strong>漢字音典（CharacterReadings）</strong>以 <strong>20,902 個漢字</strong>（基本漢字區段 <code>U+4E00–U+9FA5</code>，經簡繁與日新字體歸併為 <strong>18,092 個規範字頭</strong>）為檢索核心，在同一張卡片內橫向對照 <strong>9 大歷史與現代音系</strong>，協助讀者直觀觀察上古至中古音系在東亞各地的分化與保留：</p>
          <ul>
            <li><strong>中古漢語（13,522 字）</strong>：標示 Baxter 拉丁擬音與《廣韻》音韻地位（聲母、攝、韻目、等、開合、聲調與平水韻），作為貫穿古今演變的對照基準。</li>
            <li><strong>現代官話與南方漢語方言</strong>：收錄<strong>普通話</strong>（漢語拼音，20,851 字）、<strong>粵語</strong>（LSHK 粵拼 1–6 聲，20,900 字）、<strong>閩南語</strong>（臺羅拼音含文白異讀標記，14,445 字）、<strong>吳語·上海話</strong>（12,706 字）與<strong>吳語·台州／溫嶺話</strong>（10,966 字，搭配吳語小字與無調拼音）。</li>
            <li><strong>域外漢字音</strong>：收錄<strong>韓語漢字音</strong>（諺文與羅馬字，20,890 字）、<strong>越南語漢越音</strong>（國語字，11,145 字）及<strong>日語漢字音</strong>（假名與黑本式羅馬字，12,325 字，細分吳音、漢音、唐音、慣用音與他音五層）。</li>
          </ul>
          <figure class="methodology-map-gallery">
            <div class="map-stage">
              <button type="button" class="map-zoom-btn" onclick="openMapLightbox()" aria-label="檢視高解析東亞漢字文化圈語音分佈圖">
                <img src="/characterreadings/assets/sinosphere-languages-map.webp" alt="東亞與東南亞漢字文化圈語言分佈圖，標示官話、晉語、吳語、徽語、贛語、湘語、客家話、粵語、閩語及日語、韓語、越南語分區。" width="2048" height="1626" loading="lazy" decoding="async">
                <span class="map-zoom-pill" aria-hidden="true"><svg class="i"><use href="#i-expand"/></svg>點擊放大全圖</span>
              </button>
            </div>
            <figcaption class="map-sidebar">
              <div class="map-fig-label">FIG. 01 / 漢字文化圈語言地理</div>
              <p class="map-caption-text"><strong>漢語方言與域外漢音的地理分層：</strong>北方官話與晉語覆蓋黃河流域與西南，吳語盤據長三角與浙江，粵語、客家話與閩語群沿東南丘陵與海岸保留豐富的鼻音與塞音韻尾；域外則以日語（吳音・漢音）、韓語與越南語漢越音形成珍貴的歷史語音切面。</p>
              <p class="map-caption-text">想親自依地區填色比較語言過渡帶？前往 <a href="https://zerostudio.cc/atlas/">Atlas Studio 世界地圖製作器</a>。</p>
            </figcaption>
          </figure>
        </section>

        <section class="doc-section">
          <h2>檢索技巧與代表字讀音對照範例</h2>
          <p>在上方輸入框可直接貼上單字、詞彙或整句古詩（如「春江潮水連海平」）並列檢索；切換為<strong>「讀音反查」</strong>後，可指定音系輸入拼音、粵拼、臺羅、吳語拼音、假名或諺文反查同音字；勾選「展開其他異體字」則能同步檢視相關通假與異體字頭。</p>
          <p>以下直接取材自本站實際字庫的兩組代表性讀音對照，示範如何判讀拉丁音標、調類數字、文白異讀與古今演變規律：</p>

          <h3>範例一：「學」（U+5B78）——全濁聲母、入聲韻尾與文白層次</h3>
          <div class="reading-table-wrap">
            <table class="reading-example-table">
              <thead><tr><th>音系</th><th>實際收錄讀音</th><th>音韻觀察重點</th></tr></thead>
              <tbody>
                <tr><td><strong>中古漢語</strong></td><td><code>ghruk</code>（匣江覺二開 入聲3覺）</td><td>全濁喉擦音 <code>gh-</code>（匣母），帶舌根塞音韻尾 <code>-k</code> 的入聲字。</td></tr>
                <tr><td><strong>普通話</strong></td><td><code>xué</code></td><td>全濁清化且入聲塞尾完全脫落，歸入陽平（第二聲）。</td></tr>
                <tr><td><strong>粵語</strong></td><td><code>hok6</code></td><td>保留入聲 <code>-k</code> 韻尾；數字 <code>6</code> 表示陽入（低平短調，對應陽去調值）。</td></tr>
                <tr><td><strong>吳語（上海／台州）</strong></td><td>上海 <code>yaq, ghoq</code>｜台州 <code>ghoq</code></td><td>保留中古濁音聲母 <code>gh-</code>，入聲 <code>-k</code> 弱化為喉塞音 <code>-q</code>；上海區分文讀 <code>yaq</code> 與白讀 <code>ghoq</code>。</td></tr>
                <tr><td><strong>閩南語</strong></td><td><code>*hak8*</code>, <code>|oh8|</code></td><td>星號 <code>*hak8*</code> 為保留 <code>-k</code> 尾的文讀（用於「學校」），直線 <code>|oh8|</code> 為弱化為喉塞尾 <code>-h</code> 的白讀（用於「學堂／學習」），<code>8</code> 為陽入調。</td></tr>
                <tr><td><strong>韓語／越南語</strong></td><td>韓 <code>학 (hak), 교 (gyo), 할 (hal)</code>｜越 <code>học</code></td><td>韓語 <code>-k</code> 與越南語 <code>-c</code> 皆忠實保留中古舌根入聲塞尾。</td></tr>
                <tr><td><strong>日語</strong></td><td><code>吳:がく (gaku)</code>｜<code>漢:かく (kaku)</code></td><td>南朝傳入的吳音保留濁音 <code>g-</code>，唐代長安音系的漢音則反映清化後的 <code>k-</code>，雙音節 <code>-ku</code> 對應古 <code>-k</code> 尾。</td></tr>
              </tbody>
            </table>
          </div>

          <h3 id="reading-pair" style="scroll-margin-top:100px">範例二：「精」（U+7CBE）對照「經」（U+7D93）——普通話尖團合流 vs. 方言尖團分立</h3>
          <p>在現代普通話中，「精」與「經」同讀 <code>jīng</code>（尖團合流），但透過跨音系對照立刻能還原它們截然不同的歷史聲母來源：</p>
          <div class="reading-table-wrap">
            <table class="reading-example-table">
              <thead><tr><th>漢字（Unicode）</th><th>中古漢語</th><th>普通話</th><th>粵語</th><th>吳語（上海／台州）</th><th>閩南語</th><th>韓／越／日</th></tr></thead>
              <tbody>
                <tr><td><strong>精</strong>（U+7CBE）</td><td><code>cieng</code>（精梗清三開 下平8庚）</td><td><code>jīng</code></td><td><code>zing1(zeng1)</code></td><td>上海 <code>tsin</code>｜台州 <code>cin</code></td><td><code>|tsiann1|,*tsing1*,|tsinn1|</code></td><td>韓 <code>정 (jeong)</code>｜越 <code>tinh</code>｜日 <code>吳:しょう / 漢:せい</code></td></tr>
                <tr><td><strong>經</strong>（U+7D93）</td><td><code>keng</code>（見梗青四開 下平9青）</td><td><code>jīng</code></td><td><code>ging1</code></td><td>上海 <code>cin</code>｜台州 <code>kin, cin</code></td><td><code>|kenn1/kinn1|,*king1*</code></td><td>韓 <code>경 (gyeong)</code>｜越 <code>kinh</code>｜日 <code>吳:きょう / 漢:けい / 唐:きん</code></td></tr>
              </tbody>
            </table>
          </div>
          <p>「精」屬齒頭音精母（<code>c-</code>），「經」屬牙音見母（<code>k-</code>）：粵語（<code>z-</code> vs. <code>g-</code>）、閩南語（<code>ts-</code> vs. <code>k-</code>）、老派上海話（<code>tsin</code> vs. <code>cin</code>）、台州話白讀（<code>kin</code>）以及韓越日漢音都清晰保留了這道分界；而日語「經」字更同時呈現吳音 <code>きょう</code>、漢音 <code>けい</code> 與宋元唐音 <code>きん</code> 三個歷史層次。</p>
        </section>

        <section class="doc-section">
          <h2>音韻框架、轉寫規範與校訂原則</h2>
          <ul>
            <li><strong>中古音韻基準</strong>：以《廣韻》切韻音系與平水韻作為縱向參照軸，並搭配拉丁轉寫協助不熟悉反切符號的讀者快速建立音值概念。</li>
            <li><strong>字形歸併與地區差異</strong>：以 Unicode 碼位為基準，自動歸併簡體、繁體與日語新字體（如輸入「学」「経」「読」皆自動對映至「學」「經」「讀」並合併有效讀音），同時在字頭旁保留地區字形參考。</li>
            <li><strong>調值與多讀標記</strong>：普通話採聲調符號，粵語以 <code>1–6</code>、閩南語以 <code>1–8</code> 標示傳統調類；吳語考量連讀變調特性採無調拼音並統一以 <code>-q</code> 標示入聲喉塞尾。破音字與文白異讀皆盡量並列呈現而非武斷刪去單一讀法。</li>
            <li><strong>勘誤與持續維護</strong>：跨方言與歷代韻書間偶有異說或轉錄錯漏；若發現特定字頭讀音有誤，歡迎附帶單字、音系與可查核辭書例證來信至 <a href="mailto:contact@zerostudio.cc">contact@zerostudio.cc</a> 協助校訂。</li>
          </ul>
        </section>

        <section class="doc-section">
          <h2>常用音韻術語速查</h2>
          <div class="glossary-grid">
            <div class="glossary-card"><h3>全濁清化</h3><p>中古漢語的濁塞音與濁擦音（如並母 <code>b-</code>、定母 <code>d-</code>、匣母 <code>gh-</code>）在多數官話、粵語與閩語中演變為清音；吳語（上海、台州等）與日語吳音則是保留濁音系統的重要活化石。</p></div>
            <div class="glossary-card"><h3>文白異讀</h3><p>同一個漢字在方言中同時存在「讀書音（文讀，常受北方雅言或官方標準語影響）」與「口語音（白讀，承襲較早本地音層）」，如閩南語「學」的 <code>*hak8*</code> 與 <code>|oh8|</code>。</p></div>
            <div class="glossary-card"><h3>尖團音</h3><p>中古精組聲母（尖音，如「精、酒」）與見曉組細音（團音，如「經、九」）的對立。現代北京普通話已合併為 <code>j/q/x</code>，但粵語、閩語及部分吳語仍分得清清楚楚。</p></div>
            <div class="glossary-card"><h3>入聲與塞音韻尾</h3><p>以 <code>-p</code>、<code>-t</code>、<code>-k</code> 或喉塞音 <code>-q/-h</code> 收尾的短促聲調。普通話入聲已派入平上去三聲，而粵語、閩南語、韓語、越南語與吳語各自保留了不同程度的塞尾特徵。</p></div>
            <div class="glossary-card"><h3>清濁與送氣三分</h3><p>吳語最顯著的聲母特色：同一發音部位區分「全清不送氣（p）」「次清送氣（ph）」「全濁（b）」三套對立，直接對應《廣韻》聲母格局。</p></div>
            <div class="glossary-card"><h3>域外漢字音（吳音・漢音・唐音）</h3><p>日語在不同歷史時期借入漢字音形成疊層：南北朝經百濟傳入者稱<strong>吳音</strong>、隋唐長安標準音稱<strong>漢音</strong>、宋元明清禪宗與貿易傳入者稱<strong>唐音</strong>。</p></div>
          </div>
        </section>

        <section class="doc-section">
          <h2>常見問題與相關語言學研究文章</h2>
          ${renderFaq(CR_LOCALES["zh-Hant"].faq)}
          <h3>延伸閱讀：站內語言學與歷史地理長文</h3>
          <ul>
            <li><a href="https://zerostudio.cc/essays/wu-chinese-grammar-atlas/">吳語的底層語法骨骼與演化動力</a>——深入解析長三角吳語的語法特徵、歷史分層與空間演變。</li>
            <li><a href="https://zerostudio.cc/essays/poverty-of-historiography/">史學的貧困：從文本孤島、跨學科證偽到語言地層學</a>——探討如何以語言地層學與跨學科證據重構東亞史。</li>
            <li><a href="https://zerostudio.cc/essays/maps-language-psychology/">拒絕「正確的廢話」：從地圖、方言到人格學的邊界試錯</a>——回顧本站結合地圖、方言音韻與心理模型的研究脈絡。</li>
            <li><a href="https://zerostudio.cc/guides/culture/">文化與語言地圖：畫出地方語言和混合過渡帶</a>——示範如何在 Atlas Studio 視覺化漢語方言邊界。</li>
          </ul>
        </section>
      </div>`;
  }

  if (locale === "en") {
    return `
      <div class="methodology-container">
        <section class="doc-section">
          <h2 id="characterreadings-methodology-title">Languages &amp; Phonological Coverage</h2>
          <p data-provenance>Character variants follow Unicode Unihan 17.0 and OpenCC. Middle Chinese entries use Guangyun categories and Baxter notation. Regional and Sino-Xenic readings come from our compiled dataset. Original dictionary editions follow the compiled dataset used on this site. A blank field means no record here. <a href="https://www.unicode.org/reports/tr38/">Unihan ↗</a> · <a href="https://github.com/BYVoid/OpenCC">OpenCC ↗</a></p>
          <p><strong>CharacterReadings</strong> indexes <strong>20,902 Han characters</strong> (<code>U+4E00–U+9FA5</code>, consolidated into <strong>18,092 canonical headwords</strong> across Traditional, Simplified, and Japanese Shinjitai forms) across <strong>nine historical and modern phonological traditions</strong> so students and linguists can trace sound shifts side by side:</p>
          <ul>
            <li><strong>Middle Chinese (13,522 entries)</strong>: Baxter ASCII reconstruction paired with traditional <em>Guangyun</em> categories (initial, rime group, grade, open/closed type, tone, and Pingshui rime) as the historical anchor.</li>
            <li><strong>Modern Sinitic Varieties</strong>: <strong>Mandarin</strong> (Hanyu Pinyin with tone marks, 20,851), <strong>Cantonese</strong> (LSHK Jyutping tones 1–6, 20,900), <strong>Hokkien / Southern Min</strong> (Tâi-lô with literary/colloquial tagging, 14,445), <strong>Shanghainese Wu</strong> (12,706), and <strong>Taizhou Wu</strong> (10,966).</li>
            <li><strong>Sino-Xenic Traditions</strong>: <strong>Korean</strong> (Hangul + Revised Romanization, 20,890), <strong>Sino-Vietnamese</strong> (Quốc ngữ, 11,145), and <strong>Japanese</strong> (Kana + Hepburn Romaji, 12,325, split into five historical strata: Go-on, Kan-on, Tō-on, Kan’yō-on, and Other).</li>
          </ul>
          <figure class="methodology-map-gallery">
            <div class="map-stage">
              <button type="button" class="map-zoom-btn" onclick="openMapLightbox()" aria-label="View full-resolution Sinosphere languages map">
                <img src="/characterreadings/assets/sinosphere-languages-map.webp" alt="Map of Sinosphere languages across East and Southeast Asia: Mandarin, Jin, Wu, Hui, Gan, Xiang, Hakka, Yue, Min, Japanese, Korean, and Vietnamese." width="2048" height="1626" loading="lazy" decoding="async">
                <span class="map-zoom-pill" aria-hidden="true"><svg class="i"><use href="#i-expand"/></svg>Expand plate</span>
              </button>
            </div>
            <figcaption class="map-sidebar">
              <div class="map-fig-label">FIG. 01 / LINGUISTIC GEOGRAPHY</div>
              <p class="map-caption-text"><strong>Geographic strata of Sinitic and neighboring languages:</strong> Mandarin and Jin span the northern plains and Loess Plateau; Wu anchors the Yangtze Delta; Yue, Hakka, and the coastal Min continuum preserve archaic consonant codas along the southern hills and coast; Japanese, Korean, and Vietnamese preserve distinct borrowing waves across East Asia.</p>
              <p class="map-caption-text">Explore regional language layers interactively in <a href="https://zerostudio.cc/atlas/en/">Atlas Studio</a>.</p>
            </figcaption>
          </figure>
        </section>

        <section class="doc-section">
          <h2>Lookup Techniques &amp; Live Corpus Comparison Examples</h2>
          <p>Paste a single character, a compound, or an entire line of classical verse to compare all nine traditions at once. Switch to <strong>Reverse Lookup</strong> to search by romanized pronunciation, kana, or Hangul, and toggle <em>Include other variants</em> when inspecting regional or historical glyph forms.</p>
          <p>Below are two exact entries taken directly from the CharacterReadings corpus illustrating how to read tone numbers, stop codas, literary vs. colloquial splits, and historical consonant mergers:</p>

          <h3>Example 1: 學 (U+5B78, “to study”) — Voiced Initials, Entering-Tone Codas &amp; Literary/Colloquial Layers</h3>
          <div class="reading-table-wrap">
            <table class="reading-example-table">
              <thead><tr><th>Tradition</th><th>Recorded Reading</th><th>Phonological Takeaway</th></tr></thead>
              <tbody>
                <tr><td><strong>Middle Chinese</strong></td><td><code>ghruk</code> (Xia initial, Jiang-Jue entering tone)</td><td>Voiced velar fricative <code>gh-</code> with a final stop coda <code>-k</code>.</td></tr>
                <tr><td><strong>Mandarin</strong></td><td><code>xué</code></td><td>Voiced initial devoiced and stop coda lost completely, yielding rising tone (Tone 2).</td></tr>
                <tr><td><strong>Cantonese</strong></td><td><code>hok6</code></td><td>Retains the velar stop coda <code>-k</code>; digit <code>6</code> marks the low entering tone (Yang-ru).</td></tr>
                <tr><td><strong>Wu (Shanghai / Taizhou)</strong></td><td>Shanghai <code>yaq, ghoq</code> · Taizhou <code>ghoq</code></td><td>Preserves the voiced initial <code>gh-</code> while reducing <code>-k</code> to a glottal stop <code>-q</code>; Shanghainese distinguishes literary <code>yaq</code> from colloquial <code>ghoq</code>.</td></tr>
                <tr><td><strong>Hokkien</strong></td><td><code>*hak8*</code>, <code>|oh8|</code></td><td>Asterisked <code>*hak8*</code> marks the literary layer retaining <code>-k</code>; barred <code>|oh8|</code> marks the colloquial layer with glottal <code>-h</code> (Tone 8, Yang entering).</td></tr>
                <tr><td><strong>Korean / Vietnamese</strong></td><td>KR <code>학 (hak), 교 (gyo), 할 (hal)</code> · VN <code>học</code></td><td>Both Korean <code>-k</code> and Vietnamese <code>-c</code> preserve the Middle Chinese velar stop coda.</td></tr>
                <tr><td><strong>Japanese</strong></td><td><code>Go-on: がく (gaku)</code> · <code>Kan-on: かく (kaku)</code></td><td>Southern Dynasties Go-on preserves voiced <code>g-</code>, whereas Tang-era Kan-on reflects northern devoicing to <code>k-</code>.</td></tr>
              </tbody>
            </table>
          </div>

          <h3 id="reading-pair" style="scroll-margin-top:100px">Example 2: 精 (U+7CBE) vs. 經 (U+7D93) — Mandarin Merger vs. Regional Sharp/Round Distinction</h3>
          <p>Modern Mandarin merges both characters into the exact homophone <code>jīng</code>, yet cross-referencing reveals two distinct Middle Chinese initial series:</p>
          <div class="reading-table-wrap">
            <table class="reading-example-table">
              <thead><tr><th>Character</th><th>Middle Chinese</th><th>Mandarin</th><th>Cantonese</th><th>Wu (SH / TZ)</th><th>Hokkien</th><th>KR / VN / JP</th></tr></thead>
              <tbody>
                <tr><td><strong>精</strong> (U+7CBE)</td><td><code>cieng</code> (alveolar affricate)</td><td><code>jīng</code></td><td><code>zing1(zeng1)</code></td><td>SH <code>tsin</code> · TZ <code>cin</code></td><td><code>|tsiann1|,*tsing1*,|tsinn1|</code></td><td>KR <code>정 (jeong)</code> · VN <code>tinh</code> · JP <code>Go: shou / Kan: sei</code></td></tr>
                <tr><td><strong>經</strong> (U+7D93)</td><td><code>keng</code> (velar stop)</td><td><code>jīng</code></td><td><code>ging1</code></td><td>SH <code>cin</code> · TZ <code>kin, cin</code></td><td><code>|kenn1/kinn1|,*king1*</code></td><td>KR <code>경 (gyeong)</code> · VN <code>kinh</code> · JP <code>Go: kyou / Kan: kei / To: kin</code></td></tr>
              </tbody>
            </table>
          </div>
          <p>Alveolar <code>c-</code> (精) and velar <code>k-</code> (經) stay unmistakably distinct in Cantonese (<code>z-</code> vs. <code>g-</code>), Hokkien (<code>ts-</code> vs. <code>k-</code>), Shanghainese (<code>tsin</code> vs. <code>cin</code>), colloquial Taizhou Wu (<code>kin</code>), Korean, Vietnamese, and Japanese—where 經 also displays three borrowing strata (Go-on <code>kyou</code>, Kan-on <code>kei</code>, and Song/Yuan Tō-on <code>kin</code>).</p>
        </section>

        <section class="doc-section">
          <h2>Phonological Framework, Notation &amp; Curation Principles</h2>
          <ul>
            <li><strong>Historical Reference Axis</strong>: Every entry aligns modern varieties against Middle Chinese <em>Guangyun</em> categories and Pingshui rime groups so sound correspondences remain transparent without requiring specialist training in traditional <em>fanqie</em> spelling.</li>
            <li><strong>Unified Romanization &amp; Tone Notation</strong>: Mandarin uses tone diacritics; Cantonese (1–6) and Hokkien (1–8) use standard tone numbers; Wu entries use toneless Wugniu-style romanization with <code>-q</code> marking entering-tone glottal stops to stay readable under sandhi.</li>
            <li><strong>Variant Consolidation</strong>: Searches normalize Traditional, Simplified, and Japanese Shinjitai glyphs onto canonical Unicode headwords (folding 20,902 raw records into 18,092 headwords) while preserving regional glyph notes and multiple valid readings.</li>
            <li><strong>Ongoing Errata &amp; Review</strong>: Dialect transcription and historical strata naturally contain edge cases. If you spot a discrepancy, email <a href="mailto:contact@zerostudio.cc">contact@zerostudio.cc</a> with the character, variety, and dictionary reference.</li>
          </ul>
        </section>

        <section class="doc-section">
          <h2>Essential Phonology Glossary</h2>
          <div class="glossary-grid">
            <div class="glossary-card"><h3>Voiced Obstruent Devoicing</h3><p>Middle Chinese voiced stops and fricatives (<code>b-</code>, <code>d-</code>, <code>g-</code>, <code>gh-</code>) lost voicing in Mandarin, Cantonese, and Hokkien, whereas Wu (Shanghainese, Taizhou) and Japanese Go-on preserve the historical voicing distinction.</p></div>
            <div class="glossary-card"><h3>Literary vs. Colloquial Readings (Wen–Bai)</h3><p>Coexisting reading layers for the same character within one dialect: literary forms imported through formal education alongside older colloquial forms preserved in everyday speech (such as Hokkien <code>*hak8*</code> vs. <code>|oh8|</code>).</p></div>
            <div class="glossary-card"><h3>Sharp–Round Distinction (Jian–Tuan)</h3><p>The contrast between historical alveolar initials (<code>ts-/s-</code> before high front vowels) and velar initials (<code>k-/h-</code>). Merged to <code>j/q/x</code> in Beijing Mandarin, yet preserved in Cantonese, Hokkien, and conservative Wu.</p></div>
            <div class="glossary-card"><h3>Entering Tone &amp; Stop Codas</h3><p>Short checked syllables ending in <code>-p</code>, <code>-t</code>, <code>-k</code>, or a glottal stop <code>-q/-h</code>. Lost in Standard Mandarin, fully retained in Cantonese and Sino-Vietnamese, and mapped to <code>-l</code> for <code>-t</code> in Korean.</p></div>
            <div class="glossary-card"><h3>Three-Way Voicing Contrast</h3><p>A hallmark of Wu phonology preserving unaspirated voiceless (<code>p</code>), aspirated voiceless (<code>ph</code>), and voiced (<code>b</code>) obstruent series in parallel with Middle Chinese.</p></div>
            <div class="glossary-card"><h3>Sino-Xenic Strata (Go-on / Kan-on / Tō-on)</h3><p>Successive waves of Chinese loan pronunciations in Japanese: Southern Dynasties Go-on, Tang-capital Kan-on, and later Song–Ming Tō-on, often coexisting on the same Kanji.</p></div>
          </div>
        </section>

        <section class="doc-section">
          <h2>Frequently Asked Questions &amp; Related Essays</h2>
          ${renderFaq(CR_LOCALES.en.faq)}
          <h3>Related Linguistics &amp; Historical Geography Essays</h3>
          <ul>
            <li><a href="https://zerostudio.cc/en/essays/wu-chinese-grammar-atlas/">The Underlying Structure and Evolution of Wu Grammar</a> — syntactic stratigraphy across the Yangtze Delta.</li>
            <li><a href="https://zerostudio.cc/en/essays/poverty-of-historiography/">The Poverty of Historiography</a> — using linguistic stratigraphy and cross-disciplinary evidence to reassess East Asian history.</li>
            <li><a href="https://zerostudio.cc/en/essays/maps-language-psychology/">Rejecting “Correct but Empty Answers”</a> — connecting cartography, dialect phonology, and personality models.</li>
            <li><a href="https://zerostudio.cc/en/guides/culture/">Culture and language maps: local languages and transition zones</a> — mapping dialect continuums in Atlas Studio.</li>
          </ul>
        </section>
      </div>`;
  }

  return `
      <div class="methodology-container">
        <section class="doc-section">
          <h2 id="characterreadings-methodology-title">収録言語と音韻体系のカバー範囲</h2>
          <p data-provenance>字形の統合には Unicode Unihan 17.0 と OpenCC を参照しています。中古音は『広韻』の音韻分類と Baxter 式表記です。方言と域外音は当サイトの統合データで、原典や版は当サイトの統合データに基づきます。空欄は未収録を示します。 <a href="https://www.unicode.org/reports/tr38/">Unihan ↗</a> · <a href="https://github.com/BYVoid/OpenCC">OpenCC ↗</a></p>
          <p><strong>漢字音典（CharacterReadings）</strong>は、<strong>20,902 字の漢字</strong>（<code>U+4E00–U+9FA5</code>、繁体・簡体・日本新字体を統合した <strong>18,092 見出し字</strong>）について、<strong>9 つの歴史・現代音系</strong>を 1 枚のカードで横断比較できるオンライン漢字音辞典です。</p>
          <ul>
            <li><strong>中古漢語（13,522 字）</strong>：Baxter 式ラテン再構音と『広韻』の音韻地位（声母・摂・韻目・等・開合・声調および平水韻）を併記し、歴史的変化の基準軸とします。</li>
            <li><strong>現代中国語および南方方言</strong>：<strong>普通話</strong>（ピンイン声調符号付き、20,851 字）、<strong>広東語</strong>（LSHK 粤拼 1〜6 声、20,900 字）、<strong>閩南語</strong>（台羅ピンイン・文白異読付き、14,445 字）、<strong>呉語・上海語</strong>（12,706 字）、<strong>呉語・台州／温嶺語</strong>（10,966 字）を収録しています。</li>
            <li><strong>域外漢字音</strong>：<strong>韓国語漢字音</strong>（ハングル＋ローマ字、20,890 字）、<strong>ベトナム語漢越音</strong>（クオック・グー、11,145 字）、および<strong>日本語漢字音</strong>（仮名＋ヘボン式ローマ字、12,325 字。呉音・漢音・唐音・慣用音・その他の 5 層に分類）を対照できます。</li>
          </ul>
          <figure class="methodology-map-gallery">
            <div class="map-stage">
              <button type="button" class="map-zoom-btn" onclick="openMapLightbox()" aria-label="漢字文化圏言語分布図を拡大表示">
                <img src="/characterreadings/assets/sinosphere-languages-map.webp" alt="東アジア・東南アジア漢字文化圏の言語分布図（官話・晋語・呉語・徽語・贛語・湘語・客家語・粤語・閩語および日本語・韓国語・ベトナム語）。" width="2048" height="1626" loading="lazy" decoding="async">
                <span class="map-zoom-pill" aria-hidden="true"><svg class="i"><use href="#i-expand"/></svg>高解像度で拡大</span>
              </button>
            </div>
            <figcaption class="map-sidebar">
              <div class="map-fig-label">FIG. 01 / 漢字文化圏の言語地理</div>
              <p class="map-caption-text"><strong>中国方言と域外漢字音の地理的積層：</strong>北方の官話・晋語、長江デルタから浙江に広がる呉語、南部の粤語・客家語・閩語群、そして海を隔てた日本語（呉音・漢音）・韓国語・ベトナム語漢越音が、時代ごとの音韻変化を立体的に映し出しています。</p>
              <p class="map-caption-text">地域ごとの言語分布を地図上で塗り分けて観察するには <a href="https://zerostudio.cc/atlas/ja/">Atlas Studio 世界地図作成</a> もご覧ください。</p>
            </figcaption>
          </figure>
        </section>

        <section class="doc-section">
          <h2>検索のコツと代表字の読み対照サンプル</h2>
          <p>検索欄には単漢字だけでなく熟語や漢詩の一文をそのまま入力でき、全音系を並列表示できます。<strong>「読みから逆引き」</strong>に切り替えると、ピンイン・粤拼・台羅・呉語ピンイン・仮名・ハングルなどから該当漢字を検索可能です。「他の異体字を展開」をオンにすると、関連する異体字も同時に確認できます。</p>
          <p>以下は当辞典の収録データから直接抽出した 2 組の代表例です。声調番号・入声韻尾・文白異読・清濁対立の読み解き方を具体的に示します。</p>

          <h3>例 1：「學」（U+5B78）——全濁声母・入声韻尾・文白異読と呉音／漢音</h3>
          <div class="reading-table-wrap">
            <table class="reading-example-table">
              <thead><tr><th>音系</th><th>実際の収録データ</th><th>音韻変化の読み解きポイント</th></tr></thead>
              <tbody>
                <tr><td><strong>中古漢語</strong></td><td><code>ghruk</code>（匣江覚二開 入声3覚）</td><td>全濁喉摩擦音 <code>gh-</code>（匣母）と閉鎖音韻尾 <code>-k</code> をもつ入声字。</td></tr>
                <tr><td><strong>普通話</strong></td><td><code>xué</code></td><td>全濁が清音化し入声韻尾も完全に脱落して陽平（第2声）へ合流。</td></tr>
                <tr><td><strong>広東語</strong></td><td><code>hok6</code></td><td>軟口蓋閉鎖尾 <code>-k</code> を保持。数字 <code>6</code> は陽入（低い短調）を示します。</td></tr>
                <tr><td><strong>呉語（上海／台州）</strong></td><td>上海 <code>yaq, ghoq</code>｜台州 <code>ghoq</code></td><td>中古の濁音 <code>gh-</code> を保ちつつ <code>-k</code> が声門閉鎖音 <code>-q</code> に変化。上海語は文読 <code>yaq</code> と白読 <code>ghoq</code> を使い分けます。</td></tr>
                <tr><td><strong>閩南語</strong></td><td><code>*hak8*</code>, <code>|oh8|</code></td><td>アスタリスク <code>*hak8*</code> は <code>-k</code> を残す文読、縦線 <code>|oh8|</code> は声門閉鎖 <code>-h</code> に変化した口語白読、<code>8</code> は陽入調。</td></tr>
                <tr><td><strong>韓国語／ベトナム語</strong></td><td>韓 <code>학 (hak), 교 (gyo), 할 (hal)</code>｜越 <code>học</code></td><td>韓国語 <code>-k</code>・ベトナム語 <code>-c</code> ともに中古の <code>-k</code> 韻尾を忠実に保存。</td></tr>
                <tr><td><strong>日本語</strong></td><td><code>吳:がく (gaku)</code>｜<code>漢:かく (kaku)</code></td><td>南朝系の呉音は濁音 <code>g-</code> を保ち、唐代長安音の漢音は無声化した <code>k-</code> を反映します。</td></tr>
              </tbody>
            </table>
          </div>

          <h3 id="reading-pair" style="scroll-margin-top:100px">例 2：「精」（U+7CBE）と「經」（U+7D93）——普通話の尖団合流 vs. 方言・域外音の区別</h3>
          <p>現代普通話では「精」も「經」も同じ <code>jīng</code> に合流していますが、多音系で対照すると本来の声母系統の違いが明瞭に浮かび上がります。</p>
          <div class="reading-table-wrap">
            <table class="reading-example-table">
              <thead><tr><th>漢字（Unicode）</th><th>中古漢語</th><th>普通話</th><th>広東語</th><th>呉語（上海／台州）</th><th>閩南語</th><th>韓／越／日</th></tr></thead>
              <tbody>
                <tr><td><strong>精</strong>（U+7CBE）</td><td><code>cieng</code>（精梗清三開 下平8庚）</td><td><code>jīng</code></td><td><code>zing1(zeng1)</code></td><td>上海 <code>tsin</code>｜台州 <code>cin</code></td><td><code>|tsiann1|,*tsing1*,|tsinn1|</code></td><td>韓 <code>정 (jeong)</code>｜越 <code>tinh</code>｜日 <code>吳:しょう / 漢:せい</code></td></tr>
                <tr><td><strong>經</strong>（U+7D93）</td><td><code>keng</code>（見梗青四開 下平9青）</td><td><code>jīng</code></td><td><code>ging1</code></td><td>上海 <code>cin</code>｜台州 <code>kin, cin</code></td><td><code>|kenn1/kinn1|,*king1*</code></td><td>韓 <code>경 (gyeong)</code>｜越 <code>kinh</code>｜日 <code>吳:きょう / 漢:けい / 唐:きん</code></td></tr>
              </tbody>
            </table>
          </div>
          <p>歯音精母（<code>c-</code>）の「精」と牙音見母（<code>k-</code>）の「經」は、広東語（<code>z-</code> 対 <code>g-</code>）・閩南語（<code>ts-</code> 対 <code>k-</code>）・上海語（<code>tsin</code> 対 <code>cin</code>）・台州語白読（<code>kin</code>）および韓越日の各音で明確に分かれています。さらに日本語「經」では呉音 <code>きょう</code>・漢音 <code>けい</code>・唐音 <code>きん</code> の三層を同時に確認できます。</p>
        </section>

        <section class="doc-section">
          <h2>音韻枠組み・表記基準と校訂方針</h2>
          <ul>
            <li><strong>歴史音韻の基準軸</strong>：『広韻』の音韻地位と平水韻を縦軸とし、専門的な反切に不慣れな利用者でもラテン転写から音韻対応を追える設計にしています。</li>
            <li><strong>字体の自動統合</strong>：Unicode 符号位置に基づき、簡体字・繁体字・日本語新字体を規範見出し字へ統合しています（「学」「経」「読」と入力しても「學」「經」「讀」の全音系と統合読みが表示されます）。</li>
            <li><strong>声調・複数読みの表記規則</strong>：普通話は声調記号、広東語は <code>1〜6</code>、閩南語は <code>1〜8</code> の声調番号を採用し、連読変調が複雑な呉語は無声調ピンインと入声 <code>-q</code> で統一表記しています。破音や文白異読も省略せず併記します。</li>
            <li><strong>誤植訂正と更新</strong>：方言音や歴史層には異説が伴う場合があります。表記の誤りにお気づきの際は、該当漢字・音系・確認可能な辞典例を添えて <a href="mailto:contact@zerostudio.cc">contact@zerostudio.cc</a> までご連絡ください。</li>
          </ul>
        </section>

        <section class="doc-section">
          <h2>よく使われる音韻学用語の早見解説</h2>
          <div class="glossary-grid">
            <div class="glossary-card"><h3>全濁清化（ぜんだくせいか）</h3><p>中古漢語の有声阻害音（並母 <code>b-</code>、定母 <code>d-</code>、匣母 <code>gh-</code> 等）が普通話・広東語・閩語などで無声化した変化。呉語や日本語の呉音は有声性を色濃く留めています。</p></div>
            <div class="glossary-card"><h3>文白異読（ぶんぱくいどく）</h3><p>同一漢字に「読書音（文読：公的標準音の影響を受けた層）」と「口語音（白読：古い土着口語層）」が並存する現象。閩南語「學」の <code>*hak8*</code> と <code>|oh8|</code> が好例です。</p></div>
            <div class="glossary-card"><h3>尖団音（せんだんおん）</h3><p>歯音精組（尖音）と牙喉音見暁組（団音）の区別。北京普通話ではともに <code>j/q/x</code> へ合流しましたが、広東語・閩南語や保守的な呉語では明確に区別されます。</p></div>
            <div class="glossary-card"><h3>入声（にっしょう）と閉鎖音韻尾</h3><p><code>-p</code>・<code>-t</code>・<code>-k</code> または声門閉鎖音で終わる短促な声調。普通話では消失しましたが、広東語・閩南語・韓国語・ベトナム語・呉語に多様な形で残っています。</p></div>
            <div class="glossary-card"><h3>清・次清・全濁の三分対立</h3><p>同一調音点に無気無声（<code>p</code>）・有気無声（<code>ph</code>）・有声（<code>b</code>）の 3 系列を区別する呉語特有の声母構造で、中古漢語の枠組みをよく伝えます。</p></div>
            <div class="glossary-card"><h3>域外漢字音（呉音・漢音・唐音）</h3><p>日本へ複数波で伝来した漢字音の層。南北朝期の<strong>呉音</strong>、唐代長安標準音の<strong>漢音</strong>、宋元以降の<strong>唐音</strong>が 1 字の中に重なって残っています。</p></div>
          </div>
        </section>

        <section class="doc-section">
          <h2>よくある質問と関連する言語学論考</h2>
          ${renderFaq(CR_LOCALES.ja.faq)}
          <h3>関連する言語学・歴史地理の論考</h3>
          <ul>
            <li><a href="https://zerostudio.cc/ja/essays/wu-chinese-grammar-atlas/">呉語の基底文法と変化の力学</a>——長江デルタにおける呉語の文法層と歴史的変化を詳論。</li>
            <li><a href="https://zerostudio.cc/ja/essays/poverty-of-historiography/">歴史学の貧困</a>——言語地層学と学際的検証から東アジア史を読み直す長編論考。</li>
            <li><a href="https://zerostudio.cc/ja/essays/maps-language-psychology/">「正しいだけの空論」を拒む：地図・方言から人格学への試行錯誤</a>——地図・方言・心理学を横断する制作の背景。</li>
            <li><a href="https://zerostudio.cc/ja/guides/culture/">文化と言語の地図：地域の言語と移行地帯</a>——Atlas Studio で方言分布帯を描く実践ガイド。</li>
          </ul>
        </section>
      </div>`;
}

const esc = (v) =>
  String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function buildSchema(locale, cfg, url) {
  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebApplication",
          "@id": `${ORIGIN}/characterreadings/#application`,
          name: locale === "en" ? "CharacterReadings" : "漢字音典 CharacterReadings",
          alternateName: "CharacterReadings",
          url,
          description: cfg.description,
          inLanguage: locale,
          applicationCategory: "EducationalApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: {
            "@type": "Organization",
            "@id": `${ORIGIN}/#organization`,
            name: "Zero Studio",
            url: `${ORIGIN}/`,
          },
        },
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          inLanguage: locale,
          mainEntity: cfg.faq.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        },
      ],
    },
    null,
    2,
  ).replace(/</g, "\\u003c");
}

export async function buildCharacterReadings(projectRoot, outputDirectory) {
  const source = await readFile(resolve(projectRoot, "characterreadings/index.html"), "utf8");
  const alternates =
    Object.entries(CR_LOCALES)
      .map(([lang, cfg]) => `<link rel="alternate" hreflang="${lang}" href="${ORIGIN}${cfg.path}">`)
      .join("\n    ") +
    `\n    <link rel="alternate" hreflang="x-default" href="${ORIGIN}${CR_LOCALES["zh-Hant"].path}">`;

  const articleRegex = /<article class="tool-documentation" id="characterreadings-methodology"[\s\S]*?<\/article>/;
  if (!articleRegex.test(source)) {
    throw new Error("Missing #characterreadings-methodology container in characterreadings/index.html");
  }

  for (const [locale, cfg] of Object.entries(CR_LOCALES)) {
    const url = `${ORIGIN}${cfg.path}`;
    const studioUrl = `${ORIGIN}${cfg.studioPrefix}`;
    const ogLocale = { "zh-Hant": "zh_TW", en: "en_US", ja: "ja_JP" }[locale];
    let html = source
      .replace(/<html lang="[^"]+">/, `<html lang="${locale}" data-page-locale="${locale}">`)
      .replace(
        /(href|src)="(favicon\.svg|favicon-32x32\.png|favicon-16x16\.png|apple-touch-icon\.png|dict_data\.js|character_forms\.js|character_index\.js|siauzy_data\.js)"/g,
        '$1="/characterreadings/$2"',
      )
      .replace(/url\((['"]?)(siauzy_subset\.(?:woff2|ttf))\1\)/g, "url('/characterreadings/$2')")
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(cfg.title)}</title>`)
      .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(cfg.description)}">`)
      .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
      .replace(/\s*<link rel="alternate" hreflang="[^"]+" href="[^"]+">/g, "")
      .replace(
        `<link rel="canonical" href="${url}">`,
        `<link rel="canonical" href="${url}">\n    ${alternates}\n    <meta property="og:type" content="website">\n    <meta property="og:locale" content="${ogLocale}">\n    <meta property="og:title" content="${esc(cfg.title)}">\n    <meta property="og:description" content="${esc(cfg.description)}">\n    <meta property="og:url" content="${url}">\n    <meta property="og:image" content="https://zerostudio.cc/studio/icon-512.png">\n    <meta property="og:image:width" content="512">\n    <meta property="og:image:height" content="512">\n    <meta name="twitter:card" content="summary">\n    <meta name="twitter:title" content="${esc(cfg.title)}">\n    <meta name="twitter:description" content="${esc(cfg.description)}">\n    <meta name="twitter:image" content="https://zerostudio.cc/studio/icon-512.png">`,
      )
      .replace(
        /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
        `<script type="application/ld+json">\n${buildSchema(locale, cfg, url)}\n    </script>`,
      )
      .replace(
        /<a id="portal-back-link" href="[^"]*"/,
        `<a id="portal-back-link" href="${studioUrl}"`,
      )
      .replace(
        /<a href="\/characterreadings\/" class="brand">/,
        `<a href="${cfg.path}" class="brand">`,
      )
      .replace(/<h1 id="brand-title">[\s\S]*?<\/h1>/, `<h1 id="brand-title">${cfg.brandHtml}</h1>`)
      .replace(/<p id="brand-sub">[\s\S]*?<\/p>/, `<p id="brand-sub">${esc(cfg.brandSub)}</p>`)
      .replace(/placeholder="[^"]*"/, `placeholder="${esc(cfg.searchPlaceholder)}"`)
      .replace(/<button class="search-btn" id="search-btn" onclick="triggerSearch\(\)">[^<]*<\/button>/, `<button class="search-btn" id="search-btn" onclick="triggerSearch()">${esc(cfg.searchBtn)}</button>`)
      .replace(/<button class="active" id="mode-char" onclick="setSearchMode\('char'\)">[^<]*<\/button>/, `<button class="active" id="mode-char" onclick="setSearchMode('char')">${esc(cfg.modeChar)}</button>`)
      .replace(/<button id="mode-pron" onclick="setSearchMode\('pron'\)">[^<]*<\/button>/, `<button id="mode-pron" onclick="setSearchMode('pron')">${esc(cfg.modePron)}</button>`)
      .replace(/<span id="pron-select-label">[^<]*<\/span>/, `<span id="pron-select-label">${esc(cfg.pronSelectLabel)}</span>`)
      .replace(/<span id="expand-variants-label">[^<]*<\/span>/, `<span id="expand-variants-label">${esc(cfg.expandVariants)}</span>`)
      .replace(/<span id="examples-label">[^<]*<\/span>/, `<span id="examples-label">${esc(cfg.examplesLabel)}</span>`)
      .replace(/<span class="label" id="fav-btn-label">[^<]*<\/span>/, `<span class="label" id="fav-btn-label">${esc(cfg.favLabel)}</span>`)
      .replace(/aria-label="清除"/, `aria-label="${esc(cfg.clearBtn)}"`)
      .replace(/<span class="chip-meta" id="chip-nong-tag">[^<]*<\/span>/, `<span class="chip-meta" id="chip-nong-tag">${esc(cfg.chipNong)}</span>`)
      .replace(/<span class="chip-meta" id="chip-sentence-tag">[^<]*<\/span>/, `<span class="chip-meta" id="chip-sentence-tag">${esc(cfg.chipSentence)}</span>`)
      .replace(/<span id="chip-sh-text">[\s\S]*?<\/span><\/button>/, `<span id="chip-sh-text">${cfg.chipShHtml}</span></button>`)
      .replace(/<span id="results-count-text">[^<]*<\/span>/, `<span id="results-count-text">${esc(cfg.loadingData)}</span>`)
      .replace(/<button id="load-more-btn" class="more" style="display:none" onclick="loadMore\(\)">[^<]*<\/button>/, `<button id="load-more-btn" class="more" style="display:none" onclick="loadMore()">${esc(cfg.loadMore)}</button>`)
      .replace(
        /<select id="pron-lang-select" class="select" onchange="triggerSearch\(\)">[\s\S]*?<\/select>/,
        `<select id="pron-lang-select" class="select" onchange="triggerSearch()">${cfg.pronOptions
          .map(([val, label], i) => `<option value="${val}"${i === 0 ? " selected" : ""}>${esc(label)}</option>`)
          .join("")}</select>`,
      )
      .replace(
        /<a id="doc-anchor-link" href="#characterreadings-methodology">[^<]*<\/a>/,
        `<a id="doc-anchor-link" href="#characterreadings-methodology">${esc(cfg.anchorLabel)}</a>`,
      )
      .replace(
        articleRegex,
        `<article class="tool-documentation" id="characterreadings-methodology" lang="${locale}" aria-labelledby="characterreadings-methodology-title">${buildArticleBody(locale)}\n        </article>`,
      )
      .replace(/<span id="footer-brand-title">[^<]*<\/span>/, `<span id="footer-brand-title">${esc(cfg.footerBrand)}</span>`)
      .replace(/<span id="footer-brand-desc" class="footer-desc">[^<]*<\/span>/, `<span id="footer-brand-desc" class="footer-desc">${esc(cfg.footerDesc)}</span>`)
      .replace(/<nav id="footer-nav" class="footer-links" aria-label="[^"]*">/, `<nav id="footer-nav" class="footer-links" aria-label="${esc(cfg.footerNavLabel)}">`)
      .replace(/<a id="footer-link-studio" href="[^"]*">[^<]*<\/a>/, `<a id="footer-link-studio" href="${studioUrl}">${esc(cfg.footerLinks.studio)}</a>`)
      .replace(/<a id="footer-link-atlas" href="[^"]*">[^<]*<\/a>/, `<a id="footer-link-atlas" href="${cfg.atlasUrl}">${esc(cfg.footerLinks.atlas)}</a>`)
      .replace(/<a id="footer-link-personality" href="[^"]*">[^<]*<\/a>/, `<a id="footer-link-personality" href="${cfg.personalityUrl}">${esc(cfg.footerLinks.personality)}</a>`)
      .replace(/<a id="footer-link-about" href="[^"]*">[^<]*<\/a>/, `<a id="footer-link-about" href="${studioUrl}about/">${esc(cfg.footerLinks.about)}</a>`)
      .replace(/<a id="footer-link-privacy" href="[^"]*">[^<]*<\/a>/, `<a id="footer-link-privacy" href="${studioUrl}privacy/">${esc(cfg.footerLinks.privacy)}</a>`)
      .replace(/<a id="footer-link-terms" href="[^"]*">[^<]*<\/a>/, `<a id="footer-link-terms" href="${studioUrl}terms/">${esc(cfg.footerLinks.terms)}</a>`)
      .replace(/<a id="footer-link-contact" href="[^"]*">[^<]*<\/a>/, `<a id="footer-link-contact" href="${studioUrl}contact/">${esc(cfg.footerLinks.contact)}</a>`);

    const outDir = resolve(outputDirectory, "." + cfg.path);
    await mkdir(outDir, { recursive: true });
    await writeFile(resolve(outDir, "index.html"), html, "utf8");
  }

  const sitemapAlternates =
    Object.entries(CR_LOCALES)
      .map(([lang, cfg]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${ORIGIN}${cfg.path}" />`)
      .join("\n") +
    `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${CR_LOCALES["zh-Hant"].path}" />`;

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${Object.entries(CR_LOCALES)
  .map(
    ([, cfg]) => `  <url>
    <loc>${ORIGIN}${cfg.path}</loc>
    <lastmod>2026-12-20</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
${sitemapAlternates}
    <image:image>
      <image:loc>${ORIGIN}/characterreadings/assets/sinosphere-languages-map.webp</image:loc>
      <image:caption>Map of Sinosphere languages across East and Southeast Asia</image:caption>
    </image:image>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
  await writeFile(resolve(projectRoot, "characterreadings/sitemap.xml"), sitemapXml, "utf8");
  await writeFile(resolve(outputDirectory, "characterreadings/sitemap.xml"), sitemapXml, "utf8");
}
