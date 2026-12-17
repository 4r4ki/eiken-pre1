// 大問1（短文の語句空所補充）形式のオリジナル問題
// V(番号, 分類, 英文（空所は ( ) ）, 日本語訳, [正解, まちがい, まちがい, まちがい], ヒント)
// ・選択肢の最初が正解（画面ではシャッフルして表示）
// ・"carried out|carry out" のように書くと、表示は左・単語帳では右の形を使う
// ・-ed / -d / -ied の形は自動でもとの形（辞書の見出し）にもどす
const VOCAB_QS = [];
function V(id, cat, en, ja, opts, hint) {
  VOCAB_QS.push({ id: 'v' + id, cat, en, ja, opts, hint });
}

// ---------- 動詞 ----------
V(1, '動詞', 'Doctors say that regular exercise can help ( ) the effects of stress on the body.', '医者によると、定期的な運動はストレスが体にあたえる影響を（やわらげる）のに役立つそうだ。',
  ['mitigate', 'provoke', 'fabricate', 'renounce'],
  '「ストレスの影響」は悪いもの。運動はそれをどうする？→「軽くする」。help（to）do の形にも注目。');
V(2, '動詞', 'The reporter lost her job after it was discovered that she had ( ) several quotes in her articles.', 'その記者は、記事の中のいくつかの発言を（でっちあげて）いたことが発覚し、仕事を失った。',
  ['fabricated', 'commemorated', 'alleviated', 'endorsed'],
  '「仕事を失った」→何か悪いことをした。記者が発言（quotes）にする悪いこと＝「作り上げる（うそ）」。');
V(3, '動詞', 'A statue was built in the park to ( ) the soldiers who died in the war.', '戦争で亡くなった兵士たちを（しのぶ）ために、公園に像が建てられた。',
  ['commemorate', 'deteriorate', 'contaminate', 'scrutinize'],
  '「像を建てる」「亡くなった人」→記念する・しのぶ。memor（思い出す）は memory と同じ仲間！');
V(4, '動詞', 'The government sent food and water to ( ) the suffering of the people affected by the earthquake.', '政府は地震の被災者の苦しみを（やわらげる）ために、食料と水を送った。',
  ['alleviate', 'provoke', 'accumulate', 'forfeit'],
  '食料と水を送る＝助ける行動。suffering（苦しみ）を「軽くする」。lev＝軽い（elevator も持ち上げる＝軽くする仲間）。');
V(5, '動詞', 'Several famous athletes ( ) the new sports drink in TV commercials.', '何人かの有名なスポーツ選手が、テレビCMでその新しいスポーツドリンクを（すすめた）。',
  ['endorsed', 'depleted', 'eroded', 'detained'],
  'CMで有名人が商品にすること→「おすすめする・支持する」。');
V(6, '動詞', 'Because nobody had lived in the old house for years, its condition had ( ) badly.', '何年もだれも住んでいなかったので、その古い家の状態はひどく（悪化して）いた。',
  ['deteriorated', 'flourished', 'commemorated', 'persevered'],
  '「だれも住んでいない」「badly（ひどく）」→悪くなった。flourish（栄える）は反対の意味。');
V(7, '動詞', 'After the factory accident, chemicals ( ) the river, and fishing was banned.', '工場の事故のあと、化学物質が川を（汚染し）、釣りが禁止された。',
  ['contaminated', 'compensated', 'endorsed', 'cultivated'],
  '化学物質（chemicals）が川に→よごす。そのせいで「釣り禁止」。');
V(8, '動詞', 'Before signing the contract, Mr. Lee ( ) every page carefully to make sure there were no mistakes.', '契約書にサインする前に、リーさんはまちがいがないか確かめるため、すべてのページを注意深く（調べた）。',
  ['scrutinized', 'fabricated', 'abolished', 'plummeted'],
  'carefully と to make sure there were no mistakes が大きなヒント→「細かく調べる」。');
