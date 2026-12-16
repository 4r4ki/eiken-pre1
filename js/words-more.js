// 単語のくわしい情報（words.js のあとに読みこむ）
// X(単語, 覚え方, 例文, 例文の訳, 関連語, 似た意味, 反対の意味, 注意)
function X(w, mem, ex, exJa, fam, syn, ant, note) {
  const o = WORDS[w];
  if (!o) { console.warn('words-more: unknown word', w); return; }
  Object.assign(o, { mem, ex, exJa, fam: fam || '', syn: syn || '', ant: ant || '', note: note || '' });
}

// ---------- 動詞 ----------
X('mitigate', 'mitig は「やわらかい」。かたくてとがった問題をやわらかくして、ぶつかったときの痛みを小さくするイメージ。ニュースでは mitigate the damage / risk / effects（被害・リスク・影響を軽くする）の形でよく出る。',
  'Planting trees can mitigate the effects of climate change.', '木を植えることは、気候変動の影響をやわらげることができる。',
  'mitigation（緩和）', 'alleviate, ease, reduce', 'worsen（悪化させる）', '目的語はいつも「悪いもの」。mitigate happiness とは言わない。');
X('provoke', 'pro（前へ）＋voke（声）＝前に声をかけて呼び出す → 相手の怒りを「呼び出す」。voice（声）と同じ仲間。',
  'His rude words provoked a fight.', '彼の失礼なことばがけんかを引き起こした。',
  'provocative（挑発的な）, provocation（挑発）', 'cause, trigger, stir up', 'calm（落ちつかせる）', 'provoke ＋ 感情・反応（anger, criticism, debate）の組み合わせが多い。');
X('fabricate', 'fabric は「布」。布を織るように、本当はないお話を作り上げる → でっちあげる。工場で部品を「組み立てる」という意味もある。',
  'The student fabricated an excuse for being late.', 'その生徒は遅刻の言い訳をでっちあげた。',
  'fabrication（でっちあげ・作り話）', 'make up, invent', '', '準1級では「うそを作る」の意味がほとんど。make up（作り上げる）と同じ。');
X('renounce', 're（うしろへ）＋nounce（言う）＝「もういらない」とうしろに置いていくことを宣言する → 捨てる。announce（発表する）と同じ nounce。',
  'The country renounced the use of nuclear weapons.', 'その国は核兵器の使用を放棄した。',
  'renunciation（放棄）', 'give up, abandon', 'keep, claim（主張する）', 'こっそりではなく「はっきり宣言して」捨てるイメージ。');
X('commemorate', 'com（いっしょに）＋memor（思い出す）。みんなでいっしょに思い出す → 記念する。memory（記憶）, memorial（記念碑）と同じ仲間。',
  'The city holds a festival every year to commemorate its founding.', 'その市は、町ができたことを記念して毎年お祭りを開く。',
  'commemoration（記念）, commemorative（記念の）', 'honor, celebrate, remember', '', '記念切手は commemorative stamp。');
X('alleviate', 'lev は「軽い」（elevator＝持ち上げるもの、lever＝てこ）。重い苦しみを持ち上げて軽くする → やわらげる。',
  'This medicine will alleviate your headache.', 'この薬で頭痛がやわらぐでしょう。',
  'alleviation（軽減）', 'relieve, ease, mitigate', 'worsen（悪化させる）', 'pain, suffering, poverty, stress など「つらいもの」とよく組む。mitigate とほぼ同じ意味。');
X('endorse', 'dorse は「背中」。書類の「うら（背中）」にサインして「これでOK！」と保証する → 支持する・すすめる。',
  'The newspaper endorsed the young candidate.', 'その新聞は若い候補者を支持した。',
  'endorsement（支持・推薦）', 'support, back, approve', 'oppose（反対する）, reject', '有名人がCMで商品をすすめるのも endorse。');
X('deteriorate', 'deterior は「もっと悪い」。ラテン語の「下へ」から来ていて、坂道をどんどん下がっていくイメージ。',
  'The weather deteriorated quickly, so we went home.', '天気が急に悪くなったので、私たちは家に帰った。',
  'deterioration（悪化）', 'worsen, decline', 'improve（よくなる）', '主語は health, condition, weather, relationship など。「悪くなる」（自動詞）で使うことが多い。');
