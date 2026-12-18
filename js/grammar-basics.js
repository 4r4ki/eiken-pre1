// 🔰 文法のことば（ゼロから）：文法の説明を読むための「前提のことば」を教えるレッスンと、ことばじてん
// grammar.js のあとに読みこむ。レッスンは GRAMMAR の先頭に入るので、きょうのクエストでも最初に出る。
(function () {
  const L = (id, icon, title, why, feel, rules, tips, ex, qs) => ({ id, icon, title, why, feel, rules, tips, ex, qs, basic: true });
  const C = (q, ja, opts, exp, why) => ({ t: 'choice', q, ja, opts, exp, why });
  const J = (s, ok, fix, exp) => ({ t: 'judge', s, ok, fix, exp });

  const LESSONS = [
    L('b1', '🧱', '単語のグループ①：名詞と動詞',
      '文法の説明には「名詞」「動詞」ということばが何度も出てきます。この2つがわかるだけで、説明がぐっと読みやすくなります。',
      'dog, school, idea のような「ものの名前」と、run, eat, think のような「すること」。英語を聞くとき、もう自然に区別できています。それに<b>名前をつけるだけ</b>です。',
      [
        { h: '名詞（めいし）＝ものの名前', b: '人・もの・場所・ことがらの名前。<br><b>dog</b>（犬）／ <b>Tokyo</b> ／ <b>water</b>（水）／ <b>happiness</b>（しあわせ）<br>前に <b>a</b> や <b>the</b> をつけられたら、名詞のことが多い。' },
        { h: '動詞（どうし）＝すること', b: '<b>run</b>（走る）／ <b>eat</b>（食べる）／ <b>think</b>（考える）／ <b>have</b>（持っている）<br>じつは <b>is / am / are</b> も動詞のなかまです（次のレッスンでくわしく）。' },
        { h: '品詞（ひんし）＝単語のグループの名前', b: '名詞・動詞のような「単語のグループ分け」を<b>品詞</b>といいます。このあと、形容詞・副詞・前置詞・接続詞が出てきます。' },
        { h: '同じ単語が、名詞にも動詞にもなる', b: 'I <b>play</b> soccer.（動詞：する）<br>We watched a <b>play</b>.（名詞：劇）<br>→ 文の中で<b>どんな役目</b>をしているかで決まる。' },
      ],
      ['名詞チェック：前に the をつけて「the ○○」と言えたら名詞。', '動詞チェック：前に I をつけて「I ○○.」と言えたら動詞。', '語彙問題でも、空所に入るのが名詞か動詞かがわかると、選択肢を2つにしぼれることがある。'],
      [['My dog eats rice every day.', '私の犬は毎日ごはんを食べる。（名詞：dog, rice ／ 動詞：eats）'], ['We need more information.', 'もっと情報が必要だ。（名詞：information ／ 動詞：need）'], ['They play the piano.', '彼らはピアノをひく。（名詞：piano ／ 動詞：play）']],
      [
        C('名詞（ものの名前）はどれ？', 'the をつけて言えるのはどれ？', ['information', 'decide', 'quickly', 'beautiful'], '<b>information</b>（情報）はものごとの名前 → 名詞。the information と言える。', ['decide（決める）は「すること」→ 動詞。', 'quickly（すばやく）は「どんなふうに」→ 副詞（次のレッスン）。', 'beautiful（美しい）は「ようす」→ 形容詞（次のレッスン）。']),
        C('動詞（すること）はどれ？', 'I をつけて「I ○○.」と言えるのはどれ？', ['protect', 'protection', 'careful', 'often'], '<b>protect</b>（守る）は「すること」→ 動詞。I protect ～. と言える。', ['protection（保護）は名詞。-tion で終わる単語は名詞が多い。', 'careful（注意深い）はようす → 形容詞。', 'often（よく）は「どれくらい」→ 副詞。']),
        C('They ( ) soccer after school.', '彼らは放課後サッカーをする。（空所には動詞が入る）', ['play', 'player', 'playground', 'playful'], 'They（彼らは）のあとには「すること」→ 動詞 <b>play</b>。', ['player（選手）は人の名前 → 名詞。', 'playground（遊び場）は場所の名前 → 名詞。', 'playful（遊び好きな）はようす → 形容詞。']),
        C('The ( ) was very exciting.', 'その試合はとてもわくわくした。（空所には名詞が入る）', ['game', 'enjoy', 'quickly', 'win'], 'The のあとには名詞 → <b>game</b>（試合）。', ['enjoy（楽しむ）は動詞。the enjoy とは言わない。', 'quickly（すばやく）は副詞。', 'win（勝つ）は動詞。']),
      ]),

    L('b11', '🟰', 'is / am / are の正体：be動詞',
      'is / am / are は、英語でいちばんよく使う動詞です。文法の説明では「<b>be動詞</b>（ビーどうし）」という名前で何度も出てきます。「be ＋ ～ing」「be ＋ 動詞の3つめの形」のように、説明に出てくる <b>be</b> も、これのことです。',
      'I am a student. ／ She is happy. ／ They are in the park. 耳では毎日聞いている is / am / are。実はこれ、ぜんぶ<b>同じ1つの動詞</b>が、形を変えたものなのです。',
      [
        { h: 'be動詞（ビーどうし）＝ is / am / are / was / were / be の家族', b: '形はちがっても、ぜんぶ同じ1つの動詞です。<br>辞書にのっている<b>もとの形が be</b> なので、家族まとめて「<b>be動詞</b>」とよびます。<br>be動詞ではないふつうの動詞（play, eat, run …）は「<b>一般動詞</b>（いっぱんどうし）」とよびます。' },
        { h: '意味は2つ：「＝（イコール）」と「いる・ある」', b: 'I <b>am</b> a student.（私 ＝ 生徒）<br>She <b>is</b> happy.（彼女 ＝ うれしい）<br>The cat <b>is</b> under the table.（ネコはテーブルの下に<b>いる</b>）' },
        { h: 'だれの話か（文の主人公）で形が決まる', b: '<b>I</b>（私）→ 今：<b>am</b> ／ 前：<b>was</b><br><b>he, she, it, 1人・1つのもの</b> → 今：<b>is</b> ／ 前：<b>was</b><br><b>you, we, they, 2つ以上のもの</b> → 今：<b>are</b> ／ 前：<b>were</b><br>will や can のうしろ・to のうしろ → <b>be</b>（I will <b>be</b> … ／ I want to <b>be</b> …）' },
        { h: 'ほかの形と組んで、ちがう意味になる', b: '<b>be ＋ ～ing</b> →「している最中」：I <b>am reading</b>.（読んでいる）<br><b>be ＋ 3つめの形</b> →「～される」：It <b>was made</b> in Japan.（日本で作られた）<br>→ どちらもあとのレッスンでくわしく。説明に「be」と出てきたら、is / am / are / was / were のどれかのこと。' },
        { h: '「～ではない」「～ですか？」の作り方が、一般動詞とちがう', b: 'be動詞：He <b>is not</b> busy. ／ <b>Is</b> he busy?（be動詞を前に出すだけ）<br>一般動詞：He <b>does not</b> play. ／ <b>Does</b> he play?（do / does を使う）' },
      ],
      ['「be動詞」と聞いたら「is / am / are / was / were のこと」と思えばOK。', '文の中で「＝（イコール）」に置きかえて意味が通れば、be動詞の文。', 'be動詞と一般動詞は、ふつう同じ文に2つならべない。✕ I am play soccer. → ○ I play soccer.', 'I am → I\'m、He is → He\'s と短くなるのも be動詞。英作文では短くしないで書く。'],
      [['My mother is a nurse.', '母は看護師だ。（母 ＝ 看護師）'], ['We were at home yesterday.', '私たちはきのう家にいた。（were ＝ いた）'], ['I want to be a scientist.', '私は科学者になりたい。（to のうしろは be）']],
      [
        C('be動詞はどれ？', 'is / am / are の家族はどれ？', ['are', 'play', 'have', 'do'], '<b>are</b> は be動詞の家族（is / am / are / was / were / be）。', ['play（する）は一般動詞。', 'have（持っている）は一般動詞。', 'do（する）は一般動詞。「～ではない」「～ですか？」を作るときにも使う。']),
        C('My brothers ( ) very tall.', '私の兄弟たちはとても背が高い。', ['are', 'is', 'am', 'be'], 'brothers は2人以上（s がついている）→ <b>are</b>。', ['is は1人・1つのとき。brothers は2人以上。', 'am は I（私）のときだけ。', 'be はもとの形。will be / to be のときに使う。']),
        C('I ( ) at the library yesterday.', '私はきのう図書館にいた。', ['was', 'were', 'am', 'is'], 'yesterday（きのう）＝前のこと、「私（I）」の話 → <b>was</b>。', ['were は you, we, they など2人以上のときの「前」の形。', 'am は今のこと。yesterday と合わない。', 'is は he / she / it のときの今の形。']),
        C('( ) she a teacher?', '彼女は先生ですか？', ['Is', 'Does', 'Do', 'Are'], '「彼女 ＝ 先生？」→ be動詞の文。she なので <b>Is</b> を前に出す。', ['Does は一般動詞の文で使う（Does she teach?）。', 'Do も一般動詞の文で使う。', 'Are は you, we, they などのとき。']),
        J('I am play soccer every day.', false, 'I play soccer every day.', 'be動詞（am）と一般動詞（play）を2つならべている。毎日の習慣なら <b>I play</b>。「今している最中」なら I am play<b>ing</b>。'),
      ]),

    L('b2', '🎨', '単語のグループ②：形容詞と副詞',
      '語彙問題（大問1）は、同じ意味の仲間でも品詞がちがう選択肢がならぶことがあります。形容詞と副詞の区別は、文法の説明にもよく出てきます。',
      'a <b>big</b> dog（大きい犬）、run <b>fast</b>（速く走る）。「どんな？」と「どんなふうに？」のちがいです。',
      [
        { h: '形容詞（けいようし）＝名詞をくわしくする', b: '「どんな？」に答える。<br>a <b>big</b> dog ／ an <b>important</b> meeting ／ The dog is <b>big</b>.' },
        { h: '副詞（ふくし）＝名詞以外をくわしくする', b: '「どんなふうに？・どれくらい？・いつ？」に答える。<br>run <b>fast</b>（動詞をくわしく）／ <b>very</b> big（形容詞をくわしく）／ <b>Fortunately</b>, it stopped raining.（文全体をくわしく）' },
        { h: '-ly で終わる単語は、たいてい副詞', b: 'quick → <b>quickly</b> ／ careful → <b>carefully</b> ／ fluent → <b>fluently</b>' },
        { h: '単語の「しっぽ」で品詞がわかる', b: '名詞：-tion, -ment, -ness, -ity（information, development, kindness）<br>形容詞：-ful, -ous, -ive, -al, -able（careful, dangerous, active, natural）<br>副詞：-ly ／ 動詞：-ize, -en, -fy（realize, widen, simplify）<br>→ くわしくは「🧬 語根ラボ」の「尾」。' },
      ],
      ['形容詞は「名詞の友だち」、副詞は「それ以外の友だち」。', '迷ったら、くわしくしている相手をさがす。相手が名詞なら形容詞、動詞なら副詞。', 'very, really, quite, extremely は副詞。うしろの形容詞をくわしくする。'],
      [['She is a careful driver.', '彼女は注意深い運転手だ。（形容詞 careful → 名詞 driver をくわしく）'], ['She drives carefully.', '彼女は注意深く運転する。（副詞 carefully → 動詞 drives をくわしく）'], ['The test was extremely difficult.', 'テストはとてもむずかしかった。（副詞 extremely → 形容詞 difficult をくわしく）']],
      [
        C('She speaks English very ( ).', '彼女はとても流ちょうに英語を話す。', ['fluently', 'fluent', 'fluency', 'fluents'], '動詞 speaks を「どんなふうに？」とくわしくする → 副詞 <b>fluently</b>（-ly）。', ['fluent は形容詞。名詞をくわしくする（a fluent speaker）。', 'fluency（流ちょうさ）は名詞。', 'fluents という単語はない。']),
        C('It was a ( ) decision.', 'それは注意深い決断だった。', ['careful', 'carefully', 'care', 'cares'], '名詞 decision を「どんな？」とくわしくする → 形容詞 <b>careful</b>。', ['carefully は副詞。名詞はくわしくできない。', 'care（注意・世話）は名詞・動詞。', 'cares は動詞の形。']),
        C('development の品詞は？（しっぽに注目）', 'development：発達・開発', ['名詞', '動詞', '形容詞', '副詞'], '<b>-ment</b> で終わる単語は名詞。develop（動詞）＋ -ment → 名詞。', ['動詞は develop。-ment がつくと名詞になる。', '形容詞のしっぽは -ful, -ous, -ive など。', '副詞のしっぽは -ly。']),
        C('The plan was ( ) successful.', 'その計画は非常にうまくいった。', ['extremely', 'extreme', 'extremity', 'extremes'], '形容詞 successful を「どれくらい？」とくわしくする → 副詞 <b>extremely</b>。', ['extreme は形容詞。形容詞を形容詞でくわしくはできない。', 'extremity（先端・極限）は名詞。', 'extremes は名詞に s がついた形。']),
      ]),

    L('b3', '🦴', '文の骨組み：主語と動詞',
      '長い文を読むときも、英作文を書くときも、まず<b>文の骨組み</b>を見つけるのが基本です。「主語」は文法の説明でいちばんよく出てくることばです。',
      '英語の文には、ほぼかならず「<b>だれが・何が</b>」と「<b>どうする</b>」が入っています。I run. も、長い文も、骨組みは同じです。',
      [
        { h: '主語（しゅご）＝「だれが・何が」', b: '文の主人公。名詞が入る。<br><u>I</u> run. ／ <u>My brother</u> plays the piano. ／ <u>The idea</u> sounds good.' },
        { h: '動詞＝「どうする・どうだ」', b: '主語のすぐあとに来ることが多い。<br>I <b>run</b>. ／ My brother <b>plays</b> the piano. ／ The idea <b>sounds</b> good.' },
        { h: '目的語（もくてきご）＝動詞の「～を・～に」', b: 'I eat <i>bread</i>.（パンを）／ She told <i>me</i> the news.（私に・そのニュースを）' },
        { h: '主語が長くなることもある', b: '<u>The boy who lives next door</u> <b>is</b> kind.（となりに住んでいる男の子は親切だ）<br>→ 長い文は、まず<b>動詞</b>を見つけて、その前のかたまりを主語と考える。' },
      ],
      ['「Because ～.」「When ～.」だけでは、骨組み（主語＋動詞）が足りない文になる。英作文でよくあるミス。', '長文で迷ったら、動詞に下線を引く → その前が主語。', '主語になれるのは名詞（とそのかたまり）。'],
      [['My older sister works at a hospital.', '姉は病院で働いている。（主語：My older sister ／ 動詞：works）'], ['Many people in Japan enjoy hot springs.', '日本の多くの人は温泉を楽しむ。（主語：Many people in Japan ／ 動詞：enjoy）'], ['The book on the table is mine.', 'テーブルの上の本は私のだ。（主語：The book on the table ／ 動詞：is）']],
      [
        C('My older sister works at a hospital. ― 主語は？', '姉は病院で働いている。', ['My older sister', 'works', 'a hospital', 'at'], '「だれが？」→ <b>My older sister</b>（姉は）。', ['works は動詞（どうする）。', 'a hospital は「どこで」の一部。主人公ではない。', 'at は「～で」と場所を表すことば。']),
        C('Many people in Japan enjoy hot springs. ― 動詞は？', '日本の多くの人は温泉を楽しむ。', ['enjoy', 'people', 'Japan', 'hot springs'], '「どうする？」→ <b>enjoy</b>（楽しむ）。', ['people（人々）は名詞。主語の中心。', 'Japan は場所の名前（名詞）。', 'hot springs（温泉）は目的語（～を）。']),
        C('The book on the table is mine. ― 主語は？', 'テーブルの上の本は私のだ。', ['The book on the table', 'the table', 'is', 'mine'], '動詞 is の前のかたまり全部 → <b>The book on the table</b>。中心は book。', ['the table だけでは「テーブルは私のだ」になってしまう。', 'is は動詞。', 'mine（私のもの）は「どうだ」の中身。']),
        J('Because it was raining.', false, 'We stayed home because it was raining.', '主語＋動詞の骨組み（We stayed）がない。Because ～ だけでは文にならない。'),
      ]),

    L('b4', '🔌', 'つなぐことば：前置詞と接続詞（句と節）',
      'although と despite、because と because of のちがいは、準1級の長文や英作文でよく出ます。説明に出てくる「前置詞」「接続詞」「句」「節」を、ここで覚えます。',
      'in the box（箱の中に）と、because it rained（雨がふったので）。うしろが「名詞だけ」か「主語＋動詞のある文」かのちがいです。',
      [
        { h: '前置詞（ぜんちし）＝名詞の「前に置く」ことば', b: '<b>in</b> the box ／ <b>at</b> school ／ <b>during</b> the summer ／ <b>despite</b> the rain ／ <b>because of</b> the rain<br>→ うしろは<b>名詞</b>（のかたまり）。' },
        { h: '接続詞（せつぞくし）＝文と文をつなぐことば', b: '<b>and</b> ／ <b>but</b> ／ <b>because</b> ／ <b>although</b> ／ <b>when</b> ／ <b>if</b> ／ <b>while</b><br>→ うしろは<b>主語＋動詞</b>のある文。' },
        { h: '句（く）と節（せつ）', b: '<b>句</b>＝主語＋動詞が<b>入っていない</b>かたまり：because of <u>the rain</u>, in the morning<br><b>節</b>＝主語＋動詞が<b>入っている</b>かたまり：because <u>it rained</u>, when <u>I was</u> a child' },
        { h: 'よく出るペア', b: 'because（接続詞）＋文 ⇔ because of（前置詞）＋名詞<br>although（接続詞）＋文 ⇔ despite（前置詞）＋名詞<br>while（接続詞）＋文 ⇔ during（前置詞）＋名詞' },
      ],
      ['空所のうしろに動詞があるか見る。動詞があれば接続詞、なければ前置詞。', '前置詞は「前に置く」と漢字のまま覚える。接続詞は「接続（つなぐ）」ことば。', '句＝くっついているだけのかたまり、節＝主語と動詞がそろった小さな文、と覚える。'],
      [['We stayed home because of the rain.', '雨のために家にいた。（because of ＋ 名詞）'], ['We stayed home because it was raining.', '雨がふっていたので家にいた。（because ＋ 主語＋動詞）'], ['Although it was cold, we went swimming.', '寒かったけれど、泳ぎに行った。（although ＋ 主語＋動詞）']],
      [
        C('We stayed home ( ) the rain.', '雨のために家にいた。', ['because of', 'because', 'although', 'when'], 'うしろは the rain（名詞だけ、動詞なし）→ 前置詞 <b>because of</b>。', ['because は接続詞。うしろに主語＋動詞が必要（because it rained）。', 'although は接続詞。うしろに主語＋動詞が必要。意味も「けれど」で合わない。', 'when は接続詞。うしろに主語＋動詞が必要。']),
        C('We stayed home ( ) it was raining.', '雨がふっていたので家にいた。', ['because', 'because of', 'despite', 'during'], 'うしろに it was（主語＋動詞）がある → 接続詞 <b>because</b>。', ['because of は前置詞。うしろは名詞だけ。', 'despite は前置詞。意味も「にもかかわらず」で合わない。', 'during は前置詞（～の間）。うしろは名詞だけ。']),
        C('前置詞はどれ？', 'うしろに名詞だけを置くことば', ['during', 'while', 'although', 'because'], '<b>during</b> the summer（夏の間）→ うしろは名詞だけ。前置詞。', ['while は接続詞（while I was sleeping）。', 'although は接続詞。', 'because は接続詞。']),
        C('I went out ( ) it was cold.', '寒かったけれど、外に出た。', ['although', 'despite', 'in spite of', 'during'], 'うしろに it was（主語＋動詞）→ 接続詞 <b>although</b>（～だけれど）。', ['despite は前置詞。despite the cold なら正しい。', 'in spite of も前置詞。うしろは名詞だけ。', 'during は前置詞で、意味も合わない。']),
      ]),

    L('b5', '🔢', '1つ？2つ以上？：単数・複数と「3単現の s」',
      '英作文の「文法」の観点で、いちばん点を引かれやすいのがここです。話すときは気にならなくても、書くときはチェックが必要です。',
      '会話では He play… と言ってもだいたい通じます。でも書くときは <b>He plays</b>。この s にはちゃんと名前があります。',
      [
        { h: '単数（たんすう）と複数（ふくすう）', b: '単数＝1つ：a book ／ 複数＝2つ以上：books<br>形が変わるものもある：child → <b>children</b> ／ person → <b>people</b> ／ phenomenon → <b>phenomena</b>' },
        { h: '数えられない名詞', b: 'water, information, advice, homework, furniture は<b>s をつけない</b>。a もつけない。<br>a lot of information ／ some advice' },
        { h: '人称（にんしょう）', b: '1人称＝話している自分：I, we ／ 2人称＝話し相手：you<br>3人称＝それ以外ぜんぶ：he, she, it, they, Ken, my mother, the dog …' },
        { h: '3単現の s（さんたんげんのエス）', b: '<b>3</b>人称・<b>単</b>数・<b>現</b>在（今の話）のとき、動詞に s をつける。<br>He <b>plays</b>. ／ My mother <b>works</b>. ／ The dog <b>runs</b>.<br>have → <b>has</b>、go → <b>goes</b>、study → <b>studies</b>' },
      ],
      ['3単現の s は「主語が I と you 以外の1人・1つ」で「今の話」のとき。', '主語が長いときは、中心の名詞で決める：The students in this class <b>study</b>.（中心は students＝複数）', '書き終わったら、主語と動詞のペアを指でたどって s をチェック。'],
      [['My father drinks coffee every morning.', '父は毎朝コーヒーを飲む。（3単現の s）'], ['There are many children in the park.', '公園にたくさんの子どもがいる。（child の複数形）'], ['She gave me some useful advice.', '彼女は役に立つアドバイスをくれた。（advice は数えられない）']],
      [
        C('My father ( ) coffee every morning.', '父は毎朝コーヒーを飲む。', ['drinks', 'drink', 'drinking', 'to drink'], '主語 My father は3人称・単数、every morning は今の習慣 → <b>drinks</b>。', ['drink では s がたりない（3単現）。', 'drinking だけでは動詞にならない（is drinking なら別の意味）。', 'to drink は動詞として使えない。']),
        C('There are many ( ) in the park.', '公園にたくさんの子どもがいる。', ['children', 'child', 'childs', 'a child'], 'many（たくさん）→ 複数。child の複数形は <b>children</b>。', ['child は単数。many と合わない。', 'childs という形はない。', 'a child は1人。many と合わない。']),
        C('The students in this class ( ) very hard.', 'このクラスの生徒たちはとても熱心に勉強する。', ['study', 'studies', 'studying', 'to study'], '主語の中心は students（複数）→ s をつけない <b>study</b>。class にまどわされない。', ['studies は主語が単数のときの形。中心は students。', 'studying だけでは動詞にならない。', 'to study は動詞として使えない。']),
        J('She have two brothers.', false, 'She has two brothers.', 'She は3人称・単数 → have ではなく <b>has</b>。'),
      ]),

    L('b6', '🔤', '動詞の3つの形：原形・過去形・過去分詞',
      '「過去分詞」は文法の説明で一番よく出てくることばのひとつです。受け身・現在完了・分詞など、たくさんのルールの土台になります。',
      'eat・ate・eaten、go・went・gone。耳で「なんとなく」知っている3つの音に、<b>1つめ・2つめ・3つめ</b>の名前をつけます。',
      [
        { h: '動詞には3つの形がある', b: '① <b>原形</b>（げんけい）＝もとの形：eat<br>② <b>過去形</b>（かこけい）＝「～した」：ate<br>③ <b>過去分詞</b>（かこぶんし）＝3つめの形：eaten<br>→ 「イート・エイト・イートゥン」とリズムで覚える。' },
        { h: '規則動詞：-ed をつけるだけ', b: 'play → played → played ／ study → studied → studied<br>→ 過去形と過去分詞が<b>同じ形</b>。' },
        { h: '不規則動詞：形が変わる', b: 'go → went → <b>gone</b> ／ write → wrote → <b>written</b> ／ take → took → <b>taken</b><br>see → saw → <b>seen</b> ／ break → broke → <b>broken</b> ／ make → made → <b>made</b>' },
        { h: '過去分詞は「ひとりでは使わない」', b: '<b>have</b> ＋ 過去分詞 → 「～したことがある・～してしまった」（現在完了）<br><b>be</b> ＋ 過去分詞 → 「～される」（受け身）<br>名詞 ＋ 過去分詞 → 「～された○○」<br>→ 次の次のレッスンでくわしく。' },
      ],
      ['過去分詞＝「3つめの形」と覚えればOK。名前はむずかしいけれど中身はシンプル。', '不規則動詞は声に出して3つセットで。🔊を使ってリズムで覚える。', '原形は「辞書にのっている形」。to のうしろや will のうしろは原形。'],
      [['I have eaten sushi many times.', '私は何度もすしを食べたことがある。（have ＋ eaten）'], ['This letter was written by my grandmother.', 'この手紙は祖母によって書かれた。（was ＋ written）'], ['He went to the library yesterday.', '彼はきのう図書館へ行った。（過去形 went）']],
      [
        C('write の過去分詞（3つめの形）は？', 'write → wrote → ?', ['written', 'wrote', 'writing', 'writes'], 'write → wrote → <b>written</b>。', ['wrote は過去形（2つめの形）。', 'writing は ～ing の形（別のレッスン）。', 'writes は3単現の s がついた形。']),
        C('go の過去形（2つめの形）は？', 'go → ? → gone', ['went', 'gone', 'goed', 'going'], 'go → <b>went</b> → gone。', ['gone は過去分詞（3つめの形）。', 'goed という形はない（不規則動詞）。', 'going は ～ing の形。']),
        C('This letter was ( ) by my grandmother.', 'この手紙は祖母によって書かれた。', ['written', 'wrote', 'write', 'writing'], 'was（be）＋ 過去分詞 → 「～された」。<b>written</b>。', ['wrote は過去形。be のうしろには置けない。', 'write は原形。was write とは言わない。', 'was writing は「書いていた」で、by my grandmother と合わない。']),
        C('I have already ( ) lunch.', '私はもう昼ごはんを食べてしまった。', ['eaten', 'ate', 'eat', 'eating'], 'have ＋ 過去分詞 → <b>eaten</b>。', ['ate は過去形。have のうしろには置けない。', 'eat は原形。have eat とは言わない。', 'have eating とは言わない。']),
      ]),

    L('b7', '🏃', '～ing の形：進行形・動名詞・現在分詞',
      '～ing は3つの役目があり、文法の説明では「進行形」「動名詞」「現在分詞」という名前で出てきます。どれも耳ではよく知っている形です。',
      'I am reading.（読んでいる）、I like reading.（読むことが好き）、a crying baby（泣いている赤ちゃん）。全部 reading / crying ですが、役目がちがいます。',
      [
        { h: '① be ＋ ～ing ＝「～している最中」（進行形）', b: 'be は be動詞（is / am / are / was / were）のこと。<br>I <b>am reading</b> a book. ／ She <b>was sleeping</b> when I called.' },
        { h: '② 名詞として「～すること」（動名詞）', b: '<b>Swimming</b> is fun.（泳ぐことは楽しい）／ I enjoy <b>reading</b>.（読むことを楽しむ）<br>→ 動詞が名詞に変身したもの。だから「動・名詞」。' },
        { h: '③ 名詞をくわしく「～している○○」（現在分詞）', b: 'the <b>crying</b> baby（泣いている赤ちゃん）／ the girl <b>playing</b> the piano（ピアノをひいている女の子）' },
        { h: '分詞（ぶんし）＝現在分詞と過去分詞', b: '～ing（現在分詞）と、3つめの形（過去分詞）をまとめて<b>分詞</b>とよぶ。どちらも「形容詞のように名詞をくわしくできる」動詞の形。' },
      ],
      ['見分け方：前に be があれば進行形。主語や目的語の場所にあれば動名詞。名詞の前後にくっついていれば現在分詞。', '～ing は「生き生きと動いている」イメージ、過去分詞は「されてしまった」イメージ。', 'enjoy / finish / avoid のうしろは ～ing（動名詞）。くわしくは文法ユニット「to ～ と ～ing」。'],
      [['Look at the flying bird.', '飛んでいる鳥を見て。（現在分詞）'], ['I finished doing my homework.', '宿題をやり終えた。（動名詞）'], ['She is writing a letter now.', '彼女は今手紙を書いている。（進行形）']],
      [
        C('I enjoy ( ) comics.', '私はマンガを読むのが好きだ。', ['reading', 'read', 'to read', 'reads'], 'enjoy のうしろは「～すること」の動名詞 → <b>reading</b>。', ['read は原形。enjoy read とは言わない。', 'enjoy のうしろに to ～ は使わない。', 'reads は3単現の形。']),
        C('Look at the ( ) bird.', '飛んでいる鳥を見て。', ['flying', 'flew', 'flown', 'flies'], '「飛んでいる○○」と名詞 bird をくわしくする → 現在分詞 <b>flying</b>。', ['flew は過去形。名詞をくわしくできない。', 'flown は過去分詞で「飛ばされた」の意味になってしまう。', 'flies は3単現の形。']),
        C('She is ( ) a letter now.', '彼女は今手紙を書いている。', ['writing', 'written', 'wrote', 'write'], 'is ＋ ～ing ＝ 進行形（している最中）→ <b>writing</b>。', ['is written は「書かれる」（受け身）。主語が She なので合わない。', 'is wrote とは言わない。', 'is write とは言わない。']),
        C('Swimming is good exercise. ― Swimming の役目は？', '泳ぐことはよい運動だ。', ['「～すること」（動名詞）', '「～している最中」（進行形）', '「～された」（過去分詞）', '「もしも～なら」'], '主語の場所にある → 名詞の役目「泳ぐこと」＝<b>動名詞</b>。', ['進行形なら前に be が必要（is swimming）。', '過去分詞は3つめの形（swum）。', '「もしも」は if を使う。']),
      ]),

    L('b8', '🧭', '過去分詞の使い道：受け身と現在完了',
      '長文には受け身（～される）がたくさん出てきます。現在完了は英作文でも使います。どちらも「3つめの形（過去分詞）」を使います。',
      'English is spoken…（話されている）、I have lived…（ずっと住んでいる）。前に <b>be</b> が来るか <b>have</b> が来るかで意味が変わります。',
      [
        { h: 'be ＋ 過去分詞 ＝「～される」（受け身）', b: 'be は be動詞（is / am / are / was / were）のこと。<br>English <b>is spoken</b> in many countries.（英語は多くの国で話されている）<br>This temple <b>was built</b> 500 years ago.（この寺は500年前に建てられた）' },
        { h: 'have ＋ 過去分詞 ＝ 過去から今への「線」（現在完了）', b: 'I <b>have lived</b> here for five years.（5年間ずっと住んでいる）<br>I <b>have never seen</b> snow.（一度も見たことがない）<br>She <b>has</b> just <b>finished</b>.（ちょうど終わったところ）' },
        { h: '名詞 ＋ 過去分詞 ＝「～された○○」', b: 'a car <b>made</b> in Germany（ドイツで作られた車）<br>a book <b>written</b> in English（英語で書かれた本）' },
        { h: '見分け方', b: '前に be（is, was, are…）→ 受け身 ／ 前に have / has / had → 完了 ／ 名詞のすぐあと → 説明' },
      ],
      ['受け身は「主語がされる側」。The window was broken.（窓は割られた）', '現在完了の「完了」は、have のあとに3つめの形が来ること。', '長文で be ＋ 過去分詞を見たら「～される・された」と読む。'],
      [['Many languages are spoken in India.', 'インドでは多くの言語が話されている。（受け身）'], ['I have visited Kyoto three times.', '京都には3回行ったことがある。（現在完了）'], ['I bought a car made in Germany.', 'ドイツ製の車を買った。（名詞＋過去分詞）']],
      [
        C('This temple ( ) built 500 years ago.', 'この寺は500年前に建てられた。', ['was', 'has', 'is being', 'had'], 'お寺は「建てられた」側 → 受け身。500 years ago（過去）→ <b>was</b> built。', ['has built は「建てた」（完了）で、お寺が建てる側になってしまう。ago とも合わない。', 'is being built は「今建てられている最中」。ago と合わない。', 'had built は「（それより前に）建てていた」。お寺が主語だと意味が通らない。']),
        C('I ( ) never seen snow.', '私は一度も雪を見たことがない。', ['have', 'am', 'was', 'do'], 'never ＋ 過去分詞 seen → 「一度も～したことがない」＝ <b>have</b> ＋ 過去分詞。', ['am seen は「見られる」（受け身）になってしまう。', 'was seen も受け身。', 'do のうしろは原形（do see）。seen は使えない。']),
        C('I bought a car ( ) in Germany.', 'ドイツで作られた車を買った。', ['made', 'making', 'make', 'makes'], '「作られた車」→ 名詞 car ＋ 過去分詞 <b>made</b>。', ['making は「作っている車」で意味が通らない。', 'make は原形。名詞のうしろに置けない。', 'makes は3単現の形。']),
        C('Many languages ( ) in India.', 'インドでは多くの言語が話されている。', ['are spoken', 'speak', 'are speaking', 'have spoke'], '言語は「話される」側 → be ＋ 過去分詞 <b>are spoken</b>。', ['speak だと「言語が話す」になってしまう。', 'are speaking も「言語が話している」になる。', 'have のうしろは過去分詞 spoken。spoke は過去形。']),
      ]),

    L('b9', '➡️', 'to ＋ 動詞の原形（不定詞）',
      '「不定詞」も説明によく出ることばです。want to, need to, decide to … 英作文でもたくさん使います。',
      'I want to go.（行きたい）、I went there to study.（勉強するために行った）。to のうしろはいつも<b>原形</b>です。',
      [
        { h: '不定詞（ふていし）＝ to ＋ 原形', b: 'to go ／ to play ／ to be<br>to のうしろは<b>かならず原形</b>（to went ✕ ／ to goes ✕）。' },
        { h: '① 「～すること」', b: 'I want <b>to be</b> a doctor.（医者になることを望む）／ My dream is <b>to travel</b> around the world.' },
        { h: '② 「～するために」', b: 'I went to the library <b>to study</b>.（勉強するために）' },
        { h: '③ 「～するための・～すべき」（名詞をくわしく）', b: 'I have a lot of homework <b>to do</b>.（やるべき宿題）／ something <b>to drink</b>（飲むためのもの＝飲みもの）' },
      ],
      ['「不定詞」は名前だけむずかしい。中身は to ＋ 原形のこと。', 'to のうしろの動詞に s や -ed がついていたらまちがい。', 'want / decide / hope / plan のうしろは to ～。enjoy / finish / avoid のうしろは ～ing。'],
      [['She decided to join the club.', '彼女はそのクラブに入ることに決めた。'], ['I got up early to catch the first train.', '始発に乗るために早く起きた。'], ['Do you have anything to eat?', '何か食べるものはある？']],
      [
        C('I went to the store ( ) some milk.', '牛乳を買うために店へ行った。', ['to buy', 'buying', 'bought', 'buy'], '「～するために」→ 不定詞 <b>to buy</b>。', ['buying では「ために」の意味にならない。', 'bought は過去形。文の中に動詞 went がすでにある。', 'buy（原形）だけでは文がつながらない。']),
        C('She wants ( ) abroad.', '彼女は留学したがっている。', ['to study', 'studying', 'studies', 'studied'], 'want のうしろは to ～ → <b>to study</b>。', ['want のうしろに ～ing は使わない。', 'studies は3単現の形。動詞が2つ続いてしまう。', 'studied は過去形。動詞が2つ続いてしまう。']),
        C('I have nothing ( ) today.', '今日はやることが何もない。', ['to do', 'doing', 'did', 'done'], '「やるための（こと）」と名詞 nothing をくわしくする → <b>to do</b>。', ['nothing doing では意味が通らない。', 'did は過去形で、today とも合わない。', 'done は過去分詞（～された）。']),
        C('He decided to ( ) the club.', '彼はそのクラブに入ることに決めた。', ['join', 'joined', 'joining', 'joins'], 'to のうしろは原形 → <b>join</b>。', ['to joined とは言わない（to のうしろは原形）。', 'to joining とは言わない。', 'to joins とは言わない。']),
      ]),

    L('b10', '🗺️', '「いつの話？」の地図：時制',
      '文法ユニット1「現在完了と過去完了」の前に、時の表し方の全体を見ておきましょう。「時制」も説明によく出ることばです。',
      '英語では、<b>動詞の形</b>を変えて「いつの話か」を表します。日本語の「する・した・するだろう」と同じです。',
      [
        { h: '時制（じせい）＝動詞の形で「いつ」を表すこと', b: '現在：I <b>play</b>.（ふだんする）<br>過去：I <b>played</b>.（した）<br>未来：I <b>will play</b>.（するだろう）' },
        { h: '進行形＝「その時、している最中」', b: '現在進行形：I <b>am playing</b>. ／ 過去進行形：I <b>was playing</b>.' },
        { h: '完了形＝「線」でつながる', b: '現在完了：I <b>have played</b>.（過去から今まで）<br>過去完了：I <b>had played</b>.（過去のある時までに）' },
        { h: 'ヒントになることば', b: 'yesterday, ~ ago, last ~ → 過去 ／ tomorrow, next ~ → 未来 ／ now, Look! → 進行形<br>since ~, for ~, ever, never, already → 現在完了' },
      ],
      ['過去は「点」、現在完了は「線」。この絵が頭にあると、文法ユニット1がわかりやすい。', '文の中の時のことば（yesterday, since など）に丸をつけてから答える。', 'will のうしろは原形。'],
      [['Yesterday I visited my grandmother.', 'きのう祖母をたずねた。（過去）'], ['I have lived here since 2020.', '2020年からずっとここに住んでいる。（現在完了）'], ['Look! The baby is sleeping.', '見て！赤ちゃんがねている。（現在進行形）']],
      [
        C('Yesterday I ( ) my grandmother.', 'きのう祖母をたずねた。', ['visited', 'visit', 'will visit', 'have visited'], 'yesterday（過去の点）→ 過去形 <b>visited</b>。', ['visit は現在。yesterday と合わない。', 'will visit は未来。', 'have visited（現在完了）は yesterday と使えない。']),
        C('It ( ) rain tomorrow.', 'あしたは雨がふるだろう。', ['will', 'is', 'was', 'has'], 'tomorrow（未来）→ <b>will</b> ＋ 原形。', ['is rain とは言わない。', 'was は過去。tomorrow と合わない。', 'has rain とは言わない。']),
        C('I ( ) here since 2020.', '2020年からずっとここに住んでいる。', ['have lived', 'live', 'lived', 'will live'], 'since（～から今まで）＝「線」→ 現在完了 <b>have lived</b>。', ['live は「ふだん住んでいる」で、since と合わない。', 'lived は過去の点。今も住んでいることを表せない。', 'will live は未来。']),
        C('Look! The baby ( ).', '見て！赤ちゃんがねている。', ['is sleeping', 'sleeps', 'slept', 'has slept'], 'Look!（今まさに）→ 現在進行形 <b>is sleeping</b>。', ['sleeps は「ふだんねる」という習慣。', 'slept は過去。', 'has slept は「ねたことがある・ねてしまった」で、今の様子を表さない。']),
      ]),
  ];
  GRAMMAR.unshift(...LESSONS);
})();

