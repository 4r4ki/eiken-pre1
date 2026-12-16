// 単語データ
// W(英語, 品詞, やさしい日本語の意味, やさしい英語の意味, 語根の分解, 'フレーズ｜フレーズの意味')
// 品詞: 動=動詞 名=名詞 形=形容詞 副=副詞 句=句動詞
const WORDS = {};
function W(w, pos, ja, en, parts, col) {
  const [ce, cj] = (col || '').split('｜');
  WORDS[w] = { w, pos, ja, en, parts: parts || '', col: ce || '', colJa: cj || '' };
}

// ---------- 動詞 ----------
W('mitigate', '動', '（悪いことを）やわらげる・軽くする', 'to make something bad less serious', 'mitig（やわらかい）＋ate（〜にする）', 'mitigate the damage｜被害を軽くする');
W('provoke', '動', '（怒りなどを）引き起こす・あおる', 'to cause a strong feeling, especially anger', 'pro（前へ）＋voke（声で呼ぶ）', 'provoke anger｜怒りを引き起こす');
W('fabricate', '動', '（うそを）でっちあげる', 'to make up something that is not true', 'fabric（作る）＋ate（〜する）', 'fabricate evidence｜証拠をでっちあげる');
W('renounce', '動', '（権利・考えを）捨てる・放棄する', 'to officially give up something', 're（うしろへ）＋nounce（言う）', 'renounce violence｜暴力を放棄する');
W('commemorate', '動', '記念する・（亡くなった人を）しのぶ', 'to do something special to remember a person or event', 'com（いっしょに）＋memor（思い出す）＋ate', 'commemorate the victims｜犠牲者をしのぶ');
W('alleviate', '動', '（苦しみ・痛みを）やわらげる', 'to make pain or a problem less bad', 'al（〜へ）＋lev（軽い）＋ate（〜にする）', 'alleviate pain｜痛みをやわらげる');
W('endorse', '動', '（公に）支持する・すすめる', 'to say publicly that you support someone or something', 'en（上に）＋dorse（背中＝書類のうらにサインする）', 'endorse a product｜商品をすすめる');
W('deteriorate', '動', '悪くなる・悪化する', 'to become worse', 'deterior（より悪い）＋ate', 'Her health deteriorated.｜彼女の健康が悪化した');
W('contaminate', '動', '汚染する・よごす', 'to make something dirty or poisonous', 'con（いっしょに）＋tamin（ふれる）＋ate', 'contaminated water｜汚染された水');
W('scrutinize', '動', 'じっくり細かく調べる', 'to look at something very carefully', 'scrutin（くずまで調べる）＋ize（〜する）', 'scrutinize the data｜データを細かく調べる');
W('accumulate', '動', '（少しずつ）ためる・たまる', 'to gradually get more and more of something', 'ac（〜へ）＋cumul（積み上げる）＋ate', 'accumulate wealth｜財産をたくわえる');
W('abolish', '動', '（法律・制度を）廃止する・なくす', 'to officially end a law or system', '', 'abolish slavery｜奴隷制を廃止する');
W('diminish', '動', '減る・小さくなる', 'to become smaller or less', 'di（はなれて）＋min（小さい）＋ish（〜する）', 'diminish over time｜時間とともに減る');
W('flourish', '動', '栄える・繁盛する・すくすく育つ', 'to grow or succeed very well', 'flour（＝flower 花）＋ish（〜する）', 'Business is flourishing.｜商売が繁盛している');
W('comply', '動', '（規則・命令に）従う', 'to obey a rule or an order', 'com（すっかり）＋ply（満たす）', 'comply with the rules｜規則に従う');
W('collide', '動', 'ぶつかる・衝突する', 'to hit something or someone while moving', 'col（いっしょに）＋lide（打つ）', 'collide with a truck｜トラックと衝突する');
W('compete', '動', '競争する・きそう', 'to try to win against others', 'com（いっしょに）＋pete（求める）', 'compete with other teams｜ほかのチームと競う');
W('confide', '動', '（秘密を）打ち明ける', 'to tell a secret to someone you trust', 'con（すっかり）＋fide（信じる）', 'confide in a friend｜友だちに打ち明ける');
W('deceive', '動', 'だます', 'to make someone believe something that is not true', 'de（はなれて）＋ceive（取る）', 'deceive customers｜客をだます');
W('cultivate', '動', '（作物を）育てる・（土地を）耕す', 'to grow plants or crops', 'cult（耕す）＋ivate', 'cultivate rice｜米を育てる');
W('deplete', '動', '（資源などを）使いはたす・へらす', 'to use up most of something', 'de（はなれて）＋plete（満たす）', 'deplete natural resources｜天然資源を使いはたす');
W('accommodate', '動', '（人を）収容する・泊める', 'to have enough space for people', 'ac（〜へ）＋com（いっしょに）＋mod（合わせる）＋ate', 'accommodate 500 guests｜500人の客を収容する');
W('persevere', '動', 'ねばり強くがんばり続ける', 'to keep trying even when something is difficult', 'per（最後まで）＋severe（きびしい）', 'persevere with your studies｜勉強をがんばり続ける');
W('imitate', '動', 'まねる', 'to copy the way someone acts or talks', 'imit（まねる）＋ate', 'imitate a teacher｜先生のまねをする');
W('plummet', '動', '急に下がる・急落する', 'to fall suddenly and quickly', 'plumb（おもり）→おもりのように落ちる', 'Prices plummeted.｜値段が急落した');
W('detain', '動', '（人を）引き止める・拘束する', 'to keep someone somewhere and not let them leave', 'de（はなれて）＋tain（保つ）', 'be detained by the police｜警察に拘束される');
W('compensate', '動', 'うめ合わせる・つぐなう', 'to give someone something because they lost or suffered something', 'com（いっしょに）＋pens（はかる・はらう）＋ate', 'compensate for the loss｜損失をうめ合わせる');
W('erode', '動', '（風や水が）少しずつけずる・むしばむ', 'to slowly wear something away', 'e（外へ）＋rode（かじる）', 'erode the coast｜海岸をけずる');
W('forfeit', '動', '（罰として）失う', 'to lose something because you broke a rule', '', 'forfeit the game｜不戦敗になる');