V(9, '動詞', "The politician's careless comment ( ) anger among many voters.", 'その政治家の不用意な発言は、多くの有権者の怒りを（引き起こした）。',
  ['provoked', 'alleviated', 'accommodated', 'depleted'],
  'careless comment（不用意な発言）→ anger（怒り）を「引き起こした」。alleviate は反対に「やわらげる」。');
V(10, '動詞', 'Over the years, Jenny ( ) a large collection of old coins.', '何年もかけて、ジェニーは古いコインをたくさん（集めた）。',
  ['accumulated', 'abolished', 'diminished', 'deceived'],
  'Over the years（何年もかけて）＋a large collection（大きなコレクション）→少しずつ「ためた」。');
V(11, '動詞', 'Many students believe that the school should ( ) its strict rule about hairstyles.', '多くの生徒は、学校は髪型についてのきびしい規則を（廃止す）べきだと思っている。',
  ['abolish', 'accumulate', 'cultivate', 'imitate'],
  'rule（規則）を「なくす」。abolish の目的語は law, rule, system などが多い。');
V(12, '動詞', 'As the medicine began to work, the pain in his leg gradually ( ).', '薬が効きはじめると、彼の足の痛みはだんだん（小さくなった）。',
  ['diminished', 'flourished', 'provoked', 'contaminated'],
  '薬が効く→痛みは「減る」。min＝小さい（minimum, mini）。');
V(13, '動詞', 'The small café ( ) after a popular blogger wrote about its delicious cakes.', '人気ブロガーがおいしいケーキについて書いたあと、その小さなカフェは（繁盛した）。',
  ['flourished', 'deteriorated', 'deceived', 'complied'],
  '人気ブロガーが紹介→お客がふえる→「栄える」。flour＝花（flower）がさくイメージ。');
V(14, '動詞', 'All visitors must ( ) with the safety rules while they are inside the factory.', '工場の中にいる間、すべての訪問者は安全規則に（従わ）なければならない。',
  ['comply', 'collide', 'compete', 'confide'],
  'comply with ~ で「〜に従う」。with のあとが rules なのがヒント。collide with ~ は「〜とぶつかる」。');
V(15, '動詞', 'The man ( ) elderly people by pretending to be a bank worker on the phone.', 'その男は電話で銀行員のふりをして、お年寄りを（だました）。',
  ['deceived', 'commemorated', 'cultivated', 'accommodated'],
  'pretending to be ~（〜のふりをする）→「だます」。');
V(16, '動詞', 'The farmers in this region ( ) rice and vegetables on the hillsides.', 'この地域の農家は、丘の斜面で米や野菜を（育てて）いる。',
  ['cultivate', 'abolish', 'deplete', 'detain'],
  '農家（farmers）が米や野菜を→「育てる」。culture（文化）ももとは「耕す」という意味。');
V(17, '動詞', "If we keep catching so many fish, we will ( ) the ocean's fish stocks.", 'こんなにたくさん魚をとり続けたら、海の魚を（使いはたして）しまうだろう。',
  ['deplete', 'cultivate', 'endorse', 'commemorate'],
  'とりすぎる→魚がいなくなる→「使いはたす・激減させる」。');
V(18, '動詞', 'The new hotel is large enough to ( ) up to 500 guests.', 'その新しいホテルは、最大500人の客を（泊められる）ほど大きい。',
  ['accommodate', 'contaminate', 'deceive', 'scrutinize'],
  'large enough（十分大きい）＋500 guests →「収容する」。accommodation は「宿泊施設」。');
V(19, '動詞', 'Although the training was very hard, Ken ( ) and finally became a professional dancer.', '練習はとてもきびしかったが、ケンは（がんばり続け）、ついにプロのダンサーになった。',
  ['persevered', 'deteriorated', 'depleted', 'collided'],
  'Although（〜だけれど）hard … finally became（ついになった）→あきらめずに「がんばり続けた」。');