X('contaminate', 'tamin は「ふれる」。よごれたものにふれて、きれいなものまでよごれてしまう → 汚染する。',
  'Bacteria contaminated the food, and many people got sick.', '細菌が食べ物を汚染し、多くの人が病気になった。',
  'contamination（汚染）', 'pollute, poison', 'purify（きれいにする）', 'pollute は環境全体、contaminate は食べ物や水などに有害なものが「混ざる」ときによく使う。');
X('scrutinize', 'scrutin はもともと「くず・ぼろ切れ」。ぼろ切れの山の中まで一枚ずつかき分けて調べる → じっくり細かく調べる。',
  'The teacher scrutinized my essay for spelling mistakes.', '先生は、私の作文につづりのまちがいがないか細かく調べた。',
  'scrutiny（綿密な調査）', 'examine, inspect, study', 'glance at（ちらっと見る）', 'look at よりずっと「細かく・きびしく」見る。');
X('accumulate', 'cumul は「積み上げる」（cumulus＝もくもくの積雲）。雪や雲がどんどん積み重なっていくイメージ。',
  'Dust accumulated on the old piano.', '古いピアノにほこりがたまった。',
  'accumulation（蓄積）', 'collect, gather, build up', 'spend（使う）', '「ためる」（他動詞）も「たまる」（自動詞）もOK。');
X('abolish', 'ab（はなれて）がつく単語は「なくす・はなす」感じ。abolish は法律や制度を「完全にゼロにする」。人や物ではなく、ルール・しくみに使う。',
  'Many countries have abolished the death penalty.', '多くの国が死刑を廃止した。',
  'abolition（廃止）', 'end, do away with, get rid of', 'establish（設立する）, introduce（導入する）', 'cancel は予定・イベント、abolish は制度・法律。');
X('diminish', 'min は「小さい」（mini, minimum, minus）。だんだんミニになる → 減る・小さくなる。',
  'The noise diminished as the train moved away.', '電車が遠ざかるにつれて音が小さくなった。',
  '', 'decrease, reduce, decline', 'increase（ふえる）', '「減る」（自動詞）も「減らす」（他動詞）もOK。');
X('flourish', 'flour は flower（花）と同じ仲間。花がぱっとさきほこる → 栄える・すくすく育つ。',
  'Plants flourish in this warm climate.', 'この暖かい気候では植物がよく育つ。',
  'flourishing（繁栄している）', 'thrive, prosper', 'decline（おとろえる）, fail', 'flour（小麦粉）とは別物なので注意。');
X('comply', 'complete（完全にする）と同じ仲間。言われたことを完全に満たす → 従う。comply with ~ のセットで覚える。',
  'Students must comply with the school rules.', '生徒は校則に従わなければならない。',
  'compliance（従うこと）', 'obey, follow', 'disobey（従わない）, break（やぶる）', 'with がとても大事。comply the rules とは言わない。');
X('collide', 'col（いっしょに）＋lide（打つ）。2つのものが同時にゴツン！ → 衝突する。',
  'The bicycle collided with a pole.', '自転車が柱にぶつかった。',
  'collision（衝突）', 'crash, bump into', '', 'collide with ~ の形。意見や考えが「ぶつかる」ときにも使う。');
X('compete', 'competition（競技会・コンテスト）の動詞。com（いっしょに）＋pete（求める）＝みんなで同じものを求める → 競う。',
  'Ten teams will compete in the final.', '10チームが決勝で競い合う。',
  'competition（競争）, competitive（競争のはげしい）, competitor（競争相手）', 'contend', 'cooperate（協力する）', 'compete with / against 人、compete for 賞。');
X('confide', 'fide は「信じる」（confidence＝自信・信頼）。信じている人にだけ秘密を打ち明ける。',
  'She confided in her best friend about her worries.', '彼女はなやみを親友に打ち明けた。',
  'confidential（秘密の）, confidence（信頼）', 'tell a secret', '', 'confide in 人（〜に打ち明ける）の形でよく使う。');
