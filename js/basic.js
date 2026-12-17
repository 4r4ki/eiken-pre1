// 🌱 基礎レベル：2級の上のほう〜準1級の入り口の単語
// 準1級の単語の前の「足場」になる単語。準1級の文章や選択肢にもふつうに出てくる。
// words.js / words-more.js / questions.js / questions-more.js のあとに読みこむ。
(() => {
const qStart = VOCAB_QS.length;
const wStart = Object.keys(WORDS).length;

// ---------- 動詞 ----------
W('adapt', '動', '（新しい環境に）慣れる・合わせる', 'to change to fit a new situation', 'ad（〜へ）＋apt（ぴったり合う）', 'adapt to a new school｜新しい学校に慣れる');
X('adapt', 'apt は「ぴったり合う」。新しい場所に自分をぴったり合わせていく → 慣れる・適応する。adapt to ~ のセットで覚える。',
  'Animals must adapt to changes in their environment.', '動物は環境の変化に適応しなければならない。',
  'adaptation（適応）, adaptable（順応できる）', 'adjust, get used to', '', 'adopt（採用する・養子にする）とつづりが1文字ちがい！ a-dapt＝合わせる、a-dopt＝選びとる。');
W('approve', '動', '賛成する・（正式に）認める', 'to officially agree to something; to think something is good', 'ap（〜へ）＋prove（よいと示す）', 'approve of ~｜〜に賛成する');
X('approve', 'prove（証明する）の仲間。「これはよい」と証明済みのハンコを押す → 承認する。',
  'My parents approved of my plan to study abroad.', '両親は私の留学の計画に賛成してくれた。',
  'approval（承認・賛成）', 'agree to, accept', 'reject（却下する）, disapprove', '「〜をよいと思う」は approve of ~。「（正式に）認める」は approve ~（of なし）。');
W('assume', '動', '（確かめずに）思いこむ・〜だと考える', 'to think something is true without proof', 'as（〜へ）＋sume（取る）', 'assume that ~｜〜だと思いこむ');
X('assume', 'sume は「取る」（consume＝消費する）。確かめないまま「本当だ」と受け取ってしまう → 思いこむ。',
  'I assumed that the store was open, but it was closed.', '店は開いていると思いこんでいたが、閉まっていた。',
  'assumption（思いこみ・仮定）', 'suppose, presume', '', '準1級では「（責任や役目を）引き受ける」の意味も出る：assume responsibility。');
W('decline', '動', '減る・おとろえる／（ていねいに）断る', 'to become less; to politely say no', 'de（下へ）＋cline（かたむく）', 'decline an invitation｜招待を断る');
X('decline', 'cline は「かたむく」。グラフが下にかたむく → 減る。さそいに首を下にかたむける → 断る。',
  'The number of children in Japan is declining.', '日本の子どもの数は減っている。',
  'decline（名詞：減少）', 'decrease, refuse', 'increase（ふえる）, accept（受け入れる）', '「減る」と「断る」の2つの意味を両方おぼえよう。');
W('eliminate', '動', '取りのぞく・なくす', 'to completely remove something', 'e（外へ）＋limin（しきい・境目）＋ate', 'eliminate waste｜むだをなくす');
X('eliminate', 'limin は「しきい（入口の境目）」。しきいの外へ追い出す → 取りのぞく。スポーツで「敗退する」は be eliminated。',
  'We should eliminate plastic bags from our daily lives.', '毎日の生活からビニール袋をなくすべきだ。',
  'elimination（除去・敗退）', 'remove, get rid of', 'add（加える）', '');
W('enhance', '動', '（価値・力を）高める・よりよくする', 'to make something better or stronger', 'en（〜にする）＋hance（高い）', 'enhance the quality｜質を高める');
X('enhance', 'hance は「高い」。もっと高くする → 価値や力、見た目などを高める。',
  'Music can enhance your mood.', '音楽は気分を高めてくれる。',
  'enhancement（向上）', 'improve, increase', 'weaken（弱める）', '');
W('ensure', '動', '確実にする・必ず〜するようにする', 'to make certain that something happens', 'en（〜にする）＋sure（確かな）', 'ensure safety｜安全を確保する');
X('ensure', 'sure（確かな）に en（〜にする）がついて「確かにする」。ensure that ~ の形でよく出る。',
  'Please ensure that all the windows are closed.', '窓がすべて閉まっているか、必ず確認してください。',
  '', 'make sure, guarantee', '', 'make sure と同じ意味の、少しかたい言い方。');
W('estimate', '動', '見積もる・（だいたいの数を）推定する', 'to carefully guess a number or an amount', '', 'estimate the cost｜費用を見積もる');
X('estimate', '日本語の「見積もり」。正確には数えないで「だいたい〜くらい」と計算する。',
  'Experts estimate that the tower will take five years to build.', '専門家は、その塔の建設に5年かかると見積もっている。',
  'estimate（名詞：見積もり）, estimation', 'calculate, guess', '', '名詞の発音は「エスティメット」、動詞は「エスティメイト」。');
W('expand', '動', '広げる・広がる・拡大する', 'to become or make larger', 'ex（外へ）＋pand（広げる）', 'expand the business｜事業を広げる');
X('expand', 'pand は「広げる」。外へ外へと広がる → 拡大する。',
  'The city plans to expand the park.', '市は公園を広げる計画を立てている。',
  'expansion（拡大）', 'grow, enlarge', 'shrink（縮む）', '');
W('obtain', '動', '手に入れる', 'to get something, often with effort', 'ob（〜に向かって）＋tain（保つ）', 'obtain information｜情報を手に入れる');
X('obtain', 'tain は「保つ」（contain, maintain）。向かっていってつかみ、手の中に保つ → 手に入れる。get のかたい言い方。',
  'You need to obtain permission before using the room.', 'その部屋を使う前に許可をもらう必要がある。',
  '', 'get, acquire', 'lose（失う）', 'permission（許可）, information, data などとよく組む。');
W('preserve', '動', '保存する・（大切なものを）守る', 'to keep something safe from harm or change', 'pre（前もって）＋serve（守る）', 'preserve nature｜自然を守る');
X('preserve', 'serve は「守る・保つ」。前もって守っておく → 保存する。ジャムなどの「保存食」も preserves。',
  'We must preserve old buildings for future generations.', '未来の世代のために、古い建物を保存しなければならない。',
  'preservation（保存）', 'protect, conserve', 'destroy（こわす）', '');
W('pursue', '動', '（夢・目標を）追い求める', 'to try to get or achieve something over a long time', 'pur（前へ）＋sue（ついていく）', 'pursue a dream｜夢を追いかける');
X('pursue', 'sue は「ついていく・追う」。夢のあとを前へ前へと追いかける。',
  'She moved to Tokyo to pursue a career in music.', '彼女は音楽の道を追い求めて東京に引っこした。',
  'pursuit（追求）', 'chase, seek', 'give up（あきらめる）', '');
W('reveal', '動', '明らかにする・（秘密を）打ち明ける', 'to show or tell something that was hidden', 're（反対に）＋veal（ベール・おおい）', 'reveal a secret｜秘密を明かす');
X('reveal', 'veal は「ベール（おおい）」。ベールを取りのぞく → かくれていたものを明らかにする。',
  'The survey revealed that many students sleep too little.', 'その調査で、多くの生徒が睡眠不足であることが明らかになった。',
  'revelation（新事実）', 'show, disclose', 'conceal（かくす）, hide', '反対の conceal とセットで覚えよう。');
W('conceal', '動', 'かくす', 'to hide something', 'con（すっかり）＋ceal（おおう）', 'conceal the truth｜真実をかくす');
X('conceal', 'ceal は「おおう」。すっかりおおってかくす。反対の reveal（ベールを取る）とペア。',
  'He tried to conceal his disappointment.', '彼はがっかりした気持ちをかくそうとした。',
  '', 'hide', 'reveal（明らかにする）', 'hide のかたい言い方。');

// ---------- 名詞 ----------
W('ancestor', '名', '祖先・先祖', 'a family member who lived long before you', 'an（＝ante 前に）＋cest（行く）', 'our ancestors｜私たちの祖先');
X('ancestor', 'an（前に）＋cest（行く）＝自分より前を行った人たち → 先祖。',
  'Our ancestors lived by hunting and fishing.', '私たちの祖先は狩りと漁で暮らしていた。',
  'ancestry（家系）', 'forefather', 'descendant（子孫）', '反対の descendant（子孫）もいっしょに。');
W('capacity', '名', '収容力・容量／能力', 'the amount something can hold; the ability to do something', 'cap（取る・入れる）＋ity', 'seating capacity｜座席数');
X('capacity', 'cap は「取る・入れる」（capture＝つかまえる）。どれだけ中に取りこめるか → 容量・収容力・能力。',
  'The hall has a capacity of 1,000 people.', 'そのホールは1000人を収容できる。',
  '', 'ability, size', '', 'have a capacity of + 数 の形がよく出る。');
W('consequence', '名', '（行動の）結果・影響', 'a result of an action, often a bad one', 'con（いっしょに）＋sequ（あとに続く）', 'face the consequences｜結果を受け入れる');
X('consequence', 'sequ は「あとに続く」（sequel＝続編）。行動のあとについてくるもの → 結果。',
  'Think about the consequences before you act.', '行動する前に、その結果をよく考えなさい。',
  'consequently（その結果）', 'result, effect', 'cause（原因）', 'よくない結果に使うことが多い。');
W('convenience', '名', '便利さ・都合のよさ', 'the quality of being easy and useful', 'con（いっしょに）＋ven（来る）', 'for your convenience｜あなたの便利のために');
X('convenience', '「コンビニ」は convenience store（便利な店）の略！',
  'Online shopping offers great convenience.', 'ネットショッピングはとても便利だ。',
  'convenient（便利な）', 'ease, comfort', 'inconvenience（不便）', '');
W('debate', '名', '討論・議論', 'a discussion in which people give different opinions', '', 'a heated debate｜白熱した議論');
X('debate', '日本語の「ディベート」。賛成と反対に分かれて意見を言い合う。',
  'There is a lot of debate about using smartphones in schools.', '学校でのスマホの使用について、多くの議論がある。',
  '', 'discussion, argument', '', '動詞で「討論する」の意味もある。');
W('emphasis', '名', '強調・重視', 'special importance given to something', '', 'put emphasis on ~｜〜を重視する');
X('emphasis', '動詞 emphasize（強調する）の名詞。「ここが大事！」と強く言うこと。',
  'Our school puts emphasis on reading.', '私たちの学校は読書を重視している。',
  'emphasize（強調する）', 'stress, focus', '', 'put / place emphasis on ~ のセットで覚える。');
W('evidence', '名', '証拠', 'facts that show something is true', 'e（外に）＋vid（見える）', 'scientific evidence｜科学的な証拠');
X('evidence', 'vid は「見る」（video）。外からはっきり見えるもの → 証拠。',
  'There is no evidence that he stole the money.', '彼がお金をぬすんだという証拠はない。',
  'evident（明らかな）', 'proof', '', '数えられない名詞。an evidence や evidences とは言わない。');
W('phenomenon', '名', '現象（自然に起こる出来事）', 'something that happens, especially something unusual', '', 'a natural phenomenon｜自然現象');
X('phenomenon', '目に見えて起こる出来事。オーロラや虹は natural phenomena（自然現象）。',
  'Rainbows are a beautiful natural phenomenon.', '虹は美しい自然現象だ。',
  '', 'event, occurrence', '', '複数形は phenomena（-on が -a になる）。');
W('priority', '名', '優先（すること）', 'something that is more important than other things', 'prior（前の・先の）＋ity', 'top priority｜最優先');
X('priority', 'prior は「先の」。ほかより先にやること → 優先。',
  'Safety is our top priority.', '安全が最優先だ。',
  'prioritize（優先する）', '', '', 'top priority / first priority の形が多い。');
W('tendency', '名', '傾向・くせ', 'a habit of behaving in a certain way', 'tend（〜しがち）＋ency', 'have a tendency to do｜〜する傾向がある');
X('tendency', '動詞 tend to do（〜しがちだ）の名詞。',
  'Young people have a tendency to stay up late.', '若い人は夜ふかしをする傾向がある。',
  'tend（〜しがちだ）', 'habit, trend', '', 'have a tendency to do の形で覚える。');

// ---------- 形容詞 ----------
W('accurate', '形', '正確な', 'correct in every detail', 'ac（〜へ）＋cur（注意・世話）＋ate', 'accurate information｜正確な情報');
X('accurate', 'cur は「注意・世話」（care と同じ仲間）。注意をはらってていねいに作られた → 正確な。',
  'The weather forecast was accurate.', '天気予報は正確だった。',
  'accuracy（正確さ）', 'correct, exact', 'inaccurate（不正確な）', '');
W('ambitious', '形', '大きな目標をもった・野心的な', 'wanting very much to be successful', '', 'an ambitious plan｜大がかりな計画');
X('ambitious', '「少年よ、大志をいだけ」は英語で "Boys, be ambitious!"。',
  'She is an ambitious student who wants to become a doctor.', '彼女は医者をめざす、向上心の強い生徒だ。',
  'ambition（大志・野心）', 'determined', '', '人にも計画にも使う。');
W('brief', '形', '短い・簡潔な', 'short in time or words', '', 'a brief meeting｜短い打ち合わせ');
X('brief', '「ブリーフィング」＝短い打ち合わせ。',
  'Please give a brief explanation.', '手短に説明してください。',
  'briefly（手短に）', 'short', 'long, lengthy（長ったらしい）', 'in brief＝「要するに」。');
W('considerate', '形', '思いやりのある', 'kind and thinking about other people\'s feelings', 'consider（よく考える）＋ate', 'be considerate of others｜他人を思いやる');
X('considerate', 'consider（よく考える）＋ate。相手のことをよく考える → 思いやりのある。',
  'It was considerate of you to call me.', '電話をくれるなんて、思いやりがあるね。',
  '', 'kind, thoughtful', 'inconsiderate（思いやりのない）', 'considerable（かなりの）とまちがえないで！');
W('crucial', '形', 'きわめて重要な', 'extremely important', 'cruc（十字・分かれ道）', 'a crucial decision｜とても大事な決断');
X('crucial', 'cruc は「十字（クロス）」。十字の分かれ道でどちらに進むかは、とても大事 → 決定的に重要な。',
  'Sleep is crucial for growing children.', '成長期の子どもにとって、睡眠はきわめて重要だ。',
  '', 'vital, essential', 'unimportant', 'important より強い。');
W('efficient', '形', '効率のよい・むだのない', 'working well without wasting time or energy', 'ef（外へ）＋fic（作る）＋ent', 'an efficient way｜効率のよい方法');
X('efficient', 'fic は「作る」。むだなく外に作り出す → 効率がいい。',
  'LED lights are more efficient than old light bulbs.', 'LEDライトは古い電球より効率がいい。',
  'efficiency（効率）', '', 'inefficient（効率の悪い）', 'effective（効果がある）と区別しよう。');
W('flexible', '形', '柔軟な・融通がきく', 'able to change easily; able to bend', 'flex（曲げる）＋ible（〜できる）', 'flexible working hours｜自由がきく勤務時間');
X('flexible', 'flex は「曲げる」。ぐにゃっと曲げられる → やわらかい、予定や考えを変えられる。',
  'My schedule is flexible this week.', '今週は予定に融通がきく。',
  'flexibility（柔軟性）', 'adaptable', 'rigid（かたい・融通がきかない）', '');
W('rural', '形', 'いなかの・農村の', 'relating to the countryside', '', 'rural areas｜農村部');
X('rural', '反対の urban（都会の）とペアで覚える。',
  'Many rural areas have fewer young people than before.', '多くの農村部では、以前より若者が減っている。',
  '', 'country', 'urban（都会の）', 'rural areas / rural life の形がよく出る。');
W('temporary', '形', '一時的な・仮の', 'lasting only a short time', 'tempor（時）＋ary', 'a temporary job｜一時的な仕事');
X('temporary', 'tempo（テンポ）と同じ「時」。ある時の間だけ → 一時的な。',
  'This is only a temporary solution.', 'これは一時的な解決策にすぎない。',
  'temporarily（一時的に）', 'short-term', 'permanent（永久の）', '');
W('sufficient', '形', '十分な', 'enough', 'suf（下から）＋fic（作る）＋ent', 'sufficient time｜十分な時間');
X('sufficient', '下からしっかり作って、足りている → 十分な。enough のかたい言い方。',
  'We have sufficient food for three days.', '3日分の十分な食料がある。',
  '', 'enough, adequate', 'insufficient（不十分な）', '');

// ---------- 副詞 ----------
W('eventually', '副', '最終的に・ついに', 'in the end, after a long time', 'event（出来事）＋ually', 'eventually succeed｜最後には成功する');
X('eventually', 'いろいろな出来事（event）があって、最後には。',
  'After many tries, he eventually passed the test.', '何度も挑戦して、彼はついにテストに合格した。',
  '', 'finally, in the end', '', '「いつか」ではなく「（いろいろあって）最後には」。');
W('frequently', '副', 'よく・ひんぱんに', 'often', 'frequent（ひんぱんな）＋ly', 'frequently asked questions｜よくある質問');
X('frequently', 'ウェブサイトの「FAQ」は Frequently Asked Questions（よくある質問）の略！',
  'He frequently visits his grandparents.', '彼はよく祖父母を訪ねる。',
  'frequent（ひんぱんな）, frequency（ひんぱんさ）', 'often', 'rarely（めったに〜ない）', '');
W('gradually', '副', 'だんだんと・少しずつ', 'slowly over a period of time', 'grad（一段・一歩）＋ually', 'gradually improve｜だんだんよくなる');
X('gradually', 'grad は「一段・一歩」（grade＝学年、graduate＝卒業する）。一段ずつ → だんだん。',
  'The weather gradually became warmer.', '天気はだんだん暖かくなった。',
  'gradual（ゆるやかな）', 'little by little', 'suddenly（突然）', '');
W('immediately', '副', 'すぐに・ただちに', 'at once, without waiting', 'im（〜でない）＋medi（間）＋ate＋ly', 'reply immediately｜すぐに返事をする');
X('immediately', 'medi は「間」（medium＝中間）。間をおかない → すぐに。',
  'Please call me immediately if something happens.', '何かあったら、すぐに電話して。',
  'immediate（すぐの）', 'at once, right away', 'later（あとで）', '');

// ---------- 句動詞 ----------
W('get over', '句', '（病気・悲しみから）立ち直る', 'to recover from an illness or sadness', 'over＝のりこえる', 'get over a cold｜かぜが治る');
X('get over', '山を over（こえて）向こうへ get（行く）→ つらいことをのりこえる。',
  'It took her a long time to get over the loss of her dog.', '彼女が愛犬を失った悲しみから立ち直るには、長い時間がかかった。',
  '', 'recover from', '', '');
W('come across', '句', '偶然見つける・ばったり出会う', 'to find or meet by chance', 'across＝横切って', 'come across an old photo｜古い写真を偶然見つける');
X('come across', '道を across（横切って）来たら、ばったり出会う。',
  'I came across an interesting book at the library.', '図書館でおもしろい本を偶然見つけた。',
  '', 'run into, find by chance', '', '');
W('deal with', '句', '〜に対処する・取り組む', 'to take action to solve a problem', 'deal＝あつかう', 'deal with a problem｜問題に対処する');
X('deal with', 'deal（あつかう）＋with（〜といっしょに）→ 問題と向き合ってあつかう。',
  'The city must deal with the traffic problem.', '市は交通問題に対処しなければならない。',
  '', 'handle, cope with', '', '過去形は dealt with（デルト）。');
W('keep up with', '句', '〜に遅れずについていく', 'to stay at the same level or speed as someone or something', 'up＝同じ高さ', 'keep up with the class｜授業についていく');
X('keep up with', 'up（同じ高さ）を keep（保つ）→ おいていかれない。',
  "It's hard to keep up with the latest news.", '最新のニュースについていくのは大変だ。',
  '', '', 'fall behind（遅れる）', '');
W('point out', '句', '指摘する', 'to tell someone about something they did not notice', 'out＝外に出して見せる', 'point out a mistake｜まちがいを指摘する');
X('point out', '指でさして（point）、外に（out）はっきり見せる → 指摘する。',
  'My teacher pointed out a mistake in my essay.', '先生が私の作文のまちがいを指摘した。',
  '', 'indicate, mention', '', 'point out that ~ の形もよく出る。');
W('show up', '句', '（人が）現れる・来る', 'to arrive, especially when someone is waiting', 'up＝目の前に出てくる', 'show up late｜遅れて来る');
X('show up', '姿を show（見せて）up（目の前に出てくる）→ 現れる。',
  'Only five people showed up for the meeting.', '会議には5人しか来なかった。',
  '', 'arrive, turn up', '', '目的語をとらない。');

// ---------- 問題 ----------
V(81, '動詞', 'When Yuki moved to London, it took her a few months to ( ) to the new school system.', 'ロンドンに引っこしたとき、ユキが新しい学校の仕組みに（慣れる）のに数か月かかった。',
  ['adapt', 'approve', 'conceal', 'estimate'], 'to the new school system（新しい学校の仕組みに）と「数か月かかった」→「慣れる」。adapt to ~ のセット。');
WHY(81, ['「賛成する」は approve of ~ の形。学校の仕組みに賛成するのに何か月もかかる？', 'conceal（かくす）は目的語が必要。何をかくす？', '学校の仕組み「に」見積もる？意味が通らない。']);
V(82, '動詞', 'After a long debate, the city council finally ( ) the plan, so construction of the new library will begin next month.', '長い議論のあと、市議会はついにその計画を（承認した）ので、新しい図書館の工事が来月始まる。',
  ['approved', 'declined', 'concealed', 'assumed'], 'construction … will begin（工事が始まる）→ 計画は「認められた」。');
WHY(82, ['計画を「断った」なら、工事は始まらない。', '計画を「かくした」では、工事が始まる理由にならない。', '計画を「思いこんだ」？意味が通らない。']);
V(83, '動詞', 'Many people ( ) that the old man was poor because of his clothes, but he was actually a millionaire.', '多くの人は服装から、その老人はまずしいと（思いこんで）いたが、実は大金持ちだった。',
  ['assumed', 'revealed', 'obtained', 'preserved'], 'but he was actually …（でも実は）→ 本当はちがった＝確かめずに「思いこんだ」。');
WHY(83, ['「明らかにした」なら本当のことのはず。but actually（実は）と合わない。', '「〜ということを手に入れた」？ obtain that ~ の形はない。', '「〜ということを保存した」？意味が通らない。']);
V(84, '動詞', 'The number of visitors to the zoo has ( ) every year, so the zoo is trying new ideas to attract people.', '動物園の来場者数は毎年（減って）いるので、動物園は人を呼ぶための新しいアイデアを試している。',
  ['declined', 'expanded', 'ensured', 'pursued'], 'to attract people（人を集めるため）に新しい工夫 → 来場者は「減っている」。');
WHY(84, ['「ふえている」なら、新しい工夫をする理由にならない。', 'ensure（確実にする）は目的語が必要。', 'pursue（追い求める）は目的語が必要。意味も合わない。']);
V(85, '動詞', 'The new machine helps the factory ( ) mistakes, so all of its products are now perfect.', '新しい機械のおかげで工場はミスを（なくす）ことができ、今では製品がすべて完ぺきだ。',
  ['eliminate', 'enhance', 'conceal', 'adapt'], 'products are now perfect（完ぺき）→ ミスを「なくす」。');
WHY(85, ['ミスを「高める」？ perfect と逆。', 'ミスを「かくす」だけでは、製品は完ぺきにならない。', 'adapt は adapt to ~（〜に慣れる）の形。ミスに慣れる？']);
V(86, '動詞', 'Adding photos and charts can ( ) your presentation and make it easier to understand.', '写真やグラフを加えると、発表を（よりよく）して、わかりやすくすることができる。',
  ['enhance', 'conceal', 'decline', 'assume'], 'make it easier to understand（わかりやすくする）→ 発表を「よりよくする」。');
WHY(86, ['発表を「かくす」と、わかりやすくならない。', '発表を「断る・減らす」？意味が通らない。', '発表を「思いこむ」？意味が通らない。']);
V(87, '動詞', 'Teachers walk with the children to the station to ( ) that they get home safely.', '先生たちは、子どもたちが（必ず）安全に家に帰れる（ように）、駅までいっしょに歩く。',
  ['ensure', 'assume', 'approve', 'reveal'], 'that they get home safely（安全に帰れること）を「確実にする」ために付きそう。');
WHY(87, ['「安全に帰れると思いこむ」ためについていく？それならついていく必要がない。', 'approve that ~ の形はふつう使わない。意味も合わない。', '「安全に帰れることを明らかにする」？意味が通らない。']);
V(88, '動詞', 'Scientists ( ) that about 8 million kinds of living things exist on Earth, but nobody knows the exact number.', '科学者は、地球には約800万種の生き物がいると（推定して）いるが、正確な数はだれも知らない。',
  ['estimate', 'conceal', 'adapt', 'preserve'], 'about（約）＋ nobody knows the exact number（正確な数はわからない）→「見積もる・推定する」。');
WHY(88, ['科学者が数を「かくす」？ but nobody knows と合わない。', 'adapt that ~ の形はない。', 'preserve that ~ の形はない。']);
V(89, '動詞', 'The small bakery became so popular that the owner decided to ( ) the shop and hire more workers.', 'その小さなパン屋はとても人気が出たので、店主は店を（広げて）、もっと人をやとうことにした。',
  ['expand', 'conceal', 'decline', 'eliminate'], 'popular（人気）＋ hire more workers（人をふやす）→ 店を「広げる」。');
WHY(89, ['店を「かくす」？人気になったことと合わない。', '店を「断る」？意味が通らない。', '店を「なくす」は、人をふやすことと逆。']);
V(90, '動詞', 'To enter the building, visitors must first ( ) a pass from the front desk.', '建物に入るには、訪問者はまず受付で入館証を（もらわ）なければならない。',
  ['obtain', 'conceal', 'eliminate', 'estimate'], 'a pass from the front desk（受付から入館証を）→「手に入れる」。');
WHY(90, ['入館証を「かくす」と中に入れない。', '入館証を「なくす」と中に入れない。', '入館証を「見積もる」？意味が通らない。']);
V(91, '動詞', 'The town is working hard to ( ) its traditional festival so that children can enjoy it in the future.', '町は、子どもたちが将来も楽しめるように、伝統的な祭りを（守る）ために努力している。',
  ['preserve', 'eliminate', 'conceal', 'decline'], 'so that children can enjoy it in the future（将来も楽しめるように）→「守る・保存する」。');
WHY(91, ['祭りを「なくす」と、将来楽しめない。逆。', '祭りを「かくす」？意味が通らない。', '祭りを「断る・減らす」？逆。']);
V(92, '動詞', 'After graduating from high school, Mark went to Italy to ( ) his dream of becoming a chef.', '高校を卒業したあと、マークは料理人になる夢を（追いかけて）イタリアに行った。',
  ['pursue', 'conceal', 'estimate', 'eliminate'], 'his dream（夢）を「追い求める」。pursue a dream はセット。');
WHY(92, ['夢を「かくす」ためにイタリアへ？意味が通らない。', '夢を「見積もる」？意味が通らない。', '夢を「なくす」ためにイタリアへ？逆。']);
V(93, '動詞', 'The actor ( ) in an interview that he had been very shy as a child.', 'その俳優は、子どものころはとても内気だったと、インタビューで（明かした）。',
  ['revealed', 'concealed', 'obtained', 'expanded'], 'in an interview（インタビューで）話した → 知られていなかったことを「明らかにした」。');
WHY(93, ['インタビューで話したのに「かくした」？逆。', 'obtain that ~ の形はない。', 'expand that ~ の形はない。']);
V(94, '動詞', 'Kate tried to ( ) her tears, but her friends noticed that she was sad.', 'ケイトはなみだを（かくそう）としたが、友だちは彼女が悲しんでいることに気づいた。',
  ['conceal', 'reveal', 'approve', 'expand'], 'tried to …, but … noticed（〜しようとしたが、気づかれた）→「かくそう」とした。');
WHY(94, ['なみだを「見せよう」としたなら、気づかれても but（でも）にならない。', 'なみだに「賛成する」？意味が通らない。', 'なみだを「広げる」？意味が通らない。']);

V(95, '名詞', "According to the legend, the family's ( ) came to this island from China about 500 years ago.", '言い伝えによると、その一家の（祖先）は約500年前に中国からこの島に来た。',
  ['ancestors|ancestor', 'tendencies|tendency', 'phenomena|phenomenon', 'priorities|priority'], "the family's（一家の）＋ 500 years ago（500年前）→「先祖」。");
WHY(95, ['一家の「傾向」が島に来た？意味が通らない。', '一家の「現象」が島に来た？意味が通らない。', '一家の「優先事項」が島に来た？意味が通らない。']);
V(96, '名詞', 'The new stadium has a ( ) of 40,000, so it can hold many more fans than the old one.', '新しい競技場は（収容人数）が4万人なので、古い競技場よりずっと多くのファンが入れる。',
  ['capacity', 'debate', 'tendency', 'convenience'], '40,000（4万）＋ hold many more fans（もっと多くのファンが入る）→「収容力」。');
WHY(96, ['4万の「議論」？意味が通らない。', '4万の「傾向」？意味が通らない。', '4万の「便利さ」？意味が通らない。']);
V(97, '名詞', "If you don't study for the test, you will have to accept the ( ).", 'テスト勉強をしないなら、その（結果）を受け入れなければならないよ。',
  ['consequences|consequence', 'ancestors|ancestor', 'phenomena|phenomenon', 'debates|debate'], '勉強しない → 悪い点 →「結果」を受け入れる。accept / face the consequences。');
WHY(97, ['「祖先」を受け入れる？意味が通らない。', '「現象」を受け入れる？不自然。', '「議論」を受け入れる？勉強しないことと合わない。']);
V(98, '名詞', "For customers' ( ), the store is open 24 hours a day.", 'お客さんの（便利）のために、その店は24時間開いている。',
  ['convenience', 'evidence', 'ancestor', 'emphasis'], 'open 24 hours（24時間営業）→ お客さんにとって「便利」。コンビニ＝convenience store！');
WHY(98, ['お客さんの「証拠」のために24時間営業？意味が通らない。', 'お客さんの「祖先」のために？意味が通らない。', 'お客さんの「強調」のために？意味が通らない。']);
V(99, '名詞', 'There was a long ( ) in class about whether school uniforms are necessary.', '制服が必要かどうかについて、授業で長い（話し合い）があった。',
  ['debate', 'capacity', 'phenomenon', 'convenience'], 'about whether ~ is necessary（〜が必要かどうか）→ 意見を言い合う「討論」。');
WHY(99, ['授業で長い「収容力」？意味が通らない。', '授業で長い「現象」？意味が通らない。', '授業で長い「便利さ」？意味が通らない。']);
V(100, '名詞', 'This school puts special ( ) on English, so students have English lessons every day.', 'この学校は英語をとくに（重視して）いるので、生徒は毎日英語の授業がある。',
  ['emphasis', 'evidence', 'ancestor', 'capacity'], 'put emphasis on ~＝「〜を重視する」のセット。毎日授業がある理由。');
WHY(100, ['英語に「証拠」を置く？意味が通らない。', '英語に「祖先」を置く？意味が通らない。', '英語に「収容力」を置く？意味が通らない。']);
V(101, '名詞', 'The police found ( ) that the man had been in the house, such as his fingerprints.', '警察は、その男が家の中にいたという（証拠）を見つけた。たとえば指紋だ。',
  ['evidence', 'convenience', 'priority', 'tendency'], 'such as his fingerprints（たとえば指紋）→「証拠」。');
WHY(101, ['男が家にいたという「便利さ」？意味が通らない。', '男が家にいたという「優先」？意味が通らない。', '指紋は「傾向」ではない。']);
V(102, '名詞', 'The northern lights are a natural ( ) that can be seen in places near the North Pole.', 'オーロラは、北極に近い場所で見られる自然（現象）だ。',
  ['phenomenon', 'priority', 'debate', 'ancestor'], 'natural（自然の）＋ can be seen（見られる）→「自然現象」。');
WHY(102, ['オーロラは「優先事項」ではない。', 'オーロラは「議論」ではない。', 'オーロラは「祖先」ではない。']);
V(103, '名詞', 'For Ms. Kato, her family is always the top ( ), so she never works on weekends.', '加藤さんにとって家族はいつも（最優先）なので、週末は決して働かない。',
  ['priority', 'phenomenon', 'capacity', 'evidence'], 'top priority＝「最優先」。週末に働かない理由。');
WHY(103, ['家族がいちばんの「現象」？意味が通らない。', '家族がいちばんの「収容力」？意味が通らない。', '家族がいちばんの「証拠」？意味が通らない。']);
V(104, '名詞', 'Tom has a ( ) to talk too fast when he is nervous.', 'トムには緊張すると早口になる（くせ）がある。',
  ['tendency', 'convenience', 'evidence', 'ancestor'], 'have a tendency to do＝「〜する傾向・くせがある」。when he is nervous（緊張すると）いつもそうなる。');
WHY(104, ['早口になる「便利さ」？意味が通らない。', '早口になる「証拠」がある？ to do と合わない。', '早口になる「祖先」？意味が通らない。']);

V(105, '形容詞', 'Please check the numbers again. The report must be completely ( ).', '数字をもう一度確認してください。報告書は完全に（正確で）なければなりません。',
  ['accurate', 'rural', 'ambitious', 'temporary'], 'check the numbers again（数字を再確認）→ まちがいがない＝「正確な」。');
WHY(105, ['報告書が「いなかの」？意味が通らない。', '報告書が「大きな目標をもった」？数字の確認と合わない。', '「一時的な」報告書？数字の確認と合わない。']);
V(106, '形容詞', 'Ken is very ( ). He wants to start his own company before he turns 25.', 'ケンはとても（向上心が強い）。25歳になる前に自分の会社を作りたいと思っている。',
  ['ambitious', 'brief', 'rural', 'accurate'], '25歳前に起業したい → 大きな目標をもった＝「野心的な」。');
WHY(106, ['ケンが「短い」？意味が通らない。', 'ケンが「いなかの」？意味が通らない。', 'ケンが「正確」？会社を作りたいことと合わない。']);
V(107, '形容詞', "The principal's speech was ( ), so the students did not get bored.", '校長先生の話は（短かった）ので、生徒たちはあきなかった。',
  ['brief', 'crucial', 'rural', 'ambitious'], 'did not get bored（あきなかった）理由 →「短い」。');
WHY(107, ['「とても重要な」話だから、あきなかった？理由として弱い。あきない理由は「短さ」。', '「いなかの」話？意味が通らない。', '「野心的な」話？あきなかった理由にならない。']);
V(108, '形容詞', 'It was very ( ) of Amy to bring an umbrella for her friend who had forgotten one.', 'かさを忘れた友だちのためにかさを持ってくるなんて、エイミーはとても（思いやりがある）。',
  ['considerate', 'temporary', 'rural', 'efficient'], 'It is ~ of 人 to do（〜するなんて人は…だ）＋友だちのためのかさ →「思いやりがある」。');
WHY(108, ['エイミーが「一時的」？意味が通らない。', 'エイミーが「いなかの」？意味が通らない。', 'エイミーが「効率がいい」？友だちへの親切と合わない。']);
V(109, '形容詞', 'Getting enough water is ( ) for runners on hot days, so they should drink often.', '暑い日のランナーにとって、水を十分にとることは（とても重要な）ので、こまめに飲むべきだ。',
  ['crucial', 'brief', 'rural', 'temporary'], 'should drink often（こまめに飲むべき）理由 → 水は「きわめて重要」。');
WHY(109, ['水をとることが「短い」？意味が通らない。', '水をとることが「いなかの」？意味が通らない。', '水をとることが「一時的」？こまめに飲む理由にならない。']);
V(110, '形容詞', 'Taking the train is the most ( ) way to get to the airport because it is fast and cheap.', '速くて安いので、電車で行くのが空港へのいちばん（効率のよい）方法だ。',
  ['efficient', 'considerate', 'ambitious', 'rural'], 'fast and cheap（速くて安い）→ むだがない＝「効率がいい」。');
WHY(110, ['「思いやりのある」行き方？意味が通らない。', '「野心的な」行き方？意味が通らない。', '「いなかの」行き方？速くて安い理由にならない。']);
V(111, '形容詞', "My mother's job is ( ), so she can sometimes work from home.", '母の仕事は（融通がきく）ので、ときどき家で仕事ができる。',
  ['flexible', 'accurate', 'ambitious', 'rural'], 'can sometimes work from home（ときどき在宅で働ける）→ 自由がきく＝「柔軟な」。');
WHY(111, ['仕事が「正確」だから家で働ける？つながらない。', '仕事が「野心的」だから家で働ける？つながらない。', '仕事が「いなかの」？意味が通らない。']);
V(112, '形容詞', 'Life in ( ) areas is quiet, but there are not many shops or hospitals.', '（いなかの）地域の生活は静かだが、店や病院が少ない。',
  ['rural', 'efficient', 'crucial', 'considerate'], 'quiet（静か）＋ not many shops（店が少ない）→「いなかの」。rural areas はセット。');
WHY(112, ['「効率のよい」地域？店が少ないことと合わない。', '「とても重要な」地域？意味が通らない。', '「思いやりのある」地域？意味が通らない。']);
V(113, '形容詞', 'The old bridge is closed, so please use the ( ) bridge until the new one is finished.', '古い橋は通行止めなので、新しい橋ができるまで（仮の）橋を使ってください。',
  ['temporary', 'ambitious', 'considerate', 'accurate'], 'until the new one is finished（新しい橋ができるまで）だけ → 一時的な＝「仮の」。');
WHY(113, ['「野心的な」橋？意味が通らない。', '「思いやりのある」橋？意味が通らない。', '「正確な」橋？意味が通らない。']);
V(114, '形容詞', 'There was not ( ) time to finish the test, so many students left some questions blank.', 'テストを終えるのに（十分な）時間がなかったので、多くの生徒がいくつかの問題を空らんのまま出した。',
  ['sufficient', 'rural', 'ambitious', 'considerate'], 'left some questions blank（空らんで出した）→ 時間が「十分」ではなかった。');
WHY(114, ['「いなかの」時間？意味が通らない。', '「野心的な」時間？意味が通らない。', '「思いやりのある」時間？意味が通らない。']);

V(115, '副詞', 'Lucy failed her driving test three times, but she ( ) passed on her fourth try.', 'ルーシーは運転免許の試験に3回落ちたが、4回目で（ついに）合格した。',
  ['eventually', 'frequently', 'immediately', 'gradually'], '3回落ちた → but → 4回目で合格 →「（いろいろあって）最後には」。');
WHY(115, ['「よく」合格した？合格は1回のこと。', '「すぐに」合格した？3回落ちたことと合わない。', '「だんだん」合格した？合格は少しずつするものではない。']);
V(116, '副詞', 'Because he ( ) forgets his homework, his teacher gave him a special notebook.', '彼は（よく）宿題を忘れるので、先生が特別なノートをくれた。',
  ['frequently', 'eventually', 'gradually', 'immediately'], 'special notebook（特別なノート）をもらった理由 → 何度も忘れる＝「よく」。');
WHY(116, ['「最後には」忘れる？特別なノートの理由にならない。', '「だんだん」忘れる？意味が通らない。', '「すぐに」忘れる？ノートをもらうほどの理由は「何度も」。']);
V(117, '副詞', 'As spring came, the ice on the lake ( ) became thinner day by day.', '春が来ると、湖の氷は日に日に（だんだん）うすくなった。',
  ['gradually', 'frequently', 'immediately', 'eventually'], 'day by day（日に日に）→ 少しずつ変わる＝「だんだん」。');
WHY(117, ['「よく」うすくなった？ day by day と合わない。', '「すぐに」うすくなった？ day by day（日に日に）と逆。', 'eventually は「最後に1回」起きること。day by day と合うのは「だんだん」。']);
V(118, '副詞', 'When the fire alarm rang, everyone left the building ( ).', '火災報知器が鳴ると、全員が（すぐに）建物から出た。',
  ['immediately', 'gradually', 'frequently', 'eventually'], 'fire alarm（火災報知器）が鳴ったら →「すぐに」逃げる。');
WHY(118, ['火事のときに「だんだん」出る？危ない。', '「よく」建物から出た？1回の出来事と合わない。', '「最後には」出た？火災報知器のあとの行動として合わない。']);

V(119, '句動詞', 'It took Ben two weeks to ( ) his cold.', 'ベンがかぜから（治る）のに2週間かかった。',
  ['get over', 'point out', 'show up', 'keep up with'], 'his cold（かぜ）＋ two weeks（2週間）→ かぜを「のりこえる」＝治る。');
WHY(119, ['かぜを「指摘する」のに2週間？意味が通らない。', 'show up（現れる）は目的語をとれない。', 'かぜに「遅れずについていく」？意味が通らない。']);
V(120, '句動詞', 'While cleaning my room, I ( ) some old letters from my grandmother.', '部屋をそうじしていたら、祖母からの古い手紙を（偶然見つけた）。',
  ['came across|come across', 'pointed out|point out', 'showed up|show up', 'got over|get over'], 'While cleaning（そうじしている間に）→ さがしていないのに「偶然見つけた」。');
WHY(120, ['手紙を「指摘した」？意味が通らない。', 'show up（現れる）は目的語をとれない。', '手紙から「立ち直った」？意味が通らない。']);
V(121, '句動詞', 'The new manager must ( ) many complaints from customers.', '新しい店長は、お客さんからのたくさんの苦情に（対処し）なければならない。',
  ['deal with', 'show up', 'get over', 'keep up with'], 'complaints（苦情）は問題 → 問題に「対処する」。');
WHY(121, ['show up（現れる）は目的語をとれない。', '苦情から「立ち直る」？ must（〜しなければならない）と合わない。', '苦情に「遅れずについていく」？意味が通らない。']);
V(122, '句動詞', 'Jake reads the newspaper every morning to ( ) world news.', 'ジェイクは世界のニュースに（ついていく）ために、毎朝新聞を読んでいる。',
  ['keep up with', 'show up', 'get over', 'deal with'], 'every morning（毎朝）読む → おいていかれないように「ついていく」。');
WHY(122, ['show up（現れる）は目的語をとれない。', '世界のニュースから「立ち直る」？意味が通らない。', '世界のニュースに「対処する」ために新聞を読む？不自然。']);
V(123, '句動詞', 'My friend ( ) that I had put my shirt on backward.', '友だちが、シャツが後ろ前になっていると（教えてくれた）。',
  ['pointed out|point out', 'came across|come across', 'showed up|show up', 'got over|get over'], 'that 以下（シャツが後ろ前）を、気づいていない私に「指摘した」。');
WHY(123, ['come across that ~ の形はない。', 'show up（現れる）は目的語や that をとれない。', 'get over that ~ の形はない。']);
V(124, '句動詞', 'We waited for an hour, but Sam never ( ).', '1時間待ったが、サムは（来）なかった。',
  ['showed up|show up', 'pointed out|point out', 'dealt with|deal with', 'came across|come across'], 'waited for an hour（1時間待った）＋ never → 結局「来なかった」。');
WHY(124, ['point out は目的語が必要。何を指摘した？', 'deal with は目的語が必要。何に対処した？', 'come across は目的語が必要。何を見つけた？']);

// 基礎レベルの印をつける
VOCAB_QS.slice(qStart).forEach(q => { q.lv = 1; });
Object.keys(WORDS).slice(wStart).forEach(k => { WORDS[k].lv = 1; });
})();