// ---------- 名詞 ----------
W('consensus', '名', '（みんなの）意見の一致・合意', 'agreement among everyone in a group', 'con（いっしょに）＋sens（感じる）', 'reach a consensus｜合意に達する');
W('deficit', '名', '赤字・不足', 'the amount by which something is less than what is needed', 'de（下へ）＋fic（作る）', 'a budget deficit｜財政赤字');
W('fatigue', '名', '（ひどい）つかれ・疲労', 'the feeling of being very tired', '', 'mental fatigue｜心のつかれ');
W('hazard', '名', '危険（なもの）', 'something that may cause harm', '', 'a health hazard｜健康に害をあたえるもの');
W('remedy', '名', '治療法・解決策', 'a cure for an illness, or a way to solve a problem', 're（ふたたび）＋med（治す）', 'a remedy for a cold｜かぜの治し方');
W('tribute', '名', '（感謝・尊敬の）しるし・賛辞', 'something done to show respect or thanks to someone', 'trib（あたえる）', 'pay tribute to ~｜〜に敬意を表す');
W('surplus', '名', 'あまり・余分', 'an amount that is more than is needed', 'sur（上に）＋plus（もっと多く）', 'a surplus of food｜食べ物のあまり');
W('verdict', '名', '評決・判定', 'a decision made by a jury or a judge', 'ver（本当）＋dict（言う）', 'reach a verdict｜評決を下す');
W('incentive', '名', 'やる気を起こさせるもの・ごほうび', 'something that encourages you to do something', '', 'an incentive to work harder｜もっとがんばる動機');
W('scrutiny', '名', 'くわしい調査・きびしい目', 'careful examination', '', 'under scrutiny｜きびしく調べられて');
W('obstacle', '名', 'じゃまなもの・障害', 'something that blocks your way', 'ob（前に）＋sta（立つ）', 'overcome an obstacle｜障害をのりこえる');
W('hypothesis', '名', '仮説（まだ証明されていない考え）', 'an idea that has not been proved yet', 'hypo（下に）＋thesis（置くもの）', 'test a hypothesis｜仮説をたしかめる');
W('precaution', '名', '用心・予防のための行動', 'something you do to prevent danger', 'pre（前に）＋caution（注意）', 'as a precaution｜念のため');
W('dispute', '名', '言い争い・もめごと', 'a serious argument', 'dis（はなれて）＋pute（考える）', 'a dispute over land｜土地をめぐるもめごと');
W('scarcity', '名', '不足・足りないこと', 'a situation in which there is not enough of something', 'scarce（足りない）＋ity（名詞にする）', 'scarcity of water｜水不足');
W('compliment', '名', 'ほめことば', 'something nice that you say about someone', '', 'pay ~ a compliment｜〜をほめる');
W('drawback', '名', '欠点・不利な点', 'a disadvantage; a bad point', 'draw（引く）＋back（うしろへ）→足を引っぱるもの', 'the main drawback｜いちばんの欠点');
W('outbreak', '名', '（病気・戦争などの）発生', 'the sudden start of something bad, such as a disease', 'out（外へ）＋break（やぶれる）', 'an outbreak of flu｜インフルエンザの発生');