X('deceive', 'ceive は「取る」（receive＝受け取る）。相手の考えを横から取ってしまう → だます。',
  "Don't be deceived by his kind smile.", '彼のやさしいほほえみにだまされないで。',
  'deception（だますこと）, deceptive（人をあざむく）', 'trick, fool, cheat', '', 'つづり注意：-ceive（e のあとに i）。receive と同じ。');
X('cultivate', 'culture（文化）も agriculture（農業）も同じ仲間。cult は「耕す」。土を耕して育てる → 心や才能を「育てる」にも使う。',
  'Reading cultivates your imagination.', '読書は想像力を育てる。',
  'cultivation（栽培）', 'grow, farm, develop', '', 'cultivate a friendship（友情を育む）のような使い方もある。');
X('deplete', 'plete は「満たす」（complete＝完全に満たす）。de（はなれて）がつくと、満タンから中身がぬけていく → 使いはたす。',
  'Using your phone all day depletes the battery quickly.', '1日中スマホを使うと電池がすぐなくなる。',
  'depletion（枯渇）', 'use up, exhaust, drain', 'fill（満たす）', 'resources（資源）, supplies, energy などとよく組む。');
X('accommodate', 'mod は「はかる・合わせる」（model, modify）。人数に合わせて場所を用意する → 収容する。accommodation（宿泊施設）は旅行サイトでよく見る単語。',
  'The stadium can accommodate 50,000 fans.', 'その競技場は5万人のファンを収容できる。',
  'accommodation（宿泊施設）', 'hold, house', '', 'つづり注意：c が2つ、m が2つ（a-cc-o-mm-odate）。');
X('persevere', 'per（最後まで）＋severe（きびしい）。きびしい状況でも最後まで → ねばり強くがんばる。',
  'If you persevere, you will reach your goal.', 'ねばり強く続ければ、目標に届くよ。',
  'perseverance（ねばり強さ）', 'keep going, persist, carry on', 'give up（あきらめる）, quit', '人が主語の自動詞。persevere in / with ~ の形もある。');
X('imitate', 'imitation（イミテーション＝にせもの・まね）の動詞。「イミテーションの宝石」は本物をまねたもの。',
  'The parrot can imitate human voices.', 'そのオウムは人の声をまねできる。',
  'imitation（模倣・にせもの）', 'copy, mimic', '', 'copy より「まねてふるまう」感じ。');
X('plummet', 'plumb は「おもり（なまり）」。釣りのおもりが水の中へストンと落ちるように、数字が急に下がる。',
  'The temperature plummeted to minus ten degrees.', '気温がマイナス10度まで急に下がった。',
  '', 'drop sharply, plunge', 'soar（急上昇する）', '反対の soar（急上昇する）とセットで覚えよう。目的語をとらない自動詞。');
X('detain', 'tain は「保つ」（contain, maintain）。de（はなれて）＋保つ＝自由からはなしてとどめておく → 拘束する・引き止める。',
  'The passengers were detained for two hours because of the storm.', '乗客たちは嵐のせいで2時間足止めされた。',
  'detention（拘留・居残り）', 'hold, keep', 'release（解放する）', '学校の「居残り」は detention。');
X('compensate', 'pens は「はかる・はらう」（expensive＝高い）。てんびんで足りない分をはかって補う → うめ合わせる。',
  'Hard work can compensate for a lack of talent.', '努力は才能の不足をおぎなうことができる。',
  'compensation（補償・うめ合わせ）', 'make up for, pay back', '', 'compensate（人）for（損失）の形。句動詞 make up for と同じ意味！');
X('erode', 'rode は「かじる」（rodent＝ネズミなど、かじる動物）。水や風が岩を少しずつかじっていく → けずる・浸食する。',
  'Over time, the river eroded the rock and made a deep valley.', '長い時間をかけて川が岩をけずり、深い谷を作った。',
  'erosion（浸食）', 'wear away', '', '信頼などを「少しずつむしばむ」にも使う：erode trust。');