V(20, '動詞', 'Young children often ( ) the way their parents talk and act.', '小さな子どもは、よく親の話し方やふるまいを（まねる）。',
  ['imitate', 'abolish', 'comply', 'plummet'],
  '子どもが親の話し方を→「まねる」。');
V(21, '動詞', "The company's sales ( ) after news spread that its products were unsafe.", '製品が安全でないというニュースが広まったあと、その会社の売り上げは（急落した）。',
  ['plummeted', 'flourished', 'accommodated', 'imitated'],
  '「安全でない」ニュース→売り上げは急に下がる。plummet は数字が「ストンと落ちる」ときによく使う。');
V(22, '動詞', 'The police ( ) the man at the airport for questioning.', '警察は事情を聞くため、その男を空港で（拘束した）。',
  ['detained', 'endorsed', 'imitated', 'cultivated'],
  'police＋for questioning（取り調べのため）→「引き止める・拘束する」。tain＝保つ（contain, maintain）。');
V(23, '動詞', 'The airline offered free meals to ( ) passengers for the long delay.', 'その航空会社は、長い遅れの（つぐないとして）乗客に無料の食事を出した。',
  ['compensate', 'provoke', 'contaminate', 'persevere'],
  'compensate A for B「BのことでAにつぐなう」。for the long delay（長い遅れに対して）がカギ。');
V(24, '動詞', 'Strong waves have slowly ( ) the cliffs along the coast.', '強い波が、海岸ぞいのがけを少しずつ（けずって）きた。',
  ['eroded', 'accommodated', 'commemorated', 'complied'],
  'waves（波）が cliffs（がけ）を slowly（ゆっくり）→「けずる・浸食する」。');
V(25, '動詞', 'Two cars ( ) at the busy intersection, but luckily nobody was hurt.', 'にぎやかな交差点で2台の車が（衝突した）が、幸いだれもけがをしなかった。',
  ['collided', 'persevered', 'flourished', 'diminished'],
  'cars＋intersection（交差点）＋nobody was hurt →「ぶつかった」。');

// ---------- 名詞 ----------
V(26, '名詞', 'After hours of discussion, the committee finally reached a ( ) on the new plan.', '何時間も話し合ったあと、委員会はついに新しい計画について（合意）に達した。',
  ['consensus', 'deficit', 'fatigue', 'hazard'],
  'reach a consensus＝「合意に達する」はセットでおぼえよう。discussion（話し合い）のゴール。');
V(27, '名詞', 'The government is spending far more money than it receives, so the budget ( ) keeps growing.', '政府は入ってくるよりずっと多くのお金を使っているので、財政（赤字）はふえ続けている。',
  ['deficit', 'consensus', 'remedy', 'tribute'],
  '使うお金＞入るお金 →「赤字」。反対は surplus（あまり・黒字）。');
V(28, '名詞', 'After running the marathon, Lisa was suffering from extreme ( ) and slept for 12 hours.', 'マラソンを走ったあと、リサはひどい（疲労）で12時間ねむった。',
  ['fatigue', 'surplus', 'verdict', 'incentive'],
  'マラソンのあと、12時間ねむった →「つかれ」。');
V(29, '名詞', 'Wet floors are a common ( ) in hospitals, so cleaners put up warning signs.', 'ぬれた床は病院でよくある（危険）なので、清掃員は注意の看板を立てる。',
  ['hazard', 'remedy', 'tribute', 'consensus'],
  'warning signs（注意の看板）を立てる理由→すべって危ない＝「危険なもの」。');
V(30, '名詞', 'My grandmother believes that honey and ginger are a good ( ) for a sore throat.', '祖母は、はちみつとしょうがはのどの痛みによく効く（治療法）だと信じている。',
  ['remedy', 'deficit', 'verdict', 'drawback'],
  'a remedy for ~＝「〜の治療法」。sore throat（のどの痛み）を治すもの。med は medicine（薬）と同じ仲間。');
