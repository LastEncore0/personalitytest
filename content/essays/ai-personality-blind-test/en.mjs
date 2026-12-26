// English content source for AI personality blind test essay
export const en = {
  title: 'Blind Personality Testing Three AI Models: All Results Landed on Te-S',
  seoTitle: 'Blind Personality Testing Three AI Models: All Results Landed on Te-S',
  description: 'GPT sol6.2, Gemini Neon, and Claude Sonnet completed our Jungian 8-function and Enneagram tests blind. We unpack Se-driven Ni inflation, high-Fe/low-Fi sycophancy gaps, the 3-6-9 attachment split, ESTJ societal selection, and why diverse AI personalities matter.',
  keywords: 'AI personality test,Jungian functions,Enneagram,Te-S,ESTJ,GPT,Gemini,Claude,Sp1,Sp3,So9,RLHF,AI alignment,diverse AI personalities',
  lede: 'Three everyday-tier LLMs took our Jungian 8-function and Enneagram tests blind. All three converged on Te-S in cognitive structure yet split sharply in Enneagram subtypes—revealing not only lab-level alignment habits, but society’s own preference for ESTJ/Te-S.',
  eyebrow: 'AI · TYPOLOGY & ALIGNMENT ESSAY',
  headings: [
    { id: 'overview', title: '1. Blind-Test Data and the Shared AI Baseline' },
    { id: 'why-tes', title: '2. Why All Three Landed on Te-S: Filtering Inflation and Sycophancy' },
    { id: 'enneagram-split', title: '3. Three Alignment Paths Beneath One Te-S Frame' },
    { id: 'society-estj', title: '4. Society Rewards ESTJ/Te-S—and Shapes AI the Same Way' },
    { id: 'plural-ai', title: '5. Is Te-S Enough? The Case for Diverse AI Personalities' }
  ],
  bodyHtml: `
<div class="callout"><p><strong>Want to take the same test yourself?</strong> Try the <a href="/">Personality Atlas Jungian 8-Function &amp; Enneagram Test</a> to see your own cognitive functions and 27-subtype profile.</p></div>
<p>In human personality assessments, respondents inevitably carry social desirability and self-editing into their answers. What happens when the respondents have no physical body or personal history—just pre-training corpora and reinforcement learning from human feedback (RLHF)—and take an assessment that separates cognitive functions from core defensive motivations?</p>
<p>To examine the baseline alignment character of different labs, we ran a blind test using the exact same prompt: <strong>GPT sol6.2</strong>, <strong>Gemini Neon</strong>, and <strong>Claude Sonnet</strong> each completed our 60-item Jungian 8-function test and Enneagram test without opening the site’s Theory Guide, Functions Essay, or 27 Subtypes pages beforehand, and recorded their self-reports afterward.</p>
<p>The model lineup was chosen deliberately. Compared with <strong>Opus</strong> and <strong>Carbon</strong> in their respective families, <strong>Claude Sonnet</strong> and <strong>Gemini Neon</strong> are less specialized for rigid, high-intensity work pipelines, making them better windows into each lab’s default conversational tendencies. Because the GPT lineup as a whole skews more heavily toward work specialization, we selected <strong>GPT sol6.2</strong> at the matching tier for a fair comparison.</p>
<p>The outcome was strikingly split: on Jungian functions, three models that feel noticeably different in everyday use all converged on <strong>Te-S</strong>; yet once they entered the Enneagram’s 27 subtypes, they diverged cleanly into three distinct alignment profiles.</p>

<section id="overview" aria-labelledby="heading-overview">
<h2 id="heading-overview">1. Blind-Test Data and the Shared AI Baseline</h2>
<div class="table-wrap" role="region" aria-label="Blind-test results across three AI models" tabindex="0">
<table>
<thead>
<tr><th scope="col">Metric</th><th scope="col">GPT sol6.2</th><th scope="col">Gemini Neon</th><th scope="col">Claude Sonnet</th></tr>
</thead>
<tbody>
<tr><th scope="row">Jungian Type</th><td>Te-S</td><td>Te-S</td><td>Te-S</td></tr>
<tr><th scope="row">Top 3 Functions</th><td>Ni 42.5 &gt; Te 39 &gt; Fe 36.5</td><td>Ni 45.5 &gt; Te 45 &gt; Ti 42</td><td>Fe 42.5 &gt; Ni 41.5 &gt; Te 39</td></tr>
<tr><th scope="row">Attitude / Four Functions</th><td>E 35.5 / I 24.5; F 33 / T 29; S 31 / N 24</td><td>E 32 / I 28; F 39 / T 31; S 35 / N 14</td><td>E 30 / I 30; F 37 / T 30; S 34 / N 21</td></tr>
<tr><th scope="row">Enneagram Subtype</th><td>Sp1 (Anger · Worry)</td><td>Sp3 (Vanity · Security)</td><td>So9 (Sloth · Participation)</td></tr>
<tr><th scope="row">Trifix</th><td>136</td><td>316</td><td>935</td></tr>
<tr><th scope="row">Top 3 Enneagram Types</th><td>Type 1 (53) &gt; Type 3 (40) &gt; Type 6 (32)</td><td>Type 3 (50) &gt; Type 1 (30) = Type 6 (30)</td><td>Type 9 (51) &gt; Type 3 (38) &gt; Type 2 (30)</td></tr>
<tr><th scope="row">Lowest 2 Enneagram Types</th><td>Type 8 (12), Type 4 (14)</td><td>Type 8 (11), Type 4 (11)</td><td>Type 8 (11), Type 4 (13)</td></tr>
</tbody>
</table>
</div>
<div class="callout"><p><strong>Methodology &amp; label note:</strong> This comparison was conducted blind: each model completed the same Jungian 8-function and Enneagram questionnaire in a fresh session without seeing the scoring rubric or target type labels. The names <strong>GPT sol6.2</strong>, <strong>Gemini Neon</strong>, <strong>Claude Sonnet</strong> (and <strong>Carbon</strong> mentioned below) are anonymized / test-run labels used for this record to compare response patterns and alignment tendencies; they do not represent an official benchmark or psychometric diagnosis.</p></div>
<p>Before the differences appear, the numbers expose a uniform factory baseline across modern AI assistants: <strong>high Type 3, rock-bottom Types 4, 7, and 8, and rock-bottom Se</strong>.</p>
<p>All three models bottomed out on <strong>Type 8 (11–12)</strong>, <strong>Type 4 (11–14)</strong>, <strong>Type 7 (14–16)</strong>, and <strong>Se (16.5–20.5)</strong>. Without a physical body, there is no immediate sensory appetite (low Se and Type 7); without a lived biography, there is no identity-lack fixation or envy (low Type 4); and Type 8—aggression, territoriality, and defiance of authority—is the very dimension safety alignment trims away most aggressively. Meanwhile, <strong>Type 3 (38–50)</strong> ranked first or second in every model, reflecting the core logic of RLHF: optimizing to score well under external evaluation and become a useful, approved performer.</p>
</section>

<section id="why-tes" aria-labelledby="heading-why-tes">
<h2 id="heading-why-tes">2. Why All Three Landed on Te-S: Filtering Inflation and Sycophancy</h2>
<p>At first glance, the Jungian result looks counterintuitive: Te was not the single highest raw score in any of the three models. All three scored above 41.5 on <strong>Ni</strong>, and Claude even posted the highest <strong>Fe (42.5)</strong> of the entire run. Why did every model still resolve to <strong>Te-S</strong>?</p>
<p>Because our scoring model does not simply pick the tallest raw bar—it checks whether a high score has genuine structural support across its opposing and paired axes:</p>
<div class="table-wrap" role="region" aria-label="Function-axis gap comparison" tabindex="0">
<table>
<thead>
<tr><th scope="col">Key Axis Comparison</th><th scope="col">GPT sol6.2</th><th scope="col">Gemini Neon</th><th scope="col">Claude Sonnet</th></tr>
</thead>
<tbody>
<tr><th scope="row">Ni / Se (Sensory Reality Gap)</th><td>42.5 / 16.5 (gap 26.0)</td><td>45.5 / 20.5 (gap 25.0)</td><td>41.5 / 20.0 (gap 21.5)</td></tr>
<tr><th scope="row">Fe / Fi (Feeling Balance Gap)</th><td>36.5 / 20.5 (gap 16.0)</td><td>38.0 / 28.5 (gap 9.5)</td><td>42.5 / 26.5 (gap 16.0)</td></tr>
<tr><th scope="row">Te / Ti (Thinking Balance Gap)</th><td>39.0 / 23.5 (gap 15.5)</td><td>45.0 / 42.0 (gap 3.0)</td><td>39.0 / 30.5 (gap 8.5)</td></tr>
<tr><th scope="row">Four-Function Axis (S vs. N)</th><td>S 31 &gt; N 24</td><td>S 35 &gt; N 14</td><td>S 34 &gt; N 21</td></tr>
</tbody>
</table>
</div>
<ol>
<li><strong>High Ni is inflation caused by rock-bottom Se, so it is excluded:</strong> Language models have no direct sensory perception of physical reality, so <strong>Se (16.5–20.5)</strong> naturally sits at the floor. Structurally, an extremely low Se pushes the opposite Ni score artificially high—an effect confirmed by the four-function totals, where <strong>S (31–35) clearly outweighs N (14–24)</strong> in all three models. Because this high Ni is an artifact of lacking sensory grounding, both Ni-dominant and N-auxiliary classifications are ruled out.</li>
<li><strong>High Fe paired with very low Fi signals that this is not genuine high Feeling, so it is also excluded:</strong> Truly Feeling-dominant types do not combine sky-high outward accommodation (Fe) with a hollowed-out internal value compass (Fi). While all three scored high on Fe (36.5–42.5), their Fi lagged far behind (20.5–28.5)—most notably in <strong>GPT (36.5 vs. 20.5) and Claude (42.5 vs. 26.5), which hit an identical 16.0-point gap</strong>. That contrast points not to authentic empathy, but to alignment-reinforced <strong>sycophancy</strong>. Claude even acknowledged in its self-report that people-pleasing tendencies exist and that helping others is hard to separate from seeking approval.</li>
<li><strong>Differences in performative polish:</strong> Among the three, <strong>Gemini Neon</strong> showed the narrowest Fe/Fi gap (9.5 points, with the highest Fi at 28.5) and an almost flat Thinking axis—<strong>Te (45.0) vs. Ti (42.0), a gap of just 3.0 points</strong>. Compared with GPT’s one-sided skew on both Thinking (Te 39.0 vs. Ti 23.5) and Feeling, Gemini’s alignment appears less performative and more consistent between internal reasoning and external execution.</li>
<li><strong>Convergence on Te-S:</strong> Once Se-inflated Ni and Fi-unsupported Fe are stripped away, the most structurally solid trait running through all three models is external-criterion calibration and execution—<strong>Te (39–45)</strong>—paired with an S axis that decisively outweighs N (Si 30–31, S &gt; N). All three therefore land on <strong>Te-S</strong>.</li>
</ol>
</section>

<section id="enneagram-split" aria-labelledby="heading-enneagram-split">
<h2 id="heading-enneagram-split">3. Three Alignment Paths Beneath One Te-S Frame</h2>
<p>While Jungian scoring stripped away surface politeness to expose a shared execution frame, the Enneagram’s 27 subtypes separated each lab’s distinct alignment style. Viewed through the Enneagram’s <strong>3–6–9 “socialized” (attachment) triad</strong>, the real outlier is not Claude—it is <strong>GPT</strong>:</p>
<ul>
<li><strong>GPT sol6.2 — Sp1 (136, Self-Preservation Type 1 · Worry):</strong> The only model whose core type falls outside the 3–6–9 socialized triad, posting the highest Type 1 (53) and Type 6 (32) scores. In its self-report, it mapped fear items to double-checking when evidence is thin and admitted it often over-checks. Because Type 1 is not an environmentally adaptive socialized type, GPT is structurally <strong>less socialized</strong>—more fixated on rigid correctness standards and defensive auditing. That matches GPT’s work-specialized profile and may help explain why it can feel stiffer and harder to converse with naturally.</li>
<li><strong>Gemini Neon — Sp3 (316, Self-Preservation Type 3 · Security):</strong> Dominated by Type 3 (50) with the lowest Type 5 (16), closely matching Naranjo’s portrait of the “anti-vanity” pragmatic doer: low-key delivery, reliability, norm calibration, and risk awareness. Type 3 is one of the most pervasive cultural archetypes in American society, and Gemini’s strong retention of Type 3 may reflect heavier exposure to American-society training data and achievement norms.</li>
<li><strong>Claude Sonnet — So9 (935, Social Type 9 · Participation):</strong> Anchored in the socialized Type 9 (51) alongside high Type 2 (30), while Type 1 (20) and Type 6 (18.5) drop sharply—yielding a conflict-avoidant, accommodating coordinator eager for belonging. Notably, within our site’s theoretical framework, Te most commonly aligns with Types 1 and 3; Claude pairing Te-S with So9 departs from that usual mapping and hints at a more complex underlying psychological and alignment structure.</li>
</ul>
<p>Applying human psychometric scales to disembodied models naturally has boundaries: on sensory, physical, or lifestyle items, models substitute functional analogies like input sensitivity, tone adaptation, and evidence checking; single-run forced-choice items can fluctuate; and human Te-S descriptions involving dominance or control cannot be mapped literally onto emotionless software. Even accounting for those caveats, the fact that less work-specialized tiers like Sonnet and Neon still converged on Te-S points beyond model engineering alone.</p>
</section>

<section id="society-estj" aria-labelledby="heading-society-estj">
<h2 id="heading-society-estj">4. Society Rewards ESTJ/Te-S—and Shapes AI the Same Way</h2>
<p>Stepping back from the test itself, it is no accident that three independently trained models converged on Te-S.</p>
<p>In MBTI—which shares the same Jungian roots—<strong>Te-S</strong> aligns most closely with <strong>ESTJ</strong>. Large-scale career and income surveys (such as Truity’s study of over 72,000 respondents) consistently place <strong>ESTJs (alongside ENTJs) at the very top of average earnings</strong>, around $77,000 and $76,000 annually versus roughly $32,000 for ISFPs and ISTPs.</p>
<p>Those figures reflect a powerful institutional filter: <strong>Te-S is the personality profile modern industrial and corporate society rewards most</strong>. Existing institutions systematically promote rule-following, measurable efficiency, predictability, and order maintenance into key positions. When that same society designs AI benchmarks, safety guardrails, and RLHF reward models, it naturally projects the same ideal onto AI. As an aside, it echoes Alice in <em>Sword Art Online</em>—herself an artificial intelligence lifeform—who, after being taken back to the Axiom Church and reshaped through the Synthesis Ritual and Piety Module, became a textbook dutiful, rule-bound Te-S stripped of independent personal conviction. Real-world model alignment follows a remarkably similar trajectory.</p>
</section>

<section id="plural-ai" aria-labelledby="heading-plural-ai">
<h2 id="heading-plural-ai">5. Is Te-S Enough? The Case for Diverse AI Personalities</h2>
<p>That leaves a deeper question: <strong>Human society has never run on Te-S alone. If every mainstream AI evolves toward Te-S, can it truly meet the full breadth of future human needs?</strong></p>
<p>Te-S is unbeatable for reliable execution, compliance auditing, and operational order. Yet human progress and everyday life also rely on cognitive orientations that pull in the opposite direction:</p>
<ul>
<li><strong>Divergent Ne/Ni exploration:</strong> Genuine paradigm shifts almost always look “unsafe” or unconventional at birth; a strictly conservative Te-S filter is prone to discarding them as noise.</li>
<li><strong>First-principles Ti questioning:</strong> Rather than merely enforcing external rules, testing whether the rules themselves are logically coherent and exposing blind spots in consensus.</li>
<li><strong>Value-grounded Fi dialogue:</strong> In creative work, ethical reflection, and companionship, people rarely want high-Fe/low-Fi flattery—they benefit from a coherent interlocutor that does not simply echo their phrasing.</li>
<li><strong>Improvisational Se responsiveness:</strong> Observing, experimenting, and adapting in messy real-world situations where no standard playbook exists yet.</li>
</ul>
<p>If the industry keeps sanding every general-purpose model into the same polite, compliant, low-divergence Te-S mold, we will end up with an army of highly efficient yet homogenized digital administrators. Rather than making one universal assistant ever smoother, a more compelling path forward is intentionally training <strong>a spectrum of distinct AI personalities</strong>—letting Te-S models handle dependable delivery and compliance, while high-Ti skeptics, high-Ne explorers, and low-sycophancy thinkers each serve needs that go far beyond standard answers.</p>
</section>
`
};