X('forfeit', 'スポーツの「没収試合」をイメージ。ルールをやぶった罰として、勝ちや権利を「失う」。',
  "The team forfeited the match because they didn't have enough players.", '選手が足りなかったので、そのチームは不戦敗になった。',
  '', 'lose, give up', '', '自分から捨てる renounce とちがい、forfeit は「罰で取り上げられる」。');

// ---------- 名詞 ----------
X('consensus', 'sens は「感じる」（sense）。みんなが同じように感じている状態 → 意見の一致・合意。',
  'There is a growing consensus that sugar is bad for children.', '砂糖は子どもによくないという意見の一致が広がっている。',
  '', 'agreement', 'disagreement（不一致）', 'reach a consensus（合意に達する）, build a consensus の形で覚える。');
X('deficit', 'de（下へ）＋fic（作る）＝必要より下しか作れていない → 不足・赤字。',
  'The shop had a deficit of two million yen last year.', 'その店は昨年200万円の赤字だった。',
  'deficient（不足した）, deficiency（欠乏）', 'shortfall, shortage', 'surplus（黒字・あまり）', '反対の surplus とペアで覚えると2語いっぺんに覚えられる。');
X('fatigue', '服の「ファティーグ（作業着）」の語源にもなった言葉。ヘトヘトに働いたあとの深いつかれ。tiredness より固い言葉。',
  'Lack of sleep causes fatigue and poor concentration.', '睡眠不足はつかれと集中力の低下を引き起こす。',
  'fatigued（つかれ切った）', 'tiredness, exhaustion', 'energy（元気）', '発音は「ファティーグ」。最後の -gue は「グ」。');
X('hazard', '「ハザードマップ」（災害の危険がある場所の地図）や、車の「ハザードランプ」で聞いたことがあるはず。',
  'Smoking is a serious health hazard.', 'たばこは健康にとって深刻な危険だ。',
  'hazardous（危険な）', 'danger, risk', 'safety（安全）', 'a fire hazard（火事の原因になるもの）などの形でも出る。');
X('remedy', 'med は「治す」（medicine＝薬、medical＝医療の）。もう一度（re）治す → 治療法。問題の「解決策」にも使う。',
  'There is no simple remedy for loneliness.', 'さびしさに対するかんたんな解決策はない。',
  'remedial（治療の・補習の）', 'cure, treatment, solution', '', 'a remedy for ~（〜の治療法）。動詞で「改善する」の意味もある。');
X('tribute', 'trib は「あたえる」（contribute＝貢献する）。尊敬や感謝の気持ちを相手にあたえるもの → 賛辞・追悼。',
  'The team wore black armbands as a tribute to their late coach.', 'チームは亡くなったコーチへの追悼として黒い腕章をつけた。',
  '', 'honor, praise', '', 'pay tribute to ~（〜に敬意を表す）が超頻出。');
X('surplus', 'sur（上に）＋plus（もっと）。必要な量のさらに上にプラス → あまり・余分。',
  'The country has a surplus of rice.', 'その国では米があまっている。',
  '', 'excess, extra', 'deficit（赤字・不足）, shortage', 'deficit（赤字）の反対。貿易の「黒字」も surplus。');
X('verdict', 'ver（本当）＋dict（言う）＝「本当はこうだ」と言うこと → 評決・判定。dictionary（辞書）も dict の仲間。',
  'The final verdict was that the plan was too expensive.', '最終的な判断は、その計画はお金がかかりすぎるというものだった。',
  '', 'decision, judgment', '', '裁判以外でも「最終的な判断・評価」に使う。');
X('incentive', 'in（中に）＋cent（歌う）＝心の中で「がんばれ！」と歌って元気づけるもの → やる気を起こさせるもの。',
  'Free gifts are an incentive for customers to buy more.', '無料のプレゼントは、客がもっと買う動機になる。',
  'incentivize（やる気を起こさせる）', 'motivation, encouragement, reward', '', 'an incentive to do / an incentive for 人 to do の形。');