V(31, '名詞', 'The concert was held as a ( ) to the famous singer who had died the year before.', 'そのコンサートは、前の年に亡くなった有名歌手への（追悼）として開かれた。',
  ['tribute', 'fatigue', 'scrutiny', 'deficit'],
  'as a tribute to ~＝「〜への敬意・追悼として」。亡くなった歌手のためのコンサート。');
V(32, '名詞', 'The farm produced a ( ) of tomatoes this year, so the family gave the extra ones to their neighbors.', '今年は農場でトマトが（あまる）ほどとれたので、家族は余分なものを近所の人にあげた。',
  ['surplus', 'hazard', 'verdict', 'tribute'],
  'the extra ones（余分なもの）がヒント→「あまり・余分」。sur（上に）＋plus（もっと）。');
V(33, '名詞', 'After listening to both sides, the jury returned a ( ) of "not guilty."', '両方の言い分を聞いたあと、陪審員は「無罪」の（評決）を出した。',
  ['verdict', 'incentive', 'surplus', 'fatigue'],
  'jury（陪審員）が出すもの→「評決」。ver（本当）＋dict（言う）＝本当のことを言う。');
V(34, '名詞', 'The company offers a cash ( ) to employees who come up with good ideas.', 'その会社は、よいアイデアを思いついた社員にお金の（ごほうび）を出している。',
  ['incentive', 'hazard', 'deficit', 'remedy'],
  'よいアイデアを出すとお金がもらえる→やる気を起こさせるもの＝「インセンティブ」。');
V(35, '名詞', 'The new medicine will be under careful ( ) by scientists before it can be sold.', 'その新薬は、販売される前に科学者たちのきびしい（調査）を受ける。',
  ['scrutiny', 'tribute', 'surplus', 'consensus'],
  'under scrutiny＝「きびしく調べられて」。動詞 scrutinize の名詞形。');
V(36, '名詞', 'Not being able to speak the local language was the biggest ( ) for Tom when he moved to Brazil.', 'ブラジルに引っこしたとき、現地のことばを話せないことがトムにとっていちばんの（障害）だった。',
  ['obstacle', 'incentive', 'verdict', 'remedy'],
  'ことばを話せない→困ること→「じゃまになるもの・障害」。');
V(37, '名詞', 'The scientist tested her ( ) that the plants would grow faster under blue light.', 'その科学者は、青い光の下では植物が速く育つだろうという自分の（仮説）を検証した。',
  ['hypothesis', 'deficit', 'tribute', 'hazard'],
  'tested（たしかめた）＋that 以下は「〜だろう」という予想→「仮説」。');
V(38, '名詞', 'As a ( ), the school asked all students to wash their hands before lunch.', '（予防策）として、学校は全生徒に昼食前の手洗いをお願いした。',
  ['precaution', 'verdict', 'surplus', 'hypothesis'],
  'as a precaution＝「念のため・予防として」。pre（前もって）＋caution（注意）。');
V(39, '名詞', 'The two neighbors had a long ( ) over where the fence between their gardens should be.', '2人の隣人は、庭の間のへいをどこに置くかで長い間（もめた）。',
  ['dispute', 'remedy', 'incentive', 'fatigue'],
  'a dispute over ~＝「〜をめぐる争い」。fence（へい）の場所でけんか。');
V(40, '名詞', 'The ( ) of water in the desert makes it difficult for plants to grow.', '砂漠では水が（不足して）いるので、植物は育ちにくい。',
  ['scarcity', 'consensus', 'tribute', 'precaution'],
  '砂漠で植物が育たない理由→水が「足りないこと」。scarce（少ない）の名詞形。');
V(41, '名詞', 'Emma blushed when her teacher paid her a ( ) on her beautiful handwriting.', 'きれいな字を先生に（ほめられて）、エマは顔を赤くした。',
  ['compliment', 'deficit', 'hazard', 'scrutiny'],
  'pay ~ a compliment＝「〜をほめる」。blushed（顔を赤くした）＋beautiful handwriting。');
