// 文法ユニットのくわしい情報（grammar.js のあとに読みこむ）
// GM(ユニット, { tips: 覚え方のコツ, ex: [[英文, 訳], ...], why: { 問題番号: [2番目の選択肢の理由, 3番目, 4番目] } })
function GM(id, more) {
  const u = GRAMMAR.find(x => x.id === id);
  if (!u) { console.warn('grammar-more: unknown unit', id); return; }
  u.tips = more.tips || [];
  u.ex = more.ex || [];
  Object.entries(more.why || {}).forEach(([i, arr]) => { u.qs[i].why = arr; });
}

GM('g1', {
  tips: [
    '現在完了は「線」、過去形は「点」。過去から今まで線がつながっていれば have＋過去分詞。',
    '現在完了といっしょに使えないことば：yesterday / ~ ago / last ~ / in 2020 / When ~?（はっきりした過去の「点」）',
    'since のあとは「始まりの時点」（since 2020, since I was born）、for のあとは「期間」（for three years）。',
  ],
  ex: [
    ['I have just finished my homework.', 'ちょうど宿題が終わったところだ。（完了）'],
    ['Have you ever eaten natto?', '納豆を食べたことはある？（経験）'],
    ['He had never seen snow before he moved to Hokkaido.', '北海道に引っこすまで、彼は雪を見たことがなかった。（過去完了）'],
  ],
  why: {
    0: ['am living は「今している最中」。since（〜から今まで）の「線」を表せない。', 'lived（過去形）は「点」。今はもう住んでいないことになり、since と合わない。', 'will live は未来。since と合わない。'],
    1: ['has already left は「今」が基準。この文の基準は arrived（過去）なので、それより前は had＋過去分詞。', 'already leaves（現在形）は習慣の話になってしまう。', 'is leaving は「今出ようとしている」で、過去の話と合わない。'],
    4: ['went（過去形）は so far（今までに）と合わない。so far は「今まで」の線なので現在完了。', 'is going は「今向かっている」で、three times（3回）と合わない。', 'goes は習慣。so far とも three times とも合わない。'],
  },
});

GM('g2', {
  tips: [
    '合言葉は「1つうしろにずらすとウソ（本当じゃない話）になる」。今のウソ→過去形、過去のウソ→had＋過去分詞。',
    'If の側には would を入れない。would / could / might は結果の側（カンマのあと）に置く。',
    '「〜がなければ」は3通り：Without ~ ／ But for ~ ／ If it were not for ~（今）・If it had not been for ~（過去）。',
  ],
  ex: [
    ['If I had more time, I would learn the violin.', 'もっと時間があれば、バイオリンを習うのに。（今のウソ）'],
    ['I wish it were summer vacation.', '夏休みだったらいいのに。'],
    ['If I had studied harder, I could have passed the test.', 'もっと勉強していたら、テストに合格できたのに。（過去のウソ）'],
  ],
  why: {
    0: ['am（現在形）だと「本当に鳥かもしれない」話になり、could（〜できるのに）と合わない。', 'If の中では、未来のことでも will を使わない。', 'have been は仮定法の形ではない。'],
    1: ['will catch は未来。過去の仮定（had left）と合わない。', 'catches は現在形。過去の仮定と合わない。', 'had caught は If の側の形。結果の側は would have＋過去分詞。'],
    2: ['can は現在形。I wish のあとは1つ過去にずらして could。', 'will も1つ過去（would）にずらす必要がある。', 'うしろに play（動詞）が続くので、be動詞 am は入らない。'],
    4: ['Unless は接続詞。うしろに文（主語＋動詞）が必要。your advice は名詞だけ。', 'Although も接続詞でうしろに文が必要。意味も「〜だけれど」で合わない。', 'Because も接続詞でうしろに文が必要。because of なら名詞をとれるが、意味が逆になる。'],
  },
});

GM('g3', {
  tips: [
    '関係詞のうしろが「何かがぬけた文」（主語や目的語がない）なら who / which / that。「ぬけていない完全な文」なら where / when / 前置詞＋which。',
    'what は「前に名詞なし」、which / that は「前に名詞あり」。what＝the thing which の2つ分。',
    '長文では関係詞の前で区切って読む：The boy / who lives next door / is my friend.',
  ],
  ex: [
    ['The movie that we watched last night was scary.', '昨日の夜に見た映画はこわかった。'],
    ['Kyoto is a city where you can see many old temples.', '京都は古いお寺をたくさん見られる町だ。'],
    ['What matters most is that you never give up.', 'いちばん大切なのは、決してあきらめないことだ。'],
  ],
  why: {
    0: ['which だけだと「その家で」の「で（in）」がない。was born は目的語をとらないので which は入らない。', 'what は前に名詞がないときに使う。ここには the house がある。', 'whose は「その家の〜」になり、うしろに名詞が必要。'],
    1: ['That を入れると「あれが私をおどろかせた」で文が終わり、was his calm voice とつながらない。', 'Which は「どちらが」の疑問になってしまう。', 'It surprised me most was ~ では、動詞が2つ（surprised と was）になって文がこわれる。'],
    2: ['who father … ではつながらない。「その人の父」は whose。', 'which は人には使わない。形もつながらない。', 'what は前に名詞がないときに使う。ここには a friend がある。'],
  },
});