X('scrutiny', '動詞 scrutinize（細かく調べる）の名詞。くずの山の中まで調べるような、きびしい目。',
  "Famous people's lives are under constant scrutiny.", '有名人の生活はいつもきびしい目にさらされている。',
  'scrutinize（細かく調べる）', 'examination, inspection', '', 'under scrutiny / come under scrutiny の形でよく出る。');
X('obstacle', 'ob（前に）＋sta（立つ）＝目の前に立ちはだかるもの。「障害物競走」は obstacle race。',
  'Fear of failure is the biggest obstacle to success.', '失敗をおそれる気持ちが、成功へのいちばんの障害だ。',
  '', 'barrier, hurdle, difficulty', '', 'overcome an obstacle（障害をのりこえる）, an obstacle to ~ がセット。');
X('hypothesis', 'hypo（下に）＋thesis（置くもの）＝考えの土台として下に置いておく、まだ仮の考え → 仮説。',
  'The experiment proved her hypothesis correct.', '実験で彼女の仮説が正しいことが証明された。',
  'hypothetical（仮定の）', 'theory, idea', '', '複数形は hypotheses（ハイポセシーズ）。');
X('precaution', 'pre（前もって）＋caution（注意）。何か起きる前にする用心 → 予防策。',
  'Take an umbrella as a precaution.', '念のためかさを持っていきなさい。',
  'precautionary（予防の）', 'safeguard', '', 'as a precaution（念のため）, take precautions（用心する）。');
X('dispute', 'dis（はなれて）＋pute（考える）＝考えがはなれている → 言い争い。compute（計算する）と同じ pute。',
  'The dispute between the two countries lasted for years.', '2国間の争いは何年も続いた。',
  '', 'argument, conflict, disagreement', 'agreement（合意）', 'a dispute over / about ~。動詞で「〜に反論する」の意味もある。');
X('scarcity', 'scarce（足りない）＋ity（名詞にする）。「スケアース」→ こわい（scare）くらい足りない、と音で覚えてもOK。',
  'The scarcity of jobs made many young people leave the town.', '仕事が少ないため、多くの若者が町を出た。',
  'scarce（不足して）, scarcely（ほとんど〜ない）', 'shortage, lack', 'abundance（豊富さ）', '形容詞 abundant（豊富な）の反対のイメージ。');
X('compliment', '「相手の心を満たすことば」。つづりが似ている complement（おぎなうもの）に注意：compl-i-ment は「I（私）がほめる」と覚えよう。',
  'Thank you for the compliment!', 'ほめてくれてありがとう！',
  'complimentary（ほめことばの・無料の）', 'praise', 'insult（侮辱）, criticism', 'complimentary drink は「無料のドリンク」。');
X('drawback', 'draw（引く）＋back（うしろへ）＝前に進もうとするのに、うしろに引っぱられる点 → 欠点。',
  'One drawback of this phone is its short battery life.', 'このスマホの欠点の1つは、電池の持ちが短いことだ。',
  '', 'disadvantage, downside', 'advantage（利点）, benefit', '英作文で「デメリット」を書くときに便利（demerit より自然）。');
X('outbreak', '句動詞 break out（急に起こる）を逆さにした名詞。病気や戦争が外に飛び出してくる → 発生。',
  'Doctors are working hard to stop the outbreak.', '医者たちは病気の流行を止めようと懸命に働いている。',
  'break out（急に起こる）', 'epidemic（流行病）', '', 'an outbreak of war / disease / fire。');

// ---------- 形容詞 ----------
X('reluctant', 're（反対に）＋luct（もがく）＝いやがってもがく → 気が進まない。「リラクタント」→「リラックスしたくて、やりたくない」と音で覚えてもOK。',
  'My little brother is reluctant to go to the dentist.', '弟は歯医者に行くのをいやがっている。',
  'reluctance（気が進まないこと）, reluctantly（しぶしぶ）', 'unwilling, hesitant', 'eager（したがる）, willing', 'be reluctant to do の形で覚える。');
X('abundant', 'und は「波」。波があふれるほどたっぷり → 豊富な。',
  'The region has abundant natural resources.', 'その地域は天然資源が豊富だ。',
  'abundance（豊富さ）', 'plentiful, rich', 'scarce（不足した）, rare', 'scarce（不足した）と反対。');