V(42, '名詞', 'The only ( ) of living in the countryside is that the nearest store is 30 minutes away by car.', 'いなかに住むことのたった1つの（欠点）は、いちばん近い店まで車で30分かかることだ。',
  ['drawback', 'tribute', 'verdict', 'hypothesis'],
  '店まで遠い＝よくない点→「欠点」。');
V(43, '名詞', 'An ( ) of flu at the school forced it to close for a week.', 'インフルエンザの（発生）で、その学校は1週間休校になった。',
  ['outbreak', 'compliment', 'surplus', 'consensus'],
  'an outbreak of + 病気 ＝「〜の発生・流行」。句動詞 break out（急に起こる）と同じ仲間。');

// ---------- 形容詞 ----------
V(44, '形容詞', 'Kevin was ( ) to lend his new bike to his brother because he was afraid it would get damaged.', 'ケビンはこわされるのが心配で、新しい自転車を弟に貸すのは（気が進まなかった）。',
  ['reluctant', 'abundant', 'fragile', 'obsolete'],
  'be reluctant to do＝「〜するのに気が進まない」。because 以下の「心配だった」が理由。');
V(45, '形容詞', 'Fish are ( ) in this lake, so it is popular with people who like fishing.', 'この湖には魚が（たくさんいる）ので、釣り好きの人に人気だ。',
  ['abundant', 'reluctant', 'hostile', 'tedious'],
  '釣り好きに人気→魚が「たくさんいる」。');
V(46, '形容詞', 'Please be careful with that box. It contains ( ) glasses that can break easily.', 'その箱には気をつけて。かんたんに割れる（こわれやすい）グラスが入っているから。',
  ['fragile', 'abundant', 'obsolete', 'vigorous'],
  'that can break easily（かんたんに割れる）がそのまま答えの説明になっている。');
V(47, '形容詞', 'Fax machines have become almost ( ) because most people now send documents by email.', '今はほとんどの人がメールで書類を送るので、ファックスはほぼ（時代おくれ）になった。',
  ['obsolete', 'fragile', 'vigorous', 'reluctant'],
  '新しいもの（メール）ができて、古いもの（ファックス）が使われなくなった→「すたれた」。');
V(48, '形容詞', 'The cat became ( ) and started hissing when a strange dog came into the yard.', '知らない犬が庭に入ってくると、ねこは（敵意をむき出しにして）シャーッと言いはじめた。',
  ['hostile', 'tedious', 'abundant', 'transparent'],
  'hissing（シャーッとうなる）→「敵意のある」。');
V(49, '形容詞', 'Many students find writing the same words again and again ( ), so the teacher turned the lessons into games.', '多くの生徒は同じ単語を何度も書くのを（退屈だ）と思うので、先生は授業をゲームにした。',
  ['tedious', 'hostile', 'fragile', 'prominent'],
  'again and again（何度も）→あきる。先生がゲームにした理由。find A B「AをBだと思う」の形。');
V(50, '形容詞', 'Doctors recommend at least 30 minutes of ( ) exercise, such as running or swimming, three times a week.', '医者は、ランニングや水泳のような（はげしい）運動を週3回、少なくとも30分することをすすめている。',
  ['vigorous', 'obsolete', 'transparent', 'reluctant'],
  'running or swimming（ランニングや水泳）のような運動→「はげしい・活発な」。');
V(51, '形容詞', 'The mayor promised to be ( ) about how the city spends tax money, so she publishes all the details online.', '市長は税金の使い道について（かくしごとをしない）と約束し、くわしい内容をすべてネットで公開している。',
  ['transparent', 'fragile', 'hostile', 'tedious'],
  'publishes all the details（全部公開する）→中が見える＝「透明な・かくしごとのない」。');
