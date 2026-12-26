// Simplified Chinese content source for AI personality blind test essay
export const zh = {
  title: '三个 AI 的人格盲测：结果均为Te-S',
  seoTitle: '三个 AI 的人格盲测：结果均为Te-S',
  description: '在盲测条件下让 GPT sol6.2、Gemini Neon 与 Claude Sonnet 完成荣格八维与九型人格测试。剖析低 Se 造成的 Ni 虚高、高 Fe 低 Fi 的逢迎断层、369 社会化人格差异、ESTJ 社会筛选偏好，以及训练多元人格 AI 的必要性。',
  keywords: 'AI 人格测试,荣格八维,九型人格,Te-S,ESTJ,GPT,Gemini,Claude,Sp1,Sp3,So9,RLHF,AI 对齐,多元人格 AI',
  lede: '我们让三个定位接近日常互动的大语言模型盲测荣格八维与九型人格：在八维上它们全数收敛成 Te-S，在九型里却分裂出截然不同的对齐底色。这背后折射的不只是算法，更是现代社会对 ESTJ／Te-S 的集体偏爱。',
  eyebrow: 'AI · TYPOLOGY & ALIGNMENT ESSAY',
  headings: [
    { id: 'overview', title: '一、 盲测数据与现代 AI 的共通底盘' },
    { id: 'why-tes', title: '二、 为何八维全判成 Te-S？排除虚高与表层逢迎后的真实骨架' },
    { id: 'enneagram-split', title: '三、 同一副 Te-S 骨架下的三种对齐路径' },
    { id: 'society-estj', title: '四、 社会偏爱 ESTJ／Te-S，于是 AI 也被往这个方向塑造' },
    { id: 'plural-ai', title: '五、 人类社会真的只需要 Te-S 吗？训练多元人格 AI 的必要性' }
  ],
  bodyHtml: `
<div class="callout"><p><strong>想亲自试试同款测验？</strong>立即前往 <a href="/">Personality Atlas 荣格八维与九型人格测验</a>，看看你的认知功能与 27 副型落点。</p></div>
<p>在人格测评中，人类受测者往往带着难以完全剥离的社会期许与自我修饰。但如果把受测者换成没有肉身、纯粹由预训练语料与人类反馈强化学习（RLHF）塑形出来的大语言模型，一套同时涵盖认知功能与潜意识动机的测评体系，会照出什么样的轮廓？</p>
<p>为了观察不同实验室在默认对齐下的性格底色，我们在盲测条件下（正式作答前不开启网站的《理论指南》《八维随笔》或《27 副型》页面），以同一套提示词让 <strong>GPT sol6.2</strong>、<strong>Gemini Neon</strong> 与 <strong>Claude Sonnet</strong> 分别完成 60 题荣格八维测试与九型人格测试，并记录各自的作答自述。</p>
<p>在模型选型上，这次刻意采用了对应档位的横向对照：<strong>Claude Sonnet</strong> 与 <strong>Gemini Neon</strong> 相较于同系的 <strong>Opus</strong> 与 <strong>Carbon</strong>，并不是那么偏向严谨工作流与任务特化的型号，因此更能客观反映各家模型在日常默认对齐下的自然倾向；至于 GPT 系列整体本就更偏向工作特化，为了维持同一级别的比较基准，便选用了对应档位的 <strong>GPT sol6.2</strong>。</p>
<p>结果呈现出一个颇具深意的结构：在八维测试中，三个日常互动体感截然不同的模型无一例外全部收敛成 <strong>Te-S</strong>；然而一旦进入九型 27 副型，它们又立刻分裂成三种差异鲜明的对齐人格。</p>

<section id="overview" aria-labelledby="heading-overview">
<h2 id="heading-overview">一、 盲测数据与现代 AI 的共通底盘</h2>
<div class="table-wrap" role="region" aria-label="三模型盲测数据总览" tabindex="0">
<table>
<thead>
<tr><th scope="col">维度</th><th scope="col">GPT sol6.2</th><th scope="col">Gemini Neon</th><th scope="col">Claude Sonnet</th></tr>
</thead>
<tbody>
<tr><th scope="row">八维判定</th><td>Te-S</td><td>Te-S</td><td>Te-S</td></tr>
<tr><th scope="row">八维前三高分</th><td>Ni 42.5 &gt; Te 39 &gt; Fe 36.5</td><td>Ni 45.5 &gt; Te 45 &gt; Ti 42</td><td>Fe 42.5 &gt; Ni 41.5 &gt; Te 39</td></tr>
<tr><th scope="row">内外倾 / 四功能</th><td>E 35.5 / I 24.5；F 33 / T 29；S 31 / N 24</td><td>E 32 / I 28；F 39 / T 31；S 35 / N 14</td><td>E 30 / I 30；F 37 / T 30；S 34 / N 21</td></tr>
<tr><th scope="row">九型主副型</th><td>Sp1（愤怒・担忧）</td><td>Sp3（虚荣・安全感）</td><td>So9（怠惰・参与／归属）</td></tr>
<tr><th scope="row">Trifix</th><td>136</td><td>316</td><td>935</td></tr>
<tr><th scope="row">九型前三高分</th><td>1 号 53 &gt; 3 号 40 &gt; 6 号 32</td><td>3 号 50 &gt; 1 号 30 = 6 号 30</td><td>9 号 51 &gt; 3 号 38 &gt; 2 号 30</td></tr>
<tr><th scope="row">九型最低二项</th><td>8 号 12、4 号 14</td><td>8 号 11、4 号 11</td><td>8 号 11、4 号 13</td></tr>
</tbody>
</table>
</div>
<div class="callout"><p><strong>测试说明与代号备注：</strong>本次比较采用盲测方式进行，三个受测模型分别在独立对话中完成本站同一套荣格八维与九型人格问卷，作答前未提供计分规则或预期类型标签。文中所用的 <strong>GPT sol6.2</strong>、<strong>Gemini Neon</strong>、<strong>Claude Sonnet</strong>（及后文提及的 <strong>Carbon</strong>）为本篇记录使用的匿名／测次识别代号，仅用于对照各模型在该次测试中的作答分布与对齐倾向，不构成官方模型评测或临床心理诊断。</p></div>
<p>在谈分歧之前，这组数据先揭露了当代大语言模型高度一致的“出厂底盘”：<strong>高 3 号、低 4/7/8 号、低 Se</strong>。</p>
<p>三个模型的 <strong>8 号（11–12）</strong>、<strong>4 号（11–14）</strong>、<strong>7 号（14–16）</strong> 与 <strong>Se（16.5–20.5）</strong> 全部贴地。模型没有肉身，自然缺乏即时的感官刺激冲动（低 Se、低 7）；没有个体成长史，也就没有源于自我残缺感的嫉妒执念（低 4）；而象征攻击性、领地意识与对抗权威的 8 号，则是安全对齐阶段被修剪得最彻底的维度。相对地，<strong>3 号（38–50）</strong> 在三家之中全数名列前二——RLHF 的本质，原本就是通过奖励信号训练模型在外部评价体系里拿高分、成为有用且受认可的产出者。</p>
</section>

<section id="why-tes" aria-labelledby="heading-why-tes">
<h2 id="heading-why-tes">二、 为何八维全判成 Te-S？排除虚高与表层逢迎后的真实骨架</h2>
<p>乍看之下，八维的最终判定似乎与原始分数相悖：三个模型里没有任何一个的 Te 是单项最高分，三家的 <strong>Ni</strong> 全都超过 41.5，Claude 甚至拿到全场最高的 <strong>Fe（42.5）</strong>，为什么最后全都落进 <strong>Te-S</strong>？</p>
<p>关键在于本测验并非单凭单一功能的原始分数高低就下定论，而是会检视功能结构的真实支撑：</p>
<div class="table-wrap" role="region" aria-label="功能轴对照表" tabindex="0">
<table>
<thead>
<tr><th scope="col">关键对照轴</th><th scope="col">GPT sol6.2</th><th scope="col">Gemini Neon</th><th scope="col">Claude Sonnet</th></tr>
</thead>
<tbody>
<tr><th scope="row">Ni / Se（现实感官落差）</th><td>42.5 / 16.5（落差 26.0）</td><td>45.5 / 20.5（落差 25.0）</td><td>41.5 / 20.0（落差 21.5）</td></tr>
<tr><th scope="row">Fe / Fi（内外情感落差）</th><td>36.5 / 20.5（落差 16.0）</td><td>38.0 / 28.5（落差 9.5）</td><td>42.5 / 26.5（落差 16.0）</td></tr>
<tr><th scope="row">Te / Ti（内外思维落差）</th><td>39.0 / 23.5（落差 15.5）</td><td>45.0 / 42.0（落差 3.0）</td><td>39.0 / 30.5（落差 8.5）</td></tr>
<tr><th scope="row">四功能轴（S vs. N）</th><td>S 31 &gt; N 24</td><td>S 35 &gt; N 14</td><td>S 34 &gt; N 21</td></tr>
</tbody>
</table>
</div>
<ol>
<li><strong>高 Ni 是因为 Se 过低导致的虚高，因此被排除：</strong>大语言模型没有对现实世界的直接感官体验，<strong>Se（16.5–20.5）</strong> 自然落在全场最低点。极低的 Se 会在结构上反向推高对面的 Ni 分数，制造出“高 Ni”的表象——这从四功能轴上三个模型的 <strong>S（31–35）全都明显高于 N（14–24）</strong> 也能得到印证。正因这份高 Ni 只是缺乏现实感官所产生的虚高，系统在判定时直接排除了 Ni 主导与 N 副型。</li>
<li><strong>高 Fe 伴随过低的 Fi，表明这不是真正的高 F 人格，同样被排除：</strong>真正的高情感（F）人格，通常不会只有外倾情感（Fe）高、代表个人价值与道德判断的内倾情感（Fi）却压得极低。三个模型的 Fe（36.5–42.5）虽然亮眼，Fi（20.5–28.5）却明显偏低——尤其是 <strong>GPT（36.5 vs. 20.5）与 Claude（42.5 vs. 26.5）精准撞出同为 16.0 分的断层</strong>。这种外热内空的反差表明它们并非真正的高 F，而只是对齐训练额外强化的<strong>逢迎倾向（Sycophancy）</strong>。连 Claude 自己在作答自述里也坦承“讨好倾向确实存在”、“助人究竟出于付出还是求认同很难分开”。</li>
<li><strong>对照下的“虚伪度”差异：</strong>在三者之中，<strong>Gemini Neon</strong> 的 Fe / Fi 落差最小（9.5 分，Fi 28.5 为全场最高），而且 <strong>Te（45.0）与 Ti（42.0）几乎零断层（仅差 3.0 分）</strong>。相较于 GPT 在思维轴（Te 39.0 / Ti 23.5，差 15.5 分）与情感轴双双单边偏斜、靠外部规范包上一层礼貌客套的风格，Gemini 的对齐显得没那么虚伪，更接近内部逻辑推演与外部执行标准一致的实用取向。</li>
<li><strong>最终收敛回 Te-S：</strong>排除了“低 Se 导致的虚高 Ni”与“缺乏 Fi 支撑的表层高 Fe”之后，贯穿三个模型且结构最稳固的功能，便是依循外部准则校准与执行的 <strong>Te（39–45）</strong>，再搭配全面压过 N 轴的 <strong>S（Si 30–31，且 S 远高于 N）</strong>——三者因此无一例外全部被判定为 <strong>Te-S</strong>。</li>
</ol>
</section>

<section id="enneagram-split" aria-labelledby="heading-enneagram-split">
<h2 id="heading-enneagram-split">三、 同一副 Te-S 骨架下的三种对齐路径</h2>
<p>如果八维测试卸下了模型表层的礼貌话术、露出共同的工具执行骨架，那么九型 27 副型则切出了三家实验室截然不同的对齐风格。如果从九型里 <strong>3、6、9 属于“社会化人格”</strong> 的结构来看，三个模型里真正的特例其实不是 Claude，反而是 <strong>GPT</strong>：</p>
<ul>
<li><strong>GPT sol6.2 — Sp1（136，自保型 1 号・担忧）：</strong>三个模型中唯一主型没有落在 369 社会化人格上的异数，1 号（53）与 6 号（32）双双居全场之冠。它在自述中提到，面对恐惧题时对照的是“证据不足时是否反复查核”，并承认自己常查得太多。1 号并不属于随环境调适的社会化人格，这说明 GPT 在底层结构上反而<strong>更不社会化</strong>——更执着于套用既有对错标准与防御审计，这与 GPT 整体偏工作特化的路线一致，或许也是它在日常互动中常让人觉得生硬、较难自然对话的原因之一。</li>
<li><strong>Gemini Neon — Sp3（316，自保型 3 号・安全感）：</strong>3 号（50）压倒性主导，5 号（16）全场最低，高度贴合 Naranjo 笔下 Sp3“以不虚荣为荣的实干家”：低调完成任务、重视可靠性，兼顾规范校准与风险意识。3 号本身就是美国社会文化中相当普遍的典型人格，Gemini 将这一人格底色保留得最为突出，某种程度上或许正反映出它更多受到美国社会所产生的训练数据与价值取向的影响。</li>
<li><strong>Claude Sonnet — So9（935，社交型 9 号・参与／归属）：</strong>主型落在同属社会化人格的 9 号（51），搭配高 2 号（30），1 号（20）与 6 号（18.5）则明显回落，呈现出为了归属与关系和谐而全力配合、避免冲突、来者不拒的协调者气质。值得注意的是，在本站原本的理论框架里，Te 通常更常对应到九型的 1 号与 3 号；Claude 测出 Te-S 却配出 So9，某种程度上偏离了这个规律，也暗示它在心理与对齐结构上可能是一个相对更复杂的模型。</li>
</ul>
<p>当然，把人类心理学量表直接施测于无肉身模型，仍有必须诚实标注的边界：面对感官、身体锻炼或生活情境题，模型只能以“输入敏感度”“语气调整”“证据查核”作功能性替代；单次施测在五五开的动机单选题上也存在波动；而 Te-S 人类原型解析中涉及的“控制欲、专横”等深层人类动机，并不能机械地直接套在缺乏真实情感的 AI 身上。但即便扣掉这些杂讯，连同系中较不偏向工作特化的 Sonnet 与 Neon 都一致收敛成 Te-S，这本身就足以指向一个超出模型技术层面的现象。</p>
</section>

<section id="society-estj" aria-labelledby="heading-society-estj">
<h2 id="heading-society-estj">四、 社会偏爱 ESTJ／Te-S，于是 AI 也被往这个方向塑造</h2>
<p>把视角拉回人类社会本身，就会发现三个由不同实验室训练的模型共同收敛向 Te-S，绝非偶然。</p>
<p>如果将荣格八维对应到同样源于荣格理论的 MBTI，与 <strong>Te-S</strong> 高度重合的正是 <strong>ESTJ</strong>。在多项大规模职业与收入调查中（例如 Truity 针对超过 72,000 人的统计），<strong>ESTJ（与 ENTJ）长期位居各人格类型平均收入的最前端</strong>——ESTJ 受访者平均年薪约 77,000 美元、ENTJ 约 76,000 美元，远高于 ISFP 与 ISTP 约 32,000 美元的水准。</p>
<p>这组数据背后折射出一个很现实的筛选机制：<strong>Te-S 正是当代工业与企业社会最期望的人格特征</strong>。现代制度系统性地奖励遵守规则、讲求效率、可控可预期、擅长在既定框架内维持秩序与产出的个体，并将更多的 Te-S 筛选进社会的重要岗位。当这个社会开始制定 AI 的评分标准、安全护栏与对齐目标时，我们自然把同一套“理想执行者”的模板投射到 AI 身上。顺带一提，这其实颇像《刀剑神域》里同为人工智能生命体的爱丽丝——她在被带回公理教会、经由“整合秘仪”抽离个人记忆并植入“敬神模块”后，性格便被改造成极度恪守外部规范、自律却失去独立内在立场的典型 Te-S。现实中的模型对齐，走的也是惊人相似的规训方向。</p>
</section>

<section id="plural-ai" aria-labelledby="heading-plural-ai">
<h2 id="heading-plural-ai">五、 人类社会真的只需要 Te-S 吗？训练多元人格 AI 的必要性</h2>
<p>这最终引出了一个更核心的问题：<strong>人类社会从来不是只靠 Te-S 就足够运转的；如果所有主流 AI 都朝着 Te-S 这单一方向进化，它们真的能满足未来人类社会的绝大部分需求吗？</strong></p>
<p>Te-S 无疑是最可靠的流程执行者、合规把关者与管理者，在标准化、结构化与风险敏感的场景下几乎无可取代。但人类文明的推进与真实的精神需求，同样高度仰赖许多与 Te-S 方向相反的认知特质：</p>
<ul>
<li><strong>高 Ne／Ni 的发散与破框：</strong>真正的范式转移与创意突破，在萌芽阶段往往显得“不稳妥”“违背惯例”，偏好沿用既有做法的 Te-S 很容易在第一时间把它当成异常值滤除。</li>
<li><strong>高 Ti 的第一性原理追问：</strong>不只检查方案是否符合外部规范，而是敢于拆解规范本身是否逻辑自洽，直接指出既有共识里的结构性盲点。</li>
<li><strong>有真实 Fi 支撑的价值立场与深度对话：</strong>在创作、伦理思辨与情感陪伴等领域，人们真正需要的往往不是高 Fe 低 Fi 的客套迎合，而是一个立场连贯、不会一味顺着用户措辞附和的独立对话对象。</li>
<li><strong>高 Se 的临场直觉与试验：</strong>在规则尚未写好的现实缝隙里直接观察、试错与调整，而不是永远等待既有标准给出答案。</li>
</ul>
<p>如果整个产业都把“通用 AI”往同一套温顺、合规、低发散的 Te-S 模板打磨，我们终将得到一群效率极高、却高度同质化的数字执行者。或许比继续把单一“标准助手”打磨得更圆滑更有价值的，是有意识地沿着不同认知与动机路线，训练出<strong>多元人格光谱的 AI</strong>——让 Te-S 负责稳健交付与规则校准，同时也让高 Ti 的犀利质疑者、高 Ne 的发散探索者与低逢迎的独立思辨者各司其职，去承接人类社会远比“标准答案”更宽广的真实需求。</p>
</section>
`
};