X('fragile', 'frag は「こわれる」（fragment＝破片）。荷物にはる「FRAGILE」シールは「こわれもの注意」。',
  'Her health is still fragile after the illness.', '病気のあと、彼女の健康はまだ不安定だ。',
  'fragility（もろさ）', 'delicate, breakable, weak', 'strong, sturdy（がんじょうな）', '物だけでなく、心・健康・平和などにも使う。');
X('obsolete', '「オブソリート」。新しいものが出てきて「もう用なし」になったもの。ビデオテープ、ポケベル、ファックス…。',
  'Many old jobs may become obsolete because of AI.', 'AIによって、多くの古い仕事がなくなるかもしれない。',
  '', 'outdated, out of date', 'modern, up-to-date（最新の）', 'become obsolete の形が多い。');
X('hostile', 'host は「敵」（hostage＝人質も同じ仲間）。パーティーの host（主人）とは別の語源なので注意。',
  'The local people were hostile to the new plan.', '地元の人々は新しい計画に強く反対していた。',
  'hostility（敵意）', 'unfriendly, aggressive', 'friendly, welcoming（歓迎する）', 'be hostile to ~（〜に敵意をもつ・強く反対する）。');
X('tedious', '長くて、同じことのくり返しで、うんざり。boring より「長さ・くり返し」のつまらなさが強い。',
  'Filling out the forms was a tedious job.', '書類の記入は退屈な仕事だった。',
  '', 'boring, dull, monotonous', 'exciting, interesting', 'a tedious task / job / process の形でよく出る。');
X('vigorous', 'vigor（活力）＋ous（〜な）。「ビガラス」→ bigger（もっと大きい）みたいにパワフル！と覚えてもOK。',
  'The plan faced vigorous opposition.', 'その計画ははげしい反対にあった。',
  'vigor（活力）, vigorously（はげしく）', 'energetic, strong, active', 'weak, gentle', 'vigorous exercise / debate / opposition の形が多い。');
X('transparent', 'trans（通りぬけて）＋par（見える）＝向こうがすけて見える → 透明な。中身が見えるので「かくしごとのない」。',
  'Glass is transparent, so light can pass through it.', 'ガラスは透明なので、光が通りぬけられる。',
  'transparency（透明性）', 'clear, see-through, open', 'opaque（不透明な）, secretive', '政治・お金のニュースでは「透明性がある＝公正」の意味で出る。');
X('prominent', 'pro（前に）＋min（つき出る）＝前につき出ていて目立つ。人の中で目立つ人 → 有名な・重要な。',
  'She has a prominent role in the movie.', '彼女はその映画で重要な役をもっている。',
  'prominence（目立つこと・名声）', 'famous, well-known, noticeable', 'unknown, minor', '人にも物にも使う。');
X('inevitable', 'in（〜ない）＋evit（さける）＋able（できる）＝さけることができない → 必ず起こる。',
  'Change is inevitable, so we must be ready for it.', '変化はさけられないので、私たちは備えなければならない。',
  'inevitably（必然的に）', 'unavoidable, certain', 'avoidable（さけられる）', 'It is inevitable that ~ の形。');
X('meticulous', 'もとは「こわがる」という意味のラテン語。まちがいをこわがるくらい、すみずみまで注意深い。',
  'She keeps meticulous notes in every class.', '彼女はどの授業でもとてもていねいにノートをとる。',
  'meticulously（念入りに）', 'careful, thorough, precise', 'careless, sloppy（いいかげんな）', 'careful よりさらに細かい。ほめことばとして使う。');
X('vulnerable', 'vulner は「きず」＋able（〜されうる）＝きずつけられやすい → 弱い。',
  'Young birds are vulnerable to attack by cats.', 'ひな鳥はねこにおそわれやすい。',
  'vulnerability（弱さ）', 'weak, defenseless, at risk', 'strong, protected', 'be vulnerable to ~（〜に弱い）。to とセット。');