V(52, '形容詞', 'A ( ) scientist who has won many awards will give a speech at the university.', 'たくさんの賞をとった（有名な）科学者が、大学で講演をする。',
  ['prominent', 'tedious', 'fragile', 'obsolete'],
  'won many awards（多くの賞をとった）→「有名な・著名な」。');
V(53, '形容詞', 'Since Mike never studied, it was almost ( ) that he would fail the test.', 'マイクはまったく勉強しなかったので、テストに落ちるのはほぼ（さけられなかった）。',
  ['inevitable', 'transparent', 'vigorous', 'abundant'],
  'never studied →落ちるのは「当然・さけられない」。it is inevitable that ~ の形でよく出る。');
V(54, '形容詞', 'Mr. Tanaka is a ( ) worker who checks every detail many times before finishing a job.', '田中さんは、仕事を終える前にすべての細かい点を何度も確認する（ていねいな）働き手だ。',
  ['meticulous', 'hostile', 'obsolete', 'abundant'],
  'checks every detail many times（細かいところを何度も確認）→「とても注意深い」。');
V(55, '形容詞', 'Small children and elderly people are especially ( ) to the heat in summer.', '小さな子どもやお年寄りは、夏の暑さにとくに（弱い）。',
  ['vulnerable', 'prominent', 'meticulous', 'transparent'],
  'be vulnerable to ~＝「〜に弱い・やられやすい」。to the heat とのセットに注目。');
V(56, '形容詞', 'The teacher was ( ) with the students who were late because the trains had stopped.', '先生は、電車が止まったせいで遅刻した生徒たちに（あまかった）。',
  ['lenient', 'fragile', 'inevitable', 'abundant'],
  '電車のせいの遅刻→しかられなかった→「きびしくない・寛大な」。');

// ---------- 副詞 ----------
V(57, '副詞', 'The music stopped ( ) when the power went out.', '停電したとき、音楽が（突然）止まった。',
  ['abruptly', 'vaguely', 'deliberately', 'unanimously'],
  'the power went out（停電した）→いきなり止まる。rupt＝こわれる（erupt 噴火する）。');
V(58, '副詞', "Sam didn't break the window by accident; he did it ( ) because he was angry.", 'サムは窓をうっかり割ったのではない。おこっていたので（わざと）割ったのだ。',
  ['deliberately', 'abruptly', 'vaguely', 'unanimously'],
  'by accident（うっかり）の反対→「わざと」。セミコロン（;）の前後は対比になっていることが多い。');
V(59, '副詞', 'I only ( ) remember my first day of kindergarten because it was so long ago.', 'ずっと昔のことなので、幼稚園の最初の日は（ぼんやりとしか）おぼえていない。',
  ['vaguely', 'unanimously', 'deliberately', 'abruptly'],
  'so long ago（ずっと昔）→はっきりおぼえていない＝「ぼんやりと」。');
V(60, '副詞', 'All 12 members agreed, so the proposal was passed ( ).', '12人全員が賛成したので、その提案は（満場一致で）可決された。',
  ['unanimously', 'vaguely', 'abruptly', 'deliberately'],
  'All 12 members agreed（全員賛成）→「満場一致で」。uni＝1つ（unicorn, uniform）。');

// ---------- 句動詞 ----------
V(61, '句動詞', 'Our team needs to ( ) a new idea for the school festival by Friday.', '私たちのチームは金曜日までに文化祭の新しいアイデアを（思いつか）なければならない。',
  ['come up with', 'put up with', 'run out of', 'look down on'],
  'a new idea を「思いつく」＝ come up with。アイデアが下から上へ（up）出てくるイメージ。');
V(62, '句動詞', "Mia couldn't ( ) the noise from the construction site anymore, so she went to the library to study.", 'ミアは工事現場の音にもう（がまんでき）なくなったので、図書館に勉強しに行った。',
  ['put up with', 'come up with', 'make up for', 'look up to'],
  "couldn't … anymore（もう〜できない）＋noise（騒音）→「がまんする」。");