GM('g4', {
  tips: [
    '文頭の ～ing / ～ed を見たら、まずカンマのあとの「主語」をさがす。その主語が「する」なら ～ing、「される」なら ～ed。',
    '名詞のうしろの ～ing / ～ed も同じ考え方：the girl dancing（おどっている女の子）、a car made in Japan（日本で作られた車）。',
    'Having finished ~（〜し終えてから）は「前に起きたこと」を表す形。',
  ],
  ex: [
    ['Surprised by the news, she started to cry.', 'その知らせにおどろいて、彼女は泣き出した。'],
    ['Living in the countryside, I rarely see tall buildings.', 'いなかに住んでいるので、高いビルはめったに見ない。'],
    ['Having finished his homework, Ken went out to play.', '宿題を終えてから、ケンは遊びに出かけた。'],
  ],
  why: {
    0: ['Seeing だと、町が「見ている」ことになってしまう。町は見られる側。', 'To see は「見るために」。意味が合わない。', 'Saw は過去形の動詞。文の頭に動詞だけを置くことはできない。'],
    1: ['stood だと「立たされた」の意味になってしまう。', 'stands を入れると is と動詞が2つになり、文がこわれる。', 'to stand は「立つための男」？意味が合わない。'],
    2: ['Felt だと「感じられた」になる。つかれを感じているのは自分（I）。', 'To feel は「感じるために」。つかれを感じるために寝た？', 'Feel だと命令文「感じなさい」になってしまう。'],
    4: ['founding だと、会社が「設立している」ことになる。会社は設立される側。', 'to found は「設立するための」。意味が合わない。', 'founds を入れると has と動詞が2つになる。'],
  },
});

GM('g5', {
  tips: [
    'to は「→（矢印）」。これから向かう未来のこと。～ing は「今・すでに」やっていること。',
    '～ing をとる動詞は「メガフェプス」で覚える：Mind, Enjoy, Give up, Avoid, Finish, Escape, Practice, Stop。',
    'to のあとに名詞が来られる to（前置詞）なら ～ing：look forward to ~ing / be used to ~ing / when it comes to ~ing。',
  ],
  ex: [
    ['I finished reading the book last night.', '昨日の夜、その本を読み終えた。'],
    ['She hopes to become a vet.', '彼女は獣医になりたいと思っている。'],
    ['Please stop talking. ／ He stopped to talk to me.', 'おしゃべりをやめて。／彼は私と話すために立ち止まった。'],
  ],
  why: {
    0: ['enjoy は to をとらない動詞（メガフェプスの E）。', 'enjoy のうしろに動詞の原形は置けない。', 'enjoy のうしろに過去形は置けない。'],
    1: ['forget locking は「かけたことを忘れる」（過去のこと）。出かけるときのこれからの話には合わない。', 'forget のうしろに動詞の原形は置けない。', 'forget のうしろに過去形は置けない。'],
    2: ['remember to hear は「これから忘れずに聞く」。when I was little（小さいころ）と合わない。', 'remember のうしろに動詞の原形は置けない。', 'remember のうしろに過去形は置けない。'],
    4: ['decide は ～ing をとらない。決めるのは「これから」のこと。', 'decide のうしろに動詞の原形は直接置けない。', 'decide のうしろに過去形は置けない。'],
  },
});

GM('g6', {
  tips: [
    '使役の強さ：make（無理やり）＞ have（たのんで・仕事として）＞ let（許可して）。3つとも「人＋動詞の原形」。',
    '「〜してもらう」は have / get ＋もの＋過去分詞：I had my hair cut.（髪を切ってもらった）',
    'get だけは get 人 to do（to が必要）。',
  ],
  ex: [
    ['This bridge was built 100 years ago.', 'この橋は100年前に建てられた。'],
    ['My parents let me stay up late on Saturdays.', '両親は土曜日には夜ふかしをさせてくれる。'],
    ['I got my brother to help me with my homework.', '兄に宿題を手伝ってもらった。'],
  ],
  why: {
    0: ['stole は過去形。was のあとには過去分詞（stolen）が必要。', 'was stealing は「ぬすんでいた」で、自転車が犯人になってしまう。', 'was のあとに動詞の原形は置けない。'],
    1: ['make（使役）は to をとらない。make 人 do。', 'make 人 ~ing の形はない。', 'cleaned（過去分詞）は「そうじされる」。ここで make のうしろは me（私がそうじする側）。'],
    2: ['have もの do は×。もの（自転車）は「される」側なので過去分詞。', '自転車が「修理している」ことになってしまう。', 'have は to をとらない。'],
  },
});