// 文法ユニットを読む前に見ておくとよいレッスン
const PRE = {
  g1: ['b11', 'b6', 'b10'], g2: ['b6', 'b10'], g3: ['b3', 'b4'], g4: ['b4', 'b7', 'b8'], g5: ['b7', 'b9'],
  g6: ['b11', 'b8'], g7: ['b2'], g8: ['b3'], g9: ['b4'], g10: ['b4'], g11: ['b3'], g12: ['b3', 'b5'],
  g13: ['b3', 'b5'], g14: ['b1', 'b2'], g15: ['b4'],
};

// ことばじてん：説明に出てくる文法のことばを、やさしく
// [ことば, よみ, 説明, 例, レッスン]
const TERMS = [
  ['品詞', 'ひんし', '単語のグループの名前。名詞・動詞・形容詞・副詞・前置詞・接続詞など。', 'run は動詞、dog は名詞', 'b1'],
  ['名詞', 'めいし', 'ものの名前。人・もの・場所・ことがら。', 'dog / water / happiness', 'b1'],
  ['動詞', 'どうし', '「すること・どうだ」を表すことば。', 'run / eat / think / is', 'b1'],
  ['be動詞', 'ビーどうし', 'is / am / are / was / were / be の家族のこと（もとの形が be なので、こうよぶ）。意味は「＝（イコール）」か「いる・ある」。', 'I am a student. / The cat is under the table.', 'b11'],
  ['一般動詞', 'いっぱんどうし', 'be動詞ではない、ふつうの動詞。', 'play / eat / have / run', 'b11'],
  ['代名詞', 'だいめいし', '名詞のかわりに使うことば。', 'he / she / it / they / this', 'b1'],
  ['形容詞', 'けいようし', '名詞をくわしくすることば。「どんな？」', 'a big dog / an important meeting', 'b2'],
  ['副詞', 'ふくし', '名詞以外（動詞・形容詞・文）をくわしくすることば。-ly が多い。', 'run fast / very big / quickly', 'b2'],
  ['主語', 'しゅご', '文の主人公。「だれが・何が」。', 'My brother plays the piano.（My brother）', 'b3'],
  ['目的語', 'もくてきご', '動詞の「～を・～に」にあたることば。', 'I eat bread.（bread）', 'b3'],
  ['前置詞', 'ぜんちし', '名詞の前に置くことば。うしろは名詞だけ。', 'in the box / despite the rain', 'b4'],
  ['接続詞', 'せつぞくし', '文と文をつなぐことば。うしろは主語＋動詞。', 'because / although / when / if', 'b4'],
  ['句', 'く', '主語＋動詞が入っていない、ことばのかたまり。', 'because of the rain / in the morning', 'b4'],
  ['節', 'せつ', '主語＋動詞が入っている、ことばのかたまり。', 'because it rained / when I was a child', 'b4'],
  ['単数', 'たんすう', '1つ・1人のこと。', 'a book', 'b5'],
  ['複数', 'ふくすう', '2つ以上のこと。ふつう s がつく。', 'books / children', 'b5'],
  ['数えられない名詞', 'かぞえられないめいし', 's も a もつけない名詞。', 'water / information / advice', 'b5'],
  ['人称', 'にんしょう', '1人称＝I, we ／ 2人称＝you ／ 3人称＝それ以外ぜんぶ。', 'he / she / it / Ken は3人称', 'b5'],
  ['3単現', 'さんたんげん', '3人称・単数・現在。このとき動詞に s がつく。', 'He plays. / She has.', 'b5'],
  ['三単現', 'さんたんげん', '3人称・単数・現在。このとき動詞に s がつく。', 'He plays. / She has.', 'b5'],
  ['原形', 'げんけい', '動詞のもとの形。辞書にのっている形。', 'eat / go / be', 'b6'],
  ['過去形', 'かこけい', '動詞の2つめの形。「～した」。', 'ate / went / played', 'b6'],
  ['過去分詞', 'かこぶんし', '動詞の3つめの形。have や be と組んで使う。', 'eaten / gone / written / played', 'b6'],
  ['規則動詞', 'きそくどうし', '-ed をつけて過去形・過去分詞を作る動詞。', 'play → played → played', 'b6'],
  ['不規則動詞', 'ふきそくどうし', '過去形・過去分詞の形が変わる動詞。', 'go → went → gone', 'b6'],
  ['現在分詞', 'げんざいぶんし', '動詞の ～ing の形で、「～している」の意味のもの。', 'a crying baby', 'b7'],
  ['分詞', 'ぶんし', '現在分詞（～ing）と過去分詞（3つめの形）のこと。形容詞のように名詞をくわしくできる。', 'a crying baby / a broken window', 'b7'],
  ['動名詞', 'どうめいし', '～ing の形で「～すること」。動詞が名詞に変身したもの。', 'Swimming is fun.', 'b7'],
  ['進行形', 'しんこうけい', 'be ＋ ～ing。「～している最中」。', 'I am reading.', 'b7'],
  ['受け身', 'うけみ', 'be ＋ 過去分詞。「～される」。主語がされる側。', 'English is spoken here.', 'b8'],
  ['現在完了', 'げんざいかんりょう', 'have ＋ 過去分詞。過去から今までの「線」。', 'I have lived here for five years.', 'b8'],
  ['過去完了', 'かこかんりょう', 'had ＋ 過去分詞。過去のある時までの「線」。', 'The train had left when I arrived.', 'b10'],
  ['不定詞', 'ふていし', 'to ＋ 動詞の原形。', 'I want to go.', 'b9'],
  ['時制', 'じせい', '動詞の形で「いつの話か」を表すこと。現在・過去・未来など。', 'play / played / will play', 'b10'],
  ['句動詞', 'くどうし', '動詞 ＋ up / out / off などで、1つの意味になることば。', 'give up（あきらめる）/ put off（延期する）', 'phrasal'],
  ['助動詞', 'じょどうし', '動詞の前について意味をそえることば。うしろは原形。', 'will / can / must / should / may', 'b10'],
  ['比較級', 'ひかくきゅう', '「もっと～」の形。-er または more ～。', 'bigger / more important', 'g7'],
  ['最上級', 'さいじょうきゅう', '「いちばん～」の形。-est または most ～。', 'the biggest / the most important', 'g7'],
  ['関係詞', 'かんけいし', '名詞のうしろに説明をつけたす who / which / that / where など。', 'a friend who lives in Canada', 'g3'],
  ['関係代名詞', 'かんけいだいめいし', '関係詞のうち who / which / that など。', 'the book which I bought', 'g3'],
  ['先行詞', 'せんこうし', '関係詞が説明している、前の名詞。', 'a friend who … の friend', 'g3'],
  ['仮定法', 'かていほう', '「もしも～なら」と、事実とちがうことを言う形。時制を1つ過去にずらす。', 'If I were a bird, I would fly.', 'g2'],
  ['分詞構文', 'ぶんしこうぶん', '分詞（～ing / 過去分詞）で始まるかたまりで、文に説明をつけたす形。', 'Walking home, I met Ken.', 'g4'],
  ['使役', 'しえき', '「（人に）～させる」の形。make / let / have ＋ 人 ＋ 原形。', 'My mom made me clean my room.', 'g6'],
  ['倒置', 'とうち', 'ふつうの語順をひっくり返して強調する形。', 'Never have I seen such a thing.', 'g8'],
  ['無生物主語', 'むせいぶつしゅご', '人ではなく「もの・こと」が主語になる文。', 'This road takes you to the station.', 'g11'],
];
const TERM_MAP = Object.fromEntries(TERMS.map(t => [t[0], t]));