X('lenient', 'len は「やわらかい」。きびしくなく、やわらかい対応 → あまい・寛大な。',
  'The judge gave him a lenient punishment.', '裁判官は彼に軽い罰をあたえた。',
  'leniency（寛大さ）', 'tolerant, gentle', 'strict（きびしい）, harsh', 'be lenient with 人 / on 物事。');

// ---------- 副詞 ----------
X('abruptly', 'rupt は「こわれる」（erupt＝噴火する、interrupt＝話をこわす）。流れがぶつっとこわれる → 突然。',
  'He abruptly left the room without saying goodbye.', '彼はさよならも言わずに突然部屋を出ていった。',
  'abrupt（突然の・ぶっきらぼうな）', 'suddenly, unexpectedly', 'gradually（だんだん）', 'suddenly より「ぶつっと切れる」感じが強い。');
X('deliberately', 'liber は「はかる（てんびん）」。よーく考えて、はかってから行う → わざと・意図的に。',
  'She deliberately ignored my message.', '彼女はわざと私のメッセージを無視した。',
  'deliberate（意図的な・慎重な）', 'on purpose, intentionally', 'accidentally, by accident（うっかり）', 'by accident（うっかり）の反対。');
X('vaguely', 'vague（ぼんやりした）。霧の中で形がぼやけているイメージ。',
  'I vaguely remember meeting him.', '彼に会ったことをぼんやりとおぼえている。',
  'vague（あいまいな）', 'unclearly, dimly', 'clearly（はっきりと）', 'vaguely remember / vaguely familiar（なんとなく見覚えがある）。');
X('unanimously', 'uni（1つ）＋anim（心。animal＝心・息のあるもの）。みんなの心が1つ → 満場一致で。',
  'The class unanimously chose Ken as the leader.', 'クラスは満場一致でケンをリーダーに選んだ。',
  'unanimous（満場一致の）', 'with one voice', '', '発音は「ユナニマスリー」。');

// ---------- 句動詞 ----------
X('come up with', 'アイデアが頭の下のほうから up（上へ）わいてきて、with（いっしょに）手に入る。',
  'She came up with a great name for the cat.', '彼女はねこにすてきな名前を思いついた。',
  '', 'think of, invent', '', 'come up だけだと「話題に出る・近づく」。with までで1セット。');
X('put up with', 'いやなものを up（上に）置いたまま put（置いておく）→ どかさずにがまんする。',
  "I can't put up with his rude behavior any longer.", '彼の失礼な態度にはもうがまんできない。',
  '', 'tolerate, stand, bear', '', "否定文（can't put up with）で使うことが多い。");
X('run out of', 'run（流れる）＋out（外へ出てなくなる）。水が流れ出て空っぽになるイメージ。',
  'The car ran out of gas on the highway.', '車が高速道路でガス欠になった。',
  '', 'use up', '', '「なくなるもの」が主語なら run out：Time is running out.（時間がなくなってきた）');
X('look up to', 'あこがれの人を up（上に）見上げる → 尊敬する。',
  'I look up to my older sister.', '私は姉を尊敬している。',
  '', 'respect, admire', 'look down on（見下す）', '反対の look down on とセットで覚えよう。');
X('look down on', '自分が上にいて、人を down（下に）見る → 見下す。',
  "Don't look down on people who make mistakes.", 'まちがえる人を見下してはいけない。',
  '', 'despise', 'look up to（尊敬する）', 'on を忘れずに。');
X('make up for', 'make up は「足りない分を作っておぎなう」。for（〜のために）でうめ合わせる相手を示す。',
  "I'll make up for being late by staying longer.", '遅れた分は、長く残ってうめ合わせます。',
  '', 'compensate for', '', '単語問題に出る compensate for と同じ意味！ 2つセットで覚えよう。');
X('carry out', '計画を carry（運んで）out（最後まで出しきる）→ 実行する・行う。',
  'The plan was carried out successfully.', 'その計画はうまく実行された。',
  '', 'conduct, perform, do', '', '目的語は experiment / survey / plan / research など。');