GM('g7', {
  tips: [
    '倍数は「数字＋times」を as の前に置く：twice as big as（2倍）, three times as long as（3倍）。',
    '比較級を強めるのは much / far / even / a lot（very は使えない）：much bigger。',
    '最上級の言いかえ3点セット：No other ~ is as … as A ／ No other ~ is …er than A ／ A is …er than any other ~。',
  ],
  ex: [
    ['This box is twice as heavy as that one.', 'この箱はあの箱の2倍重い。'],
    ['The sooner, the better.', '早ければ早いほどよい。'],
    ['Mt. Fuji is higher than any other mountain in Japan.', '富士山は日本のほかのどの山よりも高い。'],
  ],
  why: {
    0: ['good は比較級ではない。the ＋比較級, the ＋比較級 の形。', 'best は最上級。', 'well も比較級ではない（比較級は better）。'],
    1: ['as と比較級（longer）は組み合わせない。', 'as と than を混ぜている。as … as か …er than のどちらか。', '前の as がたりない。'],
    2: ['is tallest Ken？ 形にならない。', 'the taller は「2人のうち背の高いほう」。Ken とつながらない。', '前の as がたりない。'],
  },
});

GM('g8', {
  tips: [
    '否定のことば（Never, Rarely, Seldom, Little, Hardly, Not only, Only then）が文頭に来たら「疑問文スイッチON」。',
    '一般動詞のときは do / does / did を前に出す：Rarely does he go out.',
    'It is ～ that … の「It is」と「that」を消しても文が完成すれば強調構文。',
  ],
  ex: [
    ['Little did I know that he was a famous singer.', '彼が有名な歌手だとは、まったく知らなかった。'],
    ['Only then did I realize my mistake.', 'そのときになって初めて、私はまちがいに気づいた。'],
    ['It was in Kyoto that I first met her.', '私が初めて彼女に会ったのは京都でだった。'],
  ],
  why: {
    0: ['Never が文頭にあるので、疑問文の語順（have I seen）が必要。', 'I saw もふつうの語順。倒置になっていない。', '語順がばらばら。助動詞 have を主語の前に出すだけ。'],
    1: ['Not only が文頭なので倒置が必要（did she pass）。', '一般動詞（passed）はそのまま主語の前に出せない。did を使う。', 'she did pass は強調の形で、倒置になっていない。'],
    2: ['what は前に名詞がないときに使う。ここには Tom がいる。', 'where は場所。Tom は場所ではない。', 'when は時。Tom は時ではない。'],
  },
});

GM('g9', {
  tips: [
    '接続詞チーム（うしろに文）：although, though, while, whereas, because, unless',
    '前置詞チーム（うしろに名詞）：despite, in spite of, because of, due to',
    '迷ったら、空所からカンマ（,）までの間に「動詞」があるかを見る。動詞があれば接続詞、なければ前置詞。',
  ],
  ex: [
    ['Though he was tired, he kept running.', 'つかれていたけれど、彼は走り続けた。'],
    ['In spite of his injury, he finished the race.', 'けがをしていたにもかかわらず、彼はレースを完走した。'],
    ['The game was canceled due to the typhoon.', '台風のため試合は中止になった。'],
  ],
  why: {
    0: ['Although は接続詞。うしろに文（主語＋動詞）が必要。the heavy rain は名詞だけ。', 'Because も接続詞でうしろに文が必要。意味も「雨なので続いた」？逆。', 'Unless も接続詞でうしろに文が必要。'],
    1: ['Despite は前置詞。うしろが文（it was raining）なので使えない。', 'Because of は前置詞で、うしろに名詞が必要。意味も逆。', 'In spite of も前置詞。うしろに名詞が必要。'],
    2: ['if だと「勉強したら受からない」？逆。', 'because だと「勉強するから受からない」？逆。', 'so は「だから」。意味が通らない。'],
    4: ['despite は前置詞。うしろが文（others prefer …）なので使えない。', 'because of は前置詞で名詞が必要。意味も合わない。', 'unless は「〜しない限り」。対比（一方で）にならない。'],
  },
});