// ---------- 形容詞 ----------
W('reluctant', '形', '気が進まない・しぶしぶの', 'not wanting to do something', '', 'be reluctant to do｜〜するのに気が進まない');
W('abundant', '形', 'たっぷりある・豊富な', 'existing in large amounts', 'ab（あふれて）＋und（波）', 'abundant resources｜豊富な資源');
W('fragile', '形', 'こわれやすい・もろい', 'easily broken or damaged', 'frag（こわれる）', 'fragile items｜こわれもの');
W('obsolete', '形', '時代おくれの・もう使われない', 'no longer used because something newer exists', '', 'become obsolete｜すたれる');
W('hostile', '形', '敵意のある・攻撃的な', 'very unfriendly and ready to fight', 'host（敵）', 'a hostile attitude｜敵意のある態度');
W('tedious', '形', '（長くて）退屈な・うんざりする', 'long and boring', '', 'a tedious task｜退屈な作業');
W('vigorous', '形', 'はげしい・元気いっぱいの', 'strong, active and full of energy', 'vigor（力）＋ous（〜な）', 'vigorous exercise｜はげしい運動');
W('transparent', '形', '透明な・かくしごとのない', 'clear enough to see through; open and honest', 'trans（通りぬけて）＋par（見える）＋ent', 'a transparent system｜わかりやすく公正な仕組み');
W('prominent', '形', '有名な・目立つ', 'famous and important; easy to see', 'pro（前に）＋min（つき出る）＋ent', 'a prominent artist｜有名な芸術家');
W('inevitable', '形', 'さけられない・必ず起こる', 'certain to happen', 'in（〜でない）＋evit（さける）＋able（できる）', 'an inevitable result｜さけられない結果');
W('meticulous', '形', 'とても注意深い・細かいところまでていねいな', 'paying careful attention to every detail', '', 'meticulous planning｜ていねいな計画');
W('vulnerable', '形', '弱い・（害を）受けやすい', 'easily hurt or harmed', 'vulner（きず）＋able（〜されうる）', 'be vulnerable to ~｜〜に弱い');
W('lenient', '形', 'あまい・寛大な（きびしくない）', 'not strict', 'len（やわらかい）＋ent', 'a lenient teacher｜あまい先生');

