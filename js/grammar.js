// 文法ユニット
// 「耳で知っている英語」に名前をつけて、ルールとして使えるようにする。
// qs の種類
//   choice: 4択（opts の最初が正解）
//   judge : 文が正しいか判定（ok=true/false。false のとき fix に正しい文）
const GRAMMAR = [
  {
    id: 'g1', title: '時のルール：現在完了と過去完了', icon: '⏳',
    why: '長文では「いつのことか」を正しく追えると、内容一致問題で引っかけにだまされにくくなります。英作文でもよく使います。',
    feel: '「I have lived here since I was born」と「I lived here」。耳ではちがいがわかるのに、説明はむずかしい…。その感覚に名前をつけます。',
    rules: [
      { h: 'have＋過去分詞＝「過去から今までつながっている」', b: '<b>I have lived</b> in Tokyo <b>since</b> 2020.（2020年から今もずっと住んでいる）<br>過去と「今」が線でつながっているイメージ。' },
      { h: '過去形＝「過去の1点で終わっている」', b: '<b>I lived</b> in Tokyo <b>in</b> 2020.（2020年に住んでいた。今はちがう）<br>yesterday, last year, ~ ago など「はっきりした過去」があると現在完了は使えない。' },
      { h: 'had＋過去分詞＝「過去のある時点より、もっと前」', b: 'When I got to the station, the train <b>had</b> already <b>left</b>.<br>（駅に着いたとき → それより前に電車は出ていた）' },
      { h: 'have been ～ing＝「ずっと〜し続けている」', b: 'She <b>has been studying</b> for three hours.（3時間ずっと勉強している）' },
    ],
    qs: [
      { t: 'choice', q: 'I ( ) in this town since I was born.', ja: '私は生まれてからずっとこの町に住んでいる。', opts: ['have lived', 'am living', 'lived', 'will live'], exp: 'since（〜から今まで）があるので「今までつながっている」→ have lived。' },
      { t: 'choice', q: 'By the time we arrived at the station, the train ( ).', ja: '私たちが駅に着いたときには、電車はもう出てしまっていた。', opts: ['had already left', 'has already left', 'already leaves', 'is leaving'], exp: '「着いた（過去）」よりもっと前に出発 → had＋過去分詞（過去完了）。' },
      { t: 'judge', s: 'I have visited Kyoto last year.', ok: false, fix: 'I visited Kyoto last year.', exp: 'last year（はっきりした過去）があるときは、現在完了ではなく過去形。' },
      { t: 'judge', s: 'She has been practicing the piano since this morning.', ok: true, exp: '朝から今までずっと練習している → have been ～ing でOK。' },
      { t: 'choice', q: 'Ken ( ) to Canada three times so far, so he knows a lot about the country.', ja: 'ケンは今までにカナダに3回行ったことがあるので、その国にくわしい。', opts: ['has been', 'went', 'is going', 'goes'], exp: 'so far（今までに）＋3回（経験）→ 現在完了。has been to ~ は「〜に行ったことがある」。' },
    ],
  },
  {
    id: 'g2', title: 'もしも…のルール：仮定法', icon: '🌈',
    why: '準1級の英作文（意見を書く問題）や長文で「もし〜なら」という仮の話がよく出ます。過去形なのに「今」の話、というところがポイント。',
    feel: '「If I were you…」は聞いたことがあるはず。I なのに were？ それは「本当じゃない話」のサインです。',
    rules: [
      { h: '今の話なのに、1つ過去にずらす＝「本当はちがう」', b: '<b>If I were</b> a bird, I <b>could</b> fly.（鳥じゃないけど、もし鳥なら飛べるのに）<br>be動詞はふつう主語に関係なく <b>were</b>。' },
      { h: '過去の話は、had＋過去分詞にずらす', b: '<b>If</b> I <b>had known</b>, I <b>would have helped</b> you.（知っていたら手伝ったのに。実際は知らなかった）' },
      { h: 'I wish ～＝「〜だったらいいのに」', b: 'I wish I <b>could</b> speak French.（話せたらいいのに＝今は話せない）' },
      { h: 'without ～ / but for ～＝「〜がなければ」', b: '<b>Without</b> your help, I <b>couldn\'t have finished</b> it.（あなたの助けがなかったら終わらなかった）' },
    ],
    qs: [
      { t: 'choice', q: 'If I ( ) a bird, I could fly to you right now.', ja: 'もし私が鳥なら、今すぐあなたのところに飛んでいけるのに。', opts: ['were', 'am', 'will be', 'have been'], exp: '「今」鳥ではない → 仮定法過去。be動詞は were。' },
      { t: 'choice', q: 'If she had left home earlier, she ( ) the bus.', ja: 'もっと早く家を出ていたら、彼女はバスに間に合っただろう。', opts: ['would have caught', 'will catch', 'catches', 'had caught'], exp: 'If 〜 had left（過去の仮定）とセットになるのは would have＋過去分詞。' },
      { t: 'choice', q: 'I wish I ( ) play the guitar as well as you.', ja: 'あなたみたいにギターが上手にひけたらいいのに。', opts: ['could', 'can', 'will', 'am'], exp: 'I wish のあとは「1つ過去」にずらす → can ではなく could。' },
      { t: 'judge', s: 'If I would have known about the party, I would have gone.', ok: false, fix: 'If I had known about the party, I would have gone.', exp: 'If のほうには would を入れない。過去の仮定は If ＋ had＋過去分詞。' },
      { t: 'choice', q: '( ) your advice, I could not have won the speech contest.', ja: 'あなたのアドバイスがなかったら、スピーチコンテストで優勝できなかったでしょう。', opts: ['Without', 'Unless', 'Although', 'Because'], exp: 'あとが名詞（your advice）で「〜がなければ」→ Without。Unless のあとは文（主語＋動詞）。' },
    ],
  },
  {
    id: 'g3', title: '説明をつけたすルール：関係詞', icon: '🔗',
    why: '準1級の長文は1文が長く、関係詞で説明がどんどんつながります。「どこからどこまでが説明か」がわかると読むスピードが上がります。',
    feel: '「the man who lives next door」のように、名詞のうしろに説明をくっつける形。自然に使えている人も多いですが、what や前置詞＋which で迷いやすいです。',
    rules: [
      { h: 'who / which / that＝名詞のうしろに説明をつなぐ', b: 'I have a friend <b>who</b> lives in Paris.（人 → who）<br>This is the book <b>which</b> I bought.（もの → which）' },
      { h: 'whose＝「その人の〜」', b: 'I have a friend <b>whose</b> father is a pilot.（その友だちのお父さんがパイロット）' },
      { h: 'what＝「〜すること・もの」（前に名詞がいらない）', b: '<b>What</b> I want is a new bike.（私がほしいもの＝新しい自転車）<br>✕ the thing what … （what は the thing which の2つ分の働き）' },
      { h: '前置詞＋which ＝ where / when と同じはたらき', b: 'This is the house <b>in which</b> I was born.＝This is the house <b>where</b> I was born.' },
    ],
    qs: [
      { t: 'choice', q: 'This is the house ( ) my grandfather was born.', ja: 'これは祖父が生まれた家です。', opts: ['in which', 'which', 'what', 'whose'], exp: '「その家<b>で</b>生まれた」→ in which（＝where）。which だけだと in がたりない。' },
      { t: 'choice', q: '( ) surprised me most was his calm voice.', ja: '私をいちばんおどろかせたのは、彼の落ちついた声だった。', opts: ['What', 'That', 'Which', 'It'], exp: '前に名詞がなく「〜すること・もの」→ What。' },
      { t: 'choice', q: 'I have a friend ( ) father works as a pilot.', ja: '私にはお父さんがパイロットとして働いている友だちがいる。', opts: ['whose', 'who', 'which', 'what'], exp: '「その友だちの父」→ 持ち主を表す whose。' },
      { t: 'judge', s: 'The book what I read yesterday was very interesting.', ok: false, fix: 'The book which (that) I read yesterday was very interesting.', exp: '前に名詞（The book）があるときは what ではなく which / that。' },
      { t: 'judge', s: 'The girl who is talking to Ms. Brown is my cousin.', ok: true, exp: '人（The girl）に who で説明をつけている。正しい文。' },
    ],
  },
  {
    id: 'g4', title: '～ing と ～ed で文をつなぐ：分詞・分詞構文', icon: '🎬',
    why: '長文の書き出しによく出る形です（Founded in 1900, the company…）。主語がだれか見つけられると、文の意味を取りちがえません。',
    feel: '「Seen from the sky, …」「Walking down the street, …」。文の最初の ～ing / ～ed は、うしろの主語の説明です。',
    rules: [
      { h: '～ing＝「（自分が）〜している」、～ed（過去分詞）＝「〜される」', b: 'the man <b>standing</b> there（そこに立っている男）<br>a letter <b>written</b> in English（英語で書かれた手紙）' },
      { h: '文頭の ～ing / ～ed は、カンマのうしろの主語のこと', b: '<b>Seen</b> from the plane, <u>the city</u> looked tiny.（飛行機から<b>見られると</b>、町は小さく見えた）<br>町は「見られる」側 → Seen。' },
      { h: '主語がちがうとおかしな文になる', b: '✕ Walking along the beach, <u>a shell</u> was found.（貝が歩いている？）<br>○ Walking along the beach, <u>I</u> found a shell.' },
    ],
    qs: [
      { t: 'choice', q: '( ) from the top of the mountain, the town looked very small.', ja: '山の頂上から見ると、町はとても小さく見えた。', opts: ['Seen', 'Seeing', 'To see', 'Saw'], exp: '主語 the town は「見られる」側 → 過去分詞 Seen。' },
      { t: 'choice', q: 'The man ( ) next to Emma is her uncle.', ja: 'エマのとなりに立っている男の人は彼女のおじさんだ。', opts: ['standing', 'stood', 'stands', 'to stand'], exp: '男の人が「立っている」→ standing が The man を説明。' },
      { t: 'choice', q: '( ) very tired, I went to bed early.', ja: 'とてもつかれていたので、私は早く寝た。', opts: ['Feeling', 'Felt', 'To feel', 'Feel'], exp: '主語 I が「つかれを感じている」→ Feeling（〜なので）。' },
      { t: 'judge', s: 'Walking along the beach, a beautiful shell was found.', ok: false, fix: 'Walking along the beach, I found a beautiful shell.', exp: '歩いているのは貝ではなく「私」。文頭の ～ing の主語＝カンマのあとの主語でなければならない。' },
      { t: 'choice', q: 'The company, ( ) in 1950, now has offices in 20 countries.', ja: '1950年に設立されたその会社は、今では20か国に事務所がある。', opts: ['founded', 'founding', 'to found', 'founds'], exp: '会社は「設立される」側 → 過去分詞 founded。長文の書き出しに多い形。' },
    ],
  },
  {
    id: 'g5', title: 'to ～ と ～ing の使い分け', icon: '🔀',
    why: '英作文でまちがえやすく、減点されやすいポイント。動詞ごとに「くせ」があります。',
    feel: '「I enjoy to swim」は変だと感じるはず。その「変」の理由はこうです。',
    rules: [
      { h: 'to ～＝これから先のこと（未来・目的）', b: 'want / decide / hope / plan / promise <b>to do</b><br>I decided <b>to study</b> abroad.' },
      { h: '～ing＝すでにやっていること・ふだんのこと', b: 'enjoy / finish / avoid / mind / give up <b>doing</b><br>I enjoy <b>listening</b> to music.' },
      { h: '両方とれるが意味が変わる動詞', b: 'remember <b>to lock</b>（これから忘れずにかぎをかける）<br>remember <b>locking</b>（かぎをかけたことをおぼえている）<br>forget / stop / try も同じ考え方。' },
      { h: '前置詞の to のあとは ～ing', b: 'look forward to <b>seeing</b> you / be used to <b>getting up</b> early' },
    ],
    qs: [
      { t: 'choice', q: 'I really enjoy ( ) to podcasts on the train.', ja: '電車でポッドキャストを聞くのがとても楽しい。', opts: ['listening', 'to listen', 'listen', 'listened'], exp: 'enjoy のあとは ～ing。' },
      { t: 'choice', q: "Don't forget ( ) the door when you leave.", ja: '出かけるときにドアのかぎをかけるのを忘れないで。', opts: ['to lock', 'locking', 'lock', 'locked'], exp: 'これから先にやること → forget to do。' },
      { t: 'choice', q: 'I remember ( ) this song when I was little.', ja: '小さいころにこの歌を聞いたのをおぼえている。', opts: ['hearing', 'to hear', 'hear', 'heard'], exp: '過去にしたことをおぼえている → remember doing。' },
      { t: 'judge', s: "I'm looking forward to see you next week.", ok: false, fix: "I'm looking forward to seeing you next week.", exp: 'look forward to の to は前置詞 → あとは ～ing。' },
      { t: 'choice', q: 'Ms. Lopez decided ( ) a new job in another city.', ja: 'ロペスさんはほかの町で新しい仕事をさがすことにした。', opts: ['to look for', 'looking for', 'look for', 'looked for'], exp: 'decide はこれからのことを決める → to do。' },
    ],
  },
  {
    id: 'g6', title: '「される」「させる」：受け身と使役', icon: '🎭',
    why: '長文の説明文は受け身だらけ（is used, was discovered…）。使役の make / let / have は英作文でも便利です。',
    feel: '「My mom made me clean my room」。to はいらない、と感覚でわかる人も多いはず。',
    rules: [
      { h: '受け身＝be動詞＋過去分詞', b: 'My bike <b>was stolen</b>.（自転車がぬすまれた）' },
      { h: 'make / let / have ＋人＋動詞の原形', b: 'My mom <b>made me clean</b> my room.（そうじさせた）<br>Dad <b>let me use</b> his camera.（使わせてくれた）' },
      { h: 'have / get ＋もの＋過去分詞＝「〜してもらう」', b: 'I <b>had my bike repaired</b>.（自転車を直してもらった）' },
      { h: 'make の受け身では to がもどってくる', b: 'I <b>was made to</b> clean the room.（そうじさせられた）' },
    ],
    qs: [
      { t: 'choice', q: 'My bike was ( ) while I was shopping.', ja: '買い物をしている間に、自転車がぬすまれた。', opts: ['stolen', 'stole', 'stealing', 'steal'], exp: 'was ＋過去分詞（受け身）→ stolen。' },
      { t: 'choice', q: 'My mother made me ( ) my room before dinner.', ja: '母は夕食前に私に部屋をそうじさせた。', opts: ['clean', 'to clean', 'cleaning', 'cleaned'], exp: 'make＋人＋動詞の原形。' },
      { t: 'choice', q: 'I had my bike ( ) at the shop near the station.', ja: '駅の近くの店で自転車を修理してもらった。', opts: ['repaired', 'repair', 'repairing', 'to repair'], exp: '自転車は「直される」側 → have＋もの＋過去分詞。' },
      { t: 'judge', s: 'I was made clean the bathroom by my brother.', ok: false, fix: 'I was made to clean the bathroom by my brother.', exp: 'make の受け身は be made to do。to がもどってくる。' },
    ],
  },
  {
    id: 'g7', title: 'くらべるルール：比較', icon: '⚖️',
    why: '長文では「AはBの3倍」「〜すればするほど」のような比較で、数字や変化が説明されます。',
    feel: '「The more, the better」。リズムで知っている表現も、形を知ると応用できます。',
    rules: [
      { h: 'the ＋比較級 ～, the ＋比較級 …＝「〜すればするほど…」', b: '<b>The more</b> you practice, <b>the better</b> you become.' },
      { h: '〜倍＝ X times as ... as', b: 'This bridge is <b>three times as long as</b> that one.' },
      { h: '最上級と同じ意味を「ほかのどれも〜ない」で言う', b: '<b>No other</b> student in the class is <b>as tall as</b> Ken.（＝ Ken is the tallest.）' },
      { h: 'more と -er はいっしょに使わない', b: '✕ more smarter　○ smarter / ○ more intelligent' },
    ],
    qs: [
      { t: 'choice', q: 'The more you practice, the ( ) you will become.', ja: '練習すればするほど、上手になる。', opts: ['better', 'good', 'best', 'well'], exp: 'the＋比較級, the＋比較級 → better。' },
      { t: 'choice', q: 'This bridge is three times ( ) that one.', ja: 'この橋はあの橋の3倍の長さだ。', opts: ['as long as', 'longer as', 'as longer than', 'long as'], exp: 'X times as ～ as … で「…のX倍〜」。' },
      { t: 'choice', q: 'No other student in the class is ( ) Ken.', ja: 'クラスのほかのどの生徒もケンほど背が高くない。', opts: ['as tall as', 'tallest', 'the taller', 'tall as'], exp: 'No other ～ is as … as A＝Aがいちばん…。' },
      { t: 'judge', s: 'My sister is more smarter than me.', ok: false, fix: 'My sister is smarter than me.', exp: 'more と -er を重ねない。' },
    ],
  },
  {
    id: 'g8', title: '強調のルール：倒置と It is ～ that', icon: '📢',
    why: '準1級の長文やライティングで「大人っぽい英語」として出てきます。語順が変わるので、知らないと読みまちがえます。',
    feel: '「Never have I seen…」。映画のセリフのようにかっこいい言い方。否定の言葉が前に出ると、うしろが疑問文の形になります。',
    rules: [
      { h: '否定の言葉が文頭 → うしろは疑問文の語順', b: '<b>Never have I seen</b> such a beautiful sunset.<br><b>Rarely does he</b> go out.<br><b>Not only did she</b> pass, but she also got the top score.' },
      { h: 'It is ～ that …＝「…なのは〜だ」と強調', b: '<b>It was Tom that (who)</b> broke the window.（窓を割ったのはトムだ）' },
    ],
    qs: [
      { t: 'choice', q: 'Never ( ) such a beautiful sunset.', ja: 'こんなに美しい夕日は見たことがない。', opts: ['have I seen', 'I have seen', 'I saw', 'seen I have'], exp: 'Never が文頭 → 疑問文の語順 have I seen。' },
      { t: 'choice', q: 'Not only ( ) the test, but she also got the highest score.', ja: '彼女はテストに合格しただけでなく、最高点もとった。', opts: ['did she pass', 'she passed', 'passed she', 'she did pass'], exp: 'Not only が文頭 → did she pass（疑問文の語順）。' },
      { t: 'choice', q: 'It was Tom ( ) broke the window, not his brother.', ja: '窓を割ったのは弟ではなくトムだった。', opts: ['who', 'what', 'where', 'when'], exp: 'It was 人 who（that）…で「…したのは〜だ」。' },
      { t: 'judge', s: 'Rarely he goes out on weekends.', ok: false, fix: 'Rarely does he go out on weekends.', exp: 'Rarely（めったに〜ない）が文頭 → does he go の語順。' },
    ],
  },
  {
    id: 'g9', title: '「〜だけど」のルール：although と despite', icon: '🧩',
    why: '長文の空所補充（大問2）と英作文の両方で大事。うしろに「文」が来るか「名詞」が来るかで決まります。',
    feel: '意味は同じ「〜にもかかわらず」でも、うしろの形がちがいます。ここは感覚より「形」で判断！',
    rules: [
      { h: 'うしろが文（主語＋動詞）→ 接続詞', b: '<b>Although</b> <u>it was raining</u>, we went hiking.<br>仲間：though / while / whereas（一方で）' },
      { h: 'うしろが名詞 → 前置詞', b: '<b>Despite</b> <u>the rain</u>, we went hiking.<br>仲間：in spite of / because of / due to' },
      { h: 'unless＝「〜しない限り」（＝ if … not）', b: 'You won\'t pass <b>unless</b> you study.（勉強しない限り合格しない）' },
    ],
    qs: [
      { t: 'choice', q: '( ) the heavy rain, the game continued.', ja: '大雨にもかかわらず、試合は続いた。', opts: ['Despite', 'Although', 'Because', 'Unless'], exp: 'うしろが名詞（the heavy rain）→ 前置詞 Despite。' },
      { t: 'choice', q: '( ) it was raining, we went hiking.', ja: '雨がふっていたが、私たちはハイキングに行った。', opts: ['Although', 'Despite', 'Because of', 'In spite of'], exp: 'うしろが文（it was raining）→ 接続詞 Although。' },
      { t: 'choice', q: "You won't pass the exam ( ) you study harder.", ja: 'もっと勉強しない限り、試験には受からないよ。', opts: ['unless', 'if', 'because', 'so'], exp: '「〜しない限り」→ unless。' },
      { t: 'judge', s: "Despite it was cold, he didn't wear a coat.", ok: false, fix: "Although it was cold, he didn't wear a coat.", exp: 'うしろが文なので Despite は使えない → Although。（Despite the cold なら○）' },
      { t: 'choice', q: 'Some people love city life, ( ) others prefer the quiet countryside.', ja: '都会の生活が大好きな人もいれば、静かないなかのほうが好きな人もいる。', opts: ['whereas', 'despite', 'because of', 'unless'], exp: '2つを対比する「一方で」→ whereas（うしろは文）。' },
    ],
  },
  {
    id: 'g10', title: 'つなぎことば：However / Therefore など', icon: '🚦',
    why: '準1級の大問2（長文の空所補充）は、ほぼこの「つなぎことば」を選ぶ問題です。英作文・要約でも必須。いちばんコスパがいいユニット！',
    feel: '前の文とうしろの文の関係を「信号」のように読みます。逆（However）、結果（Therefore）、追加（Moreover）、例（For example）。',
    rules: [
      { h: '🔄 逆の話：However / Nevertheless / On the other hand', b: 'Smartphones are useful. <b>However</b>, they can hurt your sleep.' },
      { h: '➡️ 結果：Therefore / As a result / Consequently', b: 'The bridge was old. <b>Therefore</b>, the city built a new one.' },
      { h: '➕ 追加：Moreover / In addition / Furthermore', b: 'Cycling is healthy. <b>Moreover</b>, it is good for the environment.' },
      { h: '💡 例：For example / For instance', b: 'Many animals live in deserts. <b>For example</b>, camels…' },
      { h: '🔁 かわりに：Instead / Rather', b: "He didn't take the bus. <b>Instead</b>, he walked." },
    ],
    qs: [
      { t: 'choice', q: 'Smartphones are very useful. ( ), using them too much can harm your sleep.', ja: 'スマホはとても便利だ。しかし、使いすぎると睡眠に悪い。', opts: ['However', 'Therefore', 'For example', 'Moreover'], exp: '便利（よい話）→ 睡眠に悪い（よくない話）＝逆の関係 → However。' },
      { t: 'choice', q: 'The old bridge was dangerous. ( ), the city decided to build a new one.', ja: '古い橋は危険だった。そのため、市は新しい橋を建てることにした。', opts: ['Therefore', 'However', 'In contrast', 'Nevertheless'], exp: '危険（原因）→ 新しく建てる（結果）→ Therefore。' },
      { t: 'choice', q: 'Cycling is good for your health. ( ), it is good for the environment.', ja: '自転車は健康によい。そのうえ、環境にもよい。', opts: ['Moreover', 'However', 'Instead', 'Otherwise'], exp: 'よい点＋よい点（追加）→ Moreover。' },
      { t: 'choice', q: 'Some animals can survive without water for a long time. ( ), camels can go for over a week without drinking.', ja: '長い間水なしで生きられる動物もいる。たとえば、ラクダは1週間以上飲まずにいられる。', opts: ['For example', 'However', 'Therefore', 'Instead'], exp: '「ある動物」→ 具体的にラクダ（例）→ For example。' },
      { t: 'choice', q: "Tom didn't take the bus to school. ( ), he walked all the way.", ja: 'トムはバスで学校に行かなかった。かわりに、ずっと歩いていった。', opts: ['Instead', 'Moreover', 'Therefore', 'For instance'], exp: 'バスではなく → かわりに歩いた → Instead。' },
    ],
  },
  {
    id: 'g11', title: 'もの・ことが主語の文（無生物主語）', icon: '🤖',
    why: '準1級の長文は「The heavy snow prevented us from going out.」のような書き方がとても多いです。日本語にするときは「〜のせいで／〜のおかげで」と読みかえます。',
    feel: '「What brought you to Japan?」（何があなたを日本に連れてきた？＝なぜ日本に来たの？）。英語らしい言い方です。',
    rules: [
      { h: 'もの＋prevent / stop / keep＋人＋from ～ing＝「〜のせいで…できない」', b: 'The snow <b>prevented us from going</b> out.（雪のせいで外に出られなかった）' },
      { h: 'もの＋remind＋人＋of ～＝「〜を思い出させる」', b: 'This photo <b>reminds me of</b> my trip.' },
      { h: 'もの＋make＋人＋形容詞／動詞の原形', b: 'The news <b>made her happy</b>. / The movie <b>made me cry</b>.' },
      { h: 'もの＋enable / allow＋人＋to ～＝「〜のおかげで…できる」', b: 'The internet <b>enables us to</b> learn anywhere.' },
    ],
    qs: [
      { t: 'choice', q: 'The heavy snow ( ) us from going to school.', ja: '大雪のせいで私たちは学校に行けなかった。', opts: ['prevented', 'made', 'let', 'caused'], exp: 'A prevent 人 from ～ing＝「Aのせいで〜できない」。from がヒント。' },
      { t: 'choice', q: 'What ( ) you to Japan?', ja: 'なぜ日本に来たのですか（何があなたを日本に連れてきたの）？', opts: ['brought', 'came', 'went', 'arrived'], exp: 'What brought you to ~?＝「なぜ〜に来たの？」の定番表現。' },
      { t: 'choice', q: 'This old photo ( ) me of my summer in Hawaii.', ja: 'この古い写真を見ると、ハワイですごした夏を思い出す。', opts: ['reminds', 'remembers', 'memorizes', 'recalls'], exp: 'remind 人 of ～＝「人に〜を思い出させる」。remember は人が主語。' },
      { t: 'judge', s: 'The rain made us to stay home all day.', ok: false, fix: 'The rain made us stay home all day.', exp: 'make＋人＋動詞の原形。to はいらない。' },
      { t: 'choice', q: 'New technology ( ) doctors to find diseases much earlier than before.', ja: '新しい技術のおかげで、医者は以前よりずっと早く病気を見つけられる。', opts: ['enables', 'makes', 'lets', 'has'], exp: '人＋to do の形をとれるのは enable（〜できるようにする）。make / let / have なら to はつかない。' },
    ],
  },
  {
    id: 'g12', title: '英作文で減点されないルール', icon: '✏️',
    why: '準1級の英作文（要約・意見）では、小さなミスが積み重なると減点されます。話すときは気にならない部分こそ要注意。',
    feel: '会話では「Every student have…」でも通じます。でも書くときはここをチェック！',
    rules: [
      { h: 'each / every は単数あつかい', b: '<b>Every</b> student <b>has</b> a tablet. / <b>Each</b> of the students <b>has</b> a locker.' },
      { h: '数えられない名詞：information / advice / homework / furniture / equipment', b: 'a lot of <b>information</b>（✕ informations）<br><b>a piece of</b> advice（1つのアドバイス）' },
      { h: '主語が長くても、動詞は「中心の名詞」に合わせる', b: '<u>The number</u> of tourists <b>is</b> increasing.（中心は number → is）<br><u>A number of</u> students <b>are</b> absent.（たくさんの生徒 → are）' },
      { h: '意見文の型：主張 → 理由2つ → まとめ', b: '<b>I think that</b> ~. <b>First</b>, ~. <b>Second</b>, ~. <b>For these reasons</b>, ~.' },
    ],
    qs: [
      { t: 'choice', q: 'Each of the students ( ) a computer at school.', ja: '生徒はそれぞれ学校でパソコンを持っている。', opts: ['has', 'have', 'are having', 'having'], exp: 'Each of ～ は単数あつかい → has。' },
      { t: 'choice', q: 'My teacher gave me a lot of useful ( ).', ja: '先生は私にたくさんの役立つアドバイスをくれた。', opts: ['advice', 'advices', 'an advice', 'advise'], exp: 'advice は数えられない名詞 → s をつけない。advise は動詞。' },
      { t: 'judge', s: 'Every student in my class have a smartphone.', ok: false, fix: 'Every student in my class has a smartphone.', exp: 'every は単数あつかい → has。' },
      { t: 'choice', q: 'The number of foreign tourists in Japan ( ) increasing every year.', ja: '日本に来る外国人観光客の数は毎年ふえている。', opts: ['is', 'are', 'were', 'have been'], exp: '中心の名詞は number（数）→ is。tourists にまどわされない。' },
      { t: 'choice', q: 'I think that students should learn to cook. ( ), cooking is a useful life skill. Second, it teaches them about healthy eating.', ja: '生徒は料理を学ぶべきだと思う。第一に、料理は役に立つ生活の技術だ。第二に、健康的な食事について学べる。', opts: ['First', 'However', 'Instead', 'In contrast'], exp: 'うしろに Second があるので → First（第一に）。意見文の型。' },
    ],
  },
];