V(63, '句動詞', "We've ( ) milk, so could you buy some on your way home?", '牛乳を（切らして）しまったから、帰りに買ってきてくれる？',
  ['run out of', 'put up with', 'looked up to|look up to', 'carried out|carry out'],
  '「買ってきて」とたのむ理由→もうない＝ run out of。過去分詞も run のまま。');
V(64, '句動詞', 'Many young players ( ) the team captain because he always works the hardest.', 'キャプテンはいつもいちばん努力しているので、多くの若い選手が彼を（尊敬して）いる。',
  ['look up to', 'look down on', 'run out of', 'turn down'],
  'いちばん努力している人→見上げる（up）＝「尊敬する」。反対は look down on。');
V(65, '句動詞', 'It is wrong to ( ) people just because they are poor.', 'まずしいというだけで人を（見下す）のはまちがっている。',
  ['look down on', 'look up to', 'carry out', 'make up for'],
  'It is wrong（まちがっている）→悪いこと→「見下す」。');
V(66, '句動詞', 'Ryan worked extra hours on Saturday to ( ) the time he had lost when he was sick.', 'ライアンは、病気でむだにした時間を（取りもどす）ために土曜日に残業した。',
  ['make up for', 'put up with', 'turn down', 'give in to|give in'],
  'the time he had lost（失った時間）を補う→「うめ合わせる」。');
V(67, '句動詞', 'The scientists ( ) an experiment to see how plants react to music.', '科学者たちは、植物が音楽にどう反応するかを調べる実験を（行った）。',
  ['carried out|carry out', 'turned down|turn down', 'broke out|break out', 'gave in|give in'],
  'carry out an experiment / a survey（実験・調査を行う）は超定番セット。');
V(68, '句動詞', 'Jessica ( ) the job offer because she did not want to move to another city.', 'ほかの町に引っこしたくなかったので、ジェシカはその仕事の話を（断った）。',
  ['turned down|turn down', 'carried out|carry out', 'broke out|break out', 'looked up to|look up to'],
  '引っこしたくない→ offer（申し出）を「断る」。turn down＝ refuse/reject。');
V(69, '句動詞', "A fire ( ) in the kitchen of a restaurant last night, but no one was hurt.", '昨夜レストランの厨房で火事が（起こった）が、けが人はいなかった。',
  ['broke out|break out', 'turned down|turn down', 'gave in|give in', 'put off|put off'],
  'fire, war, disease が「急に起こる」は break out。主語が A fire なのがヒント。');
V(70, '句動詞', 'Because of the heavy rain, the baseball game was ( ) until next Sunday.', '大雨のため、野球の試合は次の日曜日まで（延期された）。',
  ['put off', 'broken out|break out', 'given in|give in', 'carried out|carry out'],
  'until next Sunday（次の日曜まで）→先にのばす＝「延期する」。中止なら until はつかない。');
V(71, '句動詞', 'At first, the parents said no, but they finally ( ) and bought their son a puppy.', '最初、両親はだめだと言ったが、ついに（折れて）息子に子犬を買ってあげた。',
  ['gave in|give in', 'broke out|break out', 'put off|put off', 'stood out|stand out'],
  'said no → finally（ついに）→ bought（買った）＝反対していたのに「折れた」。');
V(72, '句動詞', 'I spent an hour trying to ( ) how to use the new app.', '新しいアプリの使い方を（理解しよう）として1時間かかった。',
  ['figure out', 'break out', 'give in', 'look down on'],
  'how to use ~（〜の使い方）を「理解する・解き明かす」。');
V(73, '句動詞', 'With her bright red coat, Hannah really ( ) in the crowd.', '明るい赤のコートを着ていたので、ハンナは人ごみの中でとても（目立って）いた。',
  ['stood out|stand out', 'figured out|figure out', 'put off|put off', 'ran out of|run out of'],
  'bright red coat（真っ赤なコート）＋in the crowd →「目立つ」。');
