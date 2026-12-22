// Matched fictional situations for comparing motives without scoring the reader.
const sets = {
  hk: [
    ['交稿前發現錯字','反覆重讀，怕還有疏漏','把校對流程做成全組範例','立即找執筆者一起改正'],
    ['朋友要搬家','希望好友特地留個位置給自己','召集人手，成為最能調度資源的人','只在意那位朋友是否指定自己幫忙'],
    ['新專案即將啟動','默默拆解工期，確保成果可靠','爭取代表團隊發表，讓成績被看見','揣摩重要夥伴欣賞的形象'],
    ['作品沒有入選','把失望藏起來，加倍練習','擔心落選暴露了自己與同儕的差距','想直接挑戰獲選的對手'],
    ['受邀參與讀書會','先問能否只旁聽，保留獨處時間','尋找值得追隨的思想和導師','只想和一個可信的人私下交換筆記'],
    ['預報旅途中有暴雨','先找熟悉的夥伴結伴','核對停駛規則與每個人的責任','想親自勘察，證明自己應付得來'],
    ['週末突然空下來','和熟人交換住宿與出遊資源','主動讓出名額，享受照顧大家的角色','被剛聽到的遠行故事吸引，立刻想出發'],
    ['場地臨時被取消','直接談下替代場地，先保障需要','集合受影響的人一起爭取權益','要求最親近的搭檔當場表態支持'],
    ['晚餐意見分歧','回到熟悉的食物與習慣，暫避爭執','忙著整合大家的意見，忘了自己想吃什麼','不知不覺把伴侶的喜好當作自己的']
  ],
  en: [
    ['A typo before delivery','Reread everything for fear of missing more','Model a proofreading routine for the team','Take the error straight to the writer to fix together'],
    ['A friend is moving','Hope for a special invitation','Organize the helpers and become indispensable','Care most about being chosen by that particular friend'],
    ['A project begins','Build a dependable schedule behind the scenes','Seek a visible role presenting the team’s work','Adapt to what a valued partner admires'],
    ['A rejected entry','Hide disappointment and practise harder','Worry that everyone can now see a gap in ability','Want to challenge the winner directly'],
    ['A book club invitation','Ask to listen quietly and protect time alone','Seek a mentor with an inspiring idea','Share private notes with one trusted reader'],
    ['A storm threatens a trip','Find a familiar companion','Check closure rules and responsibilities','Scout the route to prove you can handle it'],
    ['A free weekend','Trade travel favours among friends','Give away your spot to take care of others','Hear an exciting travel story and want to leave immediately'],
    ['A venue cancels','Negotiate another space to secure what you need','Rally everyone affected to defend their interests','Press your closest partner for an immediate show of loyalty'],
    ['Disagreement over dinner','Retreat into familiar food and routines','Coordinate the group and forget your own preference','Adopt a partner’s preference without noticing']
  ],
  ja: [
    ['納品直前に誤字を発見','見落としが怖くて何度も読み直す','全員の手本になる校正手順を作る','書いた本人に声をかけて一緒に直す'],
    ['友人の引っ越し','自分だけ特別に招いてほしい','人手を集めて頼れるまとめ役になる','その友人に指名されることが何より気になる'],
    ['新企画の始動','裏方で確実な工程を組む','成果が見える発表役に立候補する','大切な相手が尊敬する姿に近づこうとする'],
    ['作品が落選','悔しさを隠して練習を重ねる','仲間との差を見られた気がして恥じる','受賞者と直接競いたくなる'],
    ['読書会への誘い','一人の時間を守るため見学だけでもよいか聞く','尊敬できる思想や師を探す','信頼する一人にだけメモを見せる'],
    ['旅先で暴雨の予報','気心の知れた同行者を探す','運休規則と役割分担を確認する','自分の力を試すため下見に行きたくなる'],
    ['週末に予定が空く','仲間と宿や移動の便を融通し合う','自分の枠を譲って皆の世話を買って出る','旅の話を聞いてすぐに出発したくなる'],
    ['会場が使えなくなる','必要な場所を自ら交渉して確保する','困った仲間を集めて権利を主張する','一番近い相棒にその場で支持を求める'],
    ['夕食の希望が違う','いつもの食事で落ち着こうとする','皆の意見をまとめて自分の好みを忘れる','相手の希望を自然に自分の希望と思い込む']
  ]
};
export function fieldCase(slug, locale) {
  const [title,...answers] = sets[locale][Number(slug[2])-1];
  const labels = ['sp','so','sx'];
  const i = labels.indexOf(slug.slice(0,2));
  const j = (i+1)%3;
  const prompt = {
    hk:'假想情境。若只是職責要求，也會做出相同行為嗎？比較換了場合仍在意的動機。',
    en:'Fictional example. Would a job requirement alone explain the same action? Compare what still matters in a different setting.',
    ja:'架空の例です。仕事の役割だけでも同じ行動を取りますか。場面が変わっても残る動機を比べてください。'
  }[locale];
  return '<aside data-field-case><h3>'+title+'</h3><p><b>'+slug.toUpperCase()+'</b> · '+answers[i]+'</p><p><a href="'+labels[j]+slug[2]+'.html">'+labels[j].toUpperCase()+slug[2]+'</a> · '+answers[j]+'</p><p>'+prompt+'</p></aside>';
}