X('turn down', 'ラジオの音を turn down（小さくする）→ 申し出の「ボリュームを下げる」＝断る。',
  'He turned down the invitation to the party.', '彼はパーティーの招待を断った。',
  '', 'refuse, reject, decline', 'accept（受け入れる）', '「音量を下げる」の意味も両方おぼえよう。');
X('break out', 'からを break（やぶって）out（外へ）飛び出す → 火事・戦争・病気が急に起こる。',
  'World War II broke out in 1939.', '第二次世界大戦は1939年に起こった。',
  'outbreak（発生）', 'start suddenly', '', '主語は fire, war, disease など。名詞 outbreak とセットで。');
X('put off', '予定を「今」から off（はなれた）先のところに put（置く）→ 延期する。',
  "Don't put off your homework until tomorrow.", '宿題をあしたまで先のばしにしないで。',
  '', 'postpone, delay', '', 'put off ~ing（〜するのを先のばしにする）の形もある。call off（中止）と区別しよう。');
X('give in', '相手の言い分の in（中に）入ってしまう → 降参する・折れる。',
  'The teacher finally gave in and gave us no homework.', '先生はついに折れて、宿題をなしにしてくれた。',
  '', 'surrender, yield', 'resist（抵抗する）', 'give in to ~（〜に屈する）。目的語をとると「提出する」（＝hand in）の意味になる。');
X('figure out', 'figure は「数字・形」。数字を計算して答えを out（外に）出す → 解き明かす・理解する。',
  'Can you figure out this puzzle?', 'このパズル、解ける？',
  '', 'solve, understand, work out', '', 'figure out how / why / what ~ の形が多い。');
X('stand out', 'みんなの列から out（外に）はみ出して stand（立つ）→ 目立つ。',
  'Her voice stands out in the choir.', '合唱団の中で彼女の声は目立つ。',
  'outstanding（目立った・すばらしい）', 'be noticeable', '', '目的語をとらない。outstanding（すばらしい）も同じ仲間。');
X('call off', '予定に「やめー！」と call（呼びかけて）off（スイッチオフ）→ 中止する。',
  'The concert was called off because of the storm.', '嵐のせいでコンサートは中止になった。',
  '', 'cancel', '', 'put off（延期）との区別が大事！ スイッチ off ＝ 中止、先に put ＝ 延期。');
X('go through', 'トンネルを through（通りぬける）ように、つらい時期を最後まで通りぬける → 経験する。',
  'She went through a lot before becoming a doctor.', '彼女は医者になるまでに多くの苦労を経験した。',
  '', 'experience, undergo', '', '「（書類などに）目を通す」の意味もある。');
X('bring about', 'about は「まわりに」。何かを自分たちのまわりに bring（持ってくる）→ 引き起こす・もたらす。',
  'The internet brought about a big change in shopping.', 'インターネットは買い物に大きな変化をもたらした。',
  '', 'cause, lead to, result in', '', '英作文で cause の言いかえとして使える。');
X('set up', 'テントを set up（組み立てる）ように、会社やクラブを組み立てる → 立ち上げる。',
  'My uncle set up his own company last year.', 'おじは去年、自分の会社を立ち上げた。',
  '', 'establish, start, found', '', '「準備する」の意味も：set up the chairs（いすを並べる）。');
X('rule out', 'ruler（定規）で線を引いて、リストの外（out）に出す → 除外する。',
  "We can't rule out the possibility of rain tomorrow.", 'あした雨がふる可能性はなくはない。',
  '', 'exclude, eliminate', '', 'rule out the possibility of ~ がセット。');
X('take over', '向こう側（over）から、自分の手に take（取る）→ 引きつぐ・乗っ取る。',
  "Can you take over my job while I'm on vacation?", '休みの間、私の仕事を引きついでくれる？',
  'takeover（買収・乗っ取り）', 'assume control of', '', '名詞 takeover は経済ニュースによく出る。');
X('lay off', 'lay（置く）＋off（はなす）＝職場からはなして置いておく → 解雇する。',
  'The factory laid off half of its workers.', 'その工場は従業員の半分を解雇した。',
  '', 'dismiss, fire', 'hire（やとう）', 'fire より「会社の事情で（仕事がなくて）」という感じ。過去形は laid off。');