V(74, '句動詞', 'The school trip was ( ) because a typhoon was coming.', '台風が近づいていたので、遠足は（中止された）。',
  ['called off|call off', 'stood out|stand out', 'broken out|break out', 'looked up to|look up to'],
  '台風→行事を「中止する」＝ call off（＝cancel）。');
V(75, '句動詞', 'Many families ( ) hard times after the factory in their town closed.', '町の工場が閉鎖されたあと、多くの家族が苦しい時期を（経験した）。',
  ['went through|go through', 'stood out|stand out', 'called off|call off', 'came up with|come up with'],
  'hard times（苦しい時期）を「経験する・のりこえる」＝ go through。');
V(76, '句動詞', 'The invention of the smartphone has ( ) big changes in how people communicate.', 'スマートフォンの発明は、人々のコミュニケーションの方法に大きな変化を（もたらした）。',
  ['brought about|bring about', 'gone through|go through', 'called off|call off', 'given in|give in'],
  'big changes を「もたらす・引き起こす」＝ bring about（＝cause）。');
V(77, '句動詞', 'The students ( ) a club to help clean the beach every month.', '生徒たちは、毎月海岸のそうじをするクラブを（立ち上げた）。',
  ['set up|set up', 'brought about|bring about', 'stood out|stand out', 'went through|go through'],
  'a club を「作る・設立する」＝ set up。');
V(78, '句動詞', 'The doctor did some tests to ( ) the possibility of a broken bone.', '医者は骨折の可能性を（除外する）ためにいくつか検査をした。',
  ['rule out', 'set up', 'stand out', 'give in'],
  'rule out the possibility（可能性をなくす）はセット。検査で「骨折ではない」と確かめる。');
V(79, '句動詞', "When Mr. Sato retired, his daughter ( ) the family business.", '佐藤さんが引退したとき、娘が家業を（引きついだ）。',
  ['took over|take over', 'ruled out|rule out', 'stood out|stand out', 'ran out of|run out of'],
  'retired（引退した）→だれかが「引きつぐ」＝ take over。');
V(80, '句動詞', 'Because of falling sales, the company had to ( ) 200 workers.', '売り上げが下がったため、その会社は200人の従業員を（解雇し）なければならなかった。',
  ['lay off', 'take over', 'stand out', 'bring about'],
  'falling sales（売り上げ減少）→ workers を「解雇する」＝ lay off。');

// 句動詞の前置詞・副詞のイメージ
const PARTICLES = [
  { p: 'up', img: '⬆️ 上へ／すっかり・完全に', ex: 'come up with（思いつく）, set up（立ち上げる）, look up to（尊敬する）, show up（現れる）, keep up with（ついていく）' },
  { p: 'out', img: '📤 外へ出る／最後まで・なくなる', ex: 'break out（起こる）, carry out（やりとげる）, run out of（使いきる）, figure out（解き明かす）, point out（指摘する）' },
  { p: 'off', img: '✂️ はなれる／止まる・切れる', ex: 'put off（延期する）, call off（中止する）, lay off（解雇する）' },
  { p: 'down', img: '⬇️ 下へ／へらす・ことわる', ex: 'turn down（断る）, look down on（見下す）' },
  { p: 'over', img: '🌈 こえて向こうへ／うつる', ex: 'take over（引きつぐ）, get over（立ち直る）' },
  { p: 'through', img: '🚇 通りぬける／最後まで', ex: 'go through（経験する）, get through（のりきる）' },
  { p: 'in', img: '📥 中に入る／相手の側に入る', ex: 'give in（折れる）, hand in（提出する）' },
  { p: 'across', img: '↔️ 横切って／ばったり', ex: 'come across（偶然見つける）' },
  { p: 'with', img: '🤝 いっしょに・相手にして', ex: 'deal with（対処する）, put up with（がまんする）' },
  { p: 'about', img: '🌀 まわりに／出現させる', ex: 'bring about（引き起こす）, come about（起こる）' },
];