// ---------- 副詞 ----------
W('abruptly', '副', '突然・いきなり', 'suddenly and unexpectedly', 'ab（はなれて）＋rupt（こわれる）＋ly（〜に）', 'stop abruptly｜いきなり止まる');
W('deliberately', '副', 'わざと・意図的に', 'on purpose', 'de（すっかり）＋liber（はかる）＋ate＋ly', 'deliberately ignore ~｜わざと〜を無視する');
W('vaguely', '副', 'ぼんやりと', 'not clearly', 'vague（ぼんやりした）＋ly（〜に）', 'vaguely remember｜ぼんやりおぼえている');
W('unanimously', '副', '満場一致で（全員賛成で）', 'with everyone agreeing', 'un（＝uni 1つ）＋anim（心）＋ous＋ly', 'be passed unanimously｜全員一致で可決される');

// ---------- 句動詞 ----------
W('come up with', '句', '（アイデアを）思いつく', 'to think of an idea or a plan', 'up＝下から出てくる＋with＝手に入れる', 'come up with a plan｜計画を思いつく');
W('put up with', '句', '〜をがまんする', 'to accept something unpleasant without complaining', 'put up＝（いやなものを）上に置いたまま耐える', 'put up with the noise｜騒音をがまんする');
W('run out of', '句', '〜を使いきる・切らす', 'to have no more of something', 'out＝なくなる・最後まで', 'run out of time｜時間がなくなる');
W('look up to', '句', '〜を尊敬する', 'to respect and admire someone', 'up＝上を見上げる', 'look up to your parents｜親を尊敬する');
W('look down on', '句', '〜を見下す・ばかにする', 'to think that you are better than someone', 'down＝上から下を見る', 'look down on others｜人を見下す');
W('make up for', '句', '〜のうめ合わせをする', 'to do something good to balance something bad', 'make up＝足りない分を作って補う', 'make up for lost time｜失った時間を取りもどす');
W('carry out', '句', '〜を実行する・行う', 'to do a planned task', 'out＝最後までやりとげる', 'carry out a survey｜調査を行う');
W('turn down', '句', '〜を断る', 'to say no to an offer or a request', 'down＝下げる→ことわる', 'turn down an offer｜申し出を断る');
W('break out', '句', '（火事・戦争・病気が）急に起こる', 'to start suddenly (a fire, a war, a disease)', 'out＝外に飛び出してくる', 'A war broke out.｜戦争が起こった');
W('put off', '句', '〜を延期する・先のばしにする', 'to change something to a later time', 'off＝（今から）はなす', 'put off the meeting｜会議を延期する');
W('give in', '句', '（ついに）折れる・負けを認める', 'to finally agree after refusing', 'in＝相手の側に入る→降参', 'give in to pressure｜圧力に屈する');
W('figure out', '句', '〜を理解する・解き明かす', 'to understand or solve something', 'out＝答えを外に出す', 'figure out the answer｜答えを見つけ出す');
W('stand out', '句', '目立つ', 'to be very easy to notice', 'out＝外に飛び出す', 'stand out in a crowd｜人ごみの中で目立つ');
W('call off', '句', '〜を中止する', 'to cancel an event', 'off＝止まる・切れる', 'call off the game｜試合を中止する');
W('go through', '句', '（つらいことを）経験する', 'to experience something difficult', 'through＝はじめから終わりまで通りぬける', 'go through hard times｜苦しい時期を経験する');
W('bring about', '句', '〜を引き起こす・もたらす', 'to cause something to happen', 'about＝（身のまわりに）出現させる', 'bring about change｜変化をもたらす');
W('set up', '句', '〜を設立する・準備する', 'to start a club, business, etc.', 'up＝組み立てる', 'set up a company｜会社を立ち上げる');
W('rule out', '句', '〜を除外する・可能性をなくす', 'to decide that something is not possible', 'out＝外へ出す', 'rule out the possibility｜可能性を除外する');
W('take over', '句', '〜を引きつぐ', 'to take control of something from someone else', 'over＝向こう側からこちらへ移る', 'take over the business｜事業を引きつぐ');
W('lay off', '句', '〜を解雇する', 'to stop employing workers, usually because there is not enough work', 'off＝はなす', 'lay off workers｜従業員を解雇する');