GM('g10', {
  tips: [
    '空所の前とうしろを読んで「同じ向き？逆向き？」を判断。同じ向き→Moreover／逆向き→However／原因→結果→Therefore。',
    '準1級の大問2（長文の空所補充）では、空所の前後1〜2文が答えのカギ。前の文だけで決めない。',
    'For example のうしろは「前の文より具体的な話」。Instead のうしろは「前で否定したことのかわり」。',
  ],
  ex: [
    ['It was raining hard. Nevertheless, the game went on.', '雨がはげしくふっていた。それでも試合は続いた。'],
    ['He studied every day. As a result, he passed the exam.', '彼は毎日勉強した。その結果、試験に合格した。'],
    ['Walking is good exercise. In addition, it costs nothing.', '歩くのはよい運動だ。さらに、お金もかからない。'],
  ],
  why: {
    0: ['Therefore は「だから」。便利だから睡眠に悪い？つながらない。', 'For example は「たとえば」。睡眠に悪いことは「便利」の例ではない。', 'Moreover は「さらに」で同じ向きの追加。よい話→よくない話には使えない。'],
    1: ['However は逆の話。危険→新しく建てる、は逆ではなく原因と結果。', 'In contrast は「対照的に」。対比ではない。', 'Nevertheless は「それでも」。逆の話のときに使う。'],
    2: ['However は逆の話。よい点→よい点なので逆ではない。', 'Instead は「かわりに」。かわりではない。', 'Otherwise は「そうでなければ」。意味が合わない。'],
    3: ['However は逆の話。逆ではない。', 'Therefore は結果。ラクダの話は結果ではない。', 'Instead は「かわりに」。かわりではない。'],
    4: ['Moreover は追加。バスに乗らなかったことに「さらに」歩いた？', 'Therefore も意味は近いが、「バスではなく歩いた」と置きかえる関係は Instead。', 'For instance は「たとえば」。例ではない。'],
  },
});

GM('g11', {
  tips: [
    '訳すときは、主語を「〜のせいで／〜のおかげで／〜によって」に変えると自然な日本語になる。',
    '「じゃまして〜させない」チーム：prevent / stop / keep 人 from ～ing',
    '「〜できるようにする」チーム：enable / allow 人 to do（to が必要）',
  ],
  ex: [
    ['A ten-minute walk will take you to the museum.', '10分歩けば博物館に着きます。'],
    ['The heavy traffic made us late for school.', 'ひどい渋滞のせいで、私たちは学校に遅刻した。'],
    ['This app allows you to study anywhere.', 'このアプリを使えば、どこでも勉強できる。'],
  ],
  why: {
    0: ['made 人 from ~ という形はない（make 人 do）。', 'let 人 from ~ という形はない（let 人 do）。', 'caused 人 from ~ という形はない（cause 人 to do）。from と組めるのは prevent。'],
    1: ['came は目的語（you）をとれない。', 'went は目的語（you）をとれない。', 'arrived は目的語（you）をとれない。you をどこかへ「連れてくる」のは bring。'],
    2: ['remember は人が主語。写真が「思い出す」？', 'memorize は「暗記する」。写真が暗記する？', 'recall も人が主語。recall 人 of ~ という形はない。'],
    4: ['make 人 to do は×（make 人 do）。', 'let 人 to do は×（let 人 do）。', 'have 人 to do は×（have 人 do）。人＋to do をとれるのは enable。'],
  },
});

GM('g12', {
  tips: [
    '書いたら必ず3点チェック：①主語と動詞の数（has / have）②a / an / 複数の s ③時制がそろっているか。',
    '数えられない名詞は「チーム IAHFE」で覚える：Information, Advice, Homework, Furniture, Equipment（s がつかない）。',
    '意見文の型：I think that ~. → First, ~. → Second, ~. → For these reasons, ~. （主張→理由2つ→まとめ）',
  ],
  ex: [
    ['Neither of my parents likes spicy food.', '両親のどちらも辛い食べ物が好きではない。'],
    ['I need some information about the museum.', '博物館についての情報が少しほしい。'],
    ['For these reasons, I believe that school uniforms are necessary.', 'これらの理由から、私は制服が必要だと考える。'],
  ],
  why: {
    0: ['Each of ~ は単数あつかい。have は複数用。', 'are having は形も意味も合わない。', 'having だけでは動詞にならない。'],
    1: ['advice は数えられない名詞。s はつかない。', '数えられない名詞に an はつかない。1つなら a piece of advice。', 'advise は動詞（アドバイスする）。名詞は advice。'],
    3: ['中心の名詞は number（数）で単数。tourists にまどわされない。', 'were は複数・過去。every year（毎年）の今の話とも合わない。', 'have been は複数用。has been ならOK。'],
    4: ['However は逆の話。First と Second の並びに合わない。', 'Instead は「かわりに」。合わない。', 'In contrast は対比。合わない。うしろの Second がヒント。'],
  },
});
