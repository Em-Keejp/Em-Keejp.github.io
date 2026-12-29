let consoleAvoid=0;

const badgeDatas=[ //役番号(ID), 役名前 ,　説明 (獲得EPは仮、あとで上書き)
    {Id:1   ,Name:"偶数" ,Description:"数字が偶数である。" , memo:`一番最初の役。保管庫式RNGdleの全ての始まり。`},
    {Id:2   ,Name:"奇数" ,Description:"数字が奇数である。" , memo:`2番目の役。ここで引ける数字は必ず偶数か奇数どちらかなので、200EPは確定する。`},
    {Id:3   ,Name:"素数" ,Description:"数字が素数である。" , memo:`まあまあ判定に時間がかかる。`},
    {Id:4   ,Name:"回文" ,Description:"逆から読んでも同じ数字である。",memo:`最も古いANOMALY役。成立したらすごい！`},

    {Id:5   ,Name:"2連" ,Description:"2桁連続で同じ数が続く。",memo:`連続系の役の中でも一番基本となるもの。成立率も高い。`},
    {Id:6   ,Name:"3連" ,Description:"3桁連続で同じ数が続く。",memo:`3つ連続で同じ数が並んだ...!　でも、これは結構あるあるなシチュエーションで、決定的な高得点にはならない。`},
    {Id:7   ,Name:"4連" ,Description:"4桁連続で同じ数が続く。"},
    {Id:8   ,Name:"5連" ,Description:"5桁連続で同じ数が続く。"},
    {Id:9   ,Name:"6連" ,Description:"6桁連続で同じ数が続く。"},
    {Id:10  ,Name:"7連" ,Description:"7桁連続で同じ数が続く。"},
    {Id:11  ,Name:"8連" ,Description:"8桁連続で同じ数が続く。"},

    {Id:12  ,Name:"不均衡" ,Description:"全ての桁が違う数字である。",memo:`本家RNGdleからの逆輸入役の1つ。ただしこちらではロール範囲が増えていて8桁が出やすい分、同じ条件ながら成立率はグンと下がっている。`},
    {Id:13  ,Name:"全員仲良し" ,Description:"全ての桁の数字が少なくとももう一度出現している。",memo:`「ほぼ全員仲良し」の上位互換。`},
    {Id:14  ,Name:"0に還り着く" ,Description:"数字が0で終わる。",memo:`本家RNGdleからの逆輸入役であるが、ここでは名前を少し変えて、cosMo@暴走Pのボカロ曲「<url name="初音ミクの激唱">https://www.youtube.com/watch?v=MFEaIgMkR_0</url>」の歌詞の一部「0に還りつく」を役名とした。なおこの「0」は「はじまり」と読む。`},
    {Id:15  ,Name:"センチュリー" ,Description:"数字が00で終わる。",memo:`本家RNGdleからの逆輸入役である。`},

    {Id:16  ,Name:"9桁" ,Description:"数字がちょうど9桁である。",memo:`「~桁」シリーズで最もレアな役。なんと成立パターンはわずか1通り(100,000,000)であり、MYTHIC唯一の1通りしか成り立たない役である。実質EXACTなんよそれは。`},
    {Id:17  ,Name:"8桁" ,Description:"数字がちょうど8桁である。",memo:`「~桁」シリーズで一番よく見かける役。`},
    {Id:18  ,Name:"7桁" ,Description:"数字がちょうど7桁である。",memo:`「~桁」シリーズで2番目に見かける役。成立したらちょっと嬉しくなる。`},
    {Id:19  ,Name:"6桁" ,Description:"数字がちょうど6桁である。",memo:`成立率およそ1%のレアな奴。でも何度も引いていれば割と見かける。`},
    {Id:20  ,Name:"5桁" ,Description:"数字がちょうど5桁である。"},
    {Id:21  ,Name:"4桁" ,Description:"数字がちょうど4桁である。"},
    {Id:22  ,Name:"3桁" ,Description:"数字がちょうど3桁である。"},
    {Id:23  ,Name:"2桁" ,Description:"数字がちょうど2桁である。"},
    {Id:24  ,Name:"1桁" ,Description:"数字がちょうど1桁である。",memo:`「~桁」シリーズで2番目にレアな奴。そしてMYTHICの中でも上澄みの存在である。`},

    {Id:25  ,Name:"ナイン" ,Description:"数字に9を2つ以上含む。",memo:`本家RNGdleには「ちょうど1つ含む」、そして<user>BOYKOTAROU</user>作の<url name="「scRNGdle」">https://scratch.mit.edu/projects/933671079</url>には「~を何個でもいいから含む」、そんな条件があるなら僕はそのノリで「~を2個以上含む」という条件で役を作りたくなった。`},
    {Id:26  ,Name:"エイト" ,Description:"数字に8を2つ以上含む。"},
    {Id:27  ,Name:"セブン" ,Description:"数字に7を2つ以上含む。"},
    {Id:28  ,Name:"シックス" ,Description:"数字に6を2つ以上含む。"},
    {Id:29  ,Name:"ファイブ" ,Description:"数字に5を2つ以上含む。"},
    {Id:30  ,Name:"フォー" ,Description:"数字に4を2つ以上含む。"},
    {Id:31  ,Name:"スリー" ,Description:"数字に3を2つ以上含む。"},
    {Id:32  ,Name:"ツー" ,Description:"数字に2を2つ以上含む。"},
    {Id:33  ,Name:"ワン" ,Description:"数字に1を2つ以上含む。"},
    {Id:34  ,Name:"ゼロ" ,Description:"数字に0を2つ以上含む。"},

    {Id:35  ,Name:"フッ素" ,Description:"数字に9を1つだけ含む。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:36  ,Name:"酸素"   ,Description:"数字に8を1つだけ含む。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:37  ,Name:"窒素"   ,Description:"数字に7を1つだけ含む。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:38  ,Name:"炭素"   ,Description:"数字に6を1つだけ含む。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:39  ,Name:"ホウ素" ,Description:"数字に5を1つだけ含む。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:40  ,Name:"ベリリウム"  ,Description:"数字に4を1つだけ含む。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:41  ,Name:"リチウム"   ,Description:"数字に3を1つだけ含む。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:42  ,Name:"ヘリウム"   ,Description:"数字に2を1つだけ含む。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:43  ,Name:"水素"       ,Description:"数字に1を1つだけ含む。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:44  ,Name:"おばけ"     ,Description:"数字に0を1つだけ含む。",memo:`本家RNGdleからの逆輸入役である。なぜかコイツだけ元素じゃない。`},

    {Id:45  ,Name:"大きな数"   ,Description:"数字が90,000,000以上である。"},
    {Id:46  ,Name:"巨大数"     ,Description:"数字が99,000,000以上である。"},
    {Id:47  ,Name:"小さな数"   ,Description:"数字が10,000,000以下である。",memo:`こいつが成り立つと数字がぴったり1000万の場合を除き確実に「7桁」以上の役も成立するのでセットでお得である。`},
    {Id:48  ,Name:"微小数"     ,Description:"数字が1,000,000以下である。"},
    {Id:49  ,Name:"おおよそ中央",Description:"数字が40,000,000以上60,000,000以下である。",memo:`この役の存在のおかげで4000万~6000万には実はtrashが少なかったり...?　まあ未検証なんですが。`},
    {Id:50  ,Name:"平方数"     ,Description:"数字の平方根が整数である。"},
    {Id:51  ,Name:"平方数の中の平方数"     ,Description:"数字の平方根が整数であり、その平方根もまた整数である。"},
    {Id:52  ,Name:"ヴォイド"     ,Description:"数字に0が1つもない。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:53  ,Name:"正弦波"       ,Description:"数字が「dを1~360(度)の任意整数としたときの、sin(d)×100000000を四捨五入した値」のどれか1つと一致する。",memo:`成立条件が本当に謎すぎる役。あまりにも特異な存在故、他に成り立ってるANOMALYやLEGENDARY役がないのにこれが成り立っているというパターンは多い。`},
    {Id:54  ,Name:"フラッシュ"   ,Description:"数字の全桁が奇数あるいは偶数である。",memo:`本家RNGdleからの逆輸入役である。こちらでは8桁が出やすいため成立しにくくなっている。`},
    {Id:55  ,Name:"偏り"        ,Description:"数字が5以上の数のみ、あるいは4以下の数のみで構成されている。"},
    {Id:56  ,Name:"過大偏"       ,Description:"数字が6以上の数のみで構成されている。"},
    {Id:57  ,Name:"過小偏"       ,Description:"数字が3以下の数のみで構成されている。"},
    {Id:58  ,Name:"標準的な重さ" ,Description:"桁の合計が30~42である。"},
    {Id:59  ,Name:"羽" 　　　　　,Description:"桁の合計が24以下である。",memo:`本家RNGdleからの逆輸入役である。が、ここでは8桁が出やすい環境に合わせて条件を調整している。(本家は15未満だったはず。)`},
    {Id:60  ,Name:"要石" 　　　　,Description:"桁の合計が48以上である。"},
    {Id:61  ,Name:"ブラックジャック",Description:"桁の合計がぴったり21である。",memo:`本家RNGdleからの逆輸入役である。想像の割には成立率が意外と高めだなという印象。`},
    {Id:62  ,Name:"空気" 　　　　,Description:"桁の合計が8以下である。",memo:`桁の合計が小さい→軽い→空気　という連想でこの名前になった。`},
    {Id:63  ,Name:"ブラックホール",Description:"桁の合計が64以上である。",memo:`桁の合計が大きい→重い→ブラックホール　という連想でこの名前になった。`},
    {Id:64  ,Name:"オリジン・ワン",Description:"一番左の桁が1である。",memo:`なんとなく、和田たけあきの「<url name="オールイン・ワン">https://www.youtube.com/watch?v=Jf3TxUsgJTU</url>」というボカロ曲に引っ張られてネーミングした役である。`},
    {Id:65  ,Name:"賑やか"       ,Description:"5種類以上の数が揃っている。",memo:`作為的にcommonを作ろうとした結果こんな中途半端な条件が生まれた。`},
    {Id:66  ,Name:"銀の盾"       ,Description:"数字が10万以上である。",memo:`作為的にcommonを作ろうとした結果の産物。成立率は全役の中でも堂々の1位。6桁以上ならば必ず成り立つ。バッジランクをMAXまで育成するならまずこの役から。`},
    {Id:67  ,Name:"金の盾"       ,Description:"数字が100万以上である。"},
    {Id:68  ,Name:"ダイヤモンドの盾",Description:"数字が1000万以上である。"},
    {Id:69  ,Name:"不連続"       ,Description:"連続している数がどこにもない。"},
    {Id:70  ,Name:"打ち上げ"      ,Description:"一番左の桁が一番右の桁より大きい。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:71  ,Name:"なだらかな変化" ,Description:"全ての桁において、隣の桁との差が1以下である。"},
    {Id:72  ,Name:"激しい変化"    ,Description:"全ての桁において、隣の桁との差が2以上である。"},
    {Id:73  ,Name:"広義単調増加"  ,Description:"左から右に向かって、桁の数字が変わらないか、上がり続ける。",memo:`数字を関数に見立ててネーミングした役。`},
    {Id:74  ,Name:"広義単調減少"  ,Description:"左から右に向かって、桁の数字が変わらないか、下がり続ける。",memo:`数字を関数に見立ててネーミングした役。`},
    {Id:75  ,Name:"狭義単調増加"  ,Description:"左から右に向かって、桁の数字が上がり続ける。",memo:`数字を関数に見立ててネーミングした役。`},
    {Id:76  ,Name:"狭義単調減少"  ,Description:"左から右に向かって、桁の数字が下がり続ける。",memo:`数字を関数に見立ててネーミングした役。実はかなり成立難易度が高い。`},
    {Id:77  ,Name:"ギャップ・ワン",Description:"両端の桁の差が1である。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:78  ,Name:"山"           ,Description:"左から右に向かって、数字が上がり続けた後、下がり続ける。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:79  ,Name:"メサ"         ,Description:"左から右に向かって、数字が上がり続けた後、下がり続ける。変化なしも可。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:80  ,Name:"渓谷"         ,Description:"左から右に向かって、数字が下がり続けた後、上がり続ける。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:81  ,Name:"谷"           ,Description:"左から右に向かって、数字が下がり続けた後、上がり続ける。変化なしも可。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:82  ,Name:"双対"         ,Description:"数字がちょうど2種類の数で構成されている。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:83  ,Name:"生きる意味"    ,Description:"数字に「42」が含まれている",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:84  ,Name:"悪魔"         ,Description:"数字に「666」が含まれている",memo:`本家RNGdleからの逆輸入役である。「666」ってなんか怖いよね笑`},
    {Id:85  ,Name:"臭い"         ,Description:"数字に「931」が含まれている",memo:`「931」は一息に読むと「くさい」となる。YouTuberのHegadelさんがよくそう言ってるところから着想を得た。`},
    {Id:86  ,Name:"イレヴンス"    ,Description:"数字が11で割り切れる。",memo:`本家RNGdleからの逆輸入役であるが、ここでは名前を少し変えて、ポリスピカデリーさんのボカロ曲「<url name="イレヴンス">https://www.youtube.com/watch?v=WfEY62WVPCc</url>」を役名とした。(プロセカだと愛莉バナー書き下ろし楽曲である。)`},
    {Id:87  ,Name:"3割フィーバー" ,Description:"全桁の数が3で割り切れる。",memo:`本家RNGdleからの逆輸入役である。ちなみにこれの派生として3の剰余系もやろうかなと思っているが今のところ追加されていない。`},
    {Id:88  ,Name:"両極端"        ,Description:"数字に0と9の両方が含まれている。"},
    {Id:89  ,Name:"砂利道"       ,Description:"左から右、あるいはその逆順において、桁の数が増減を交互に繰り返している。変化なしも可。"},
    {Id:90  ,Name:"でこぼこ"     ,Description:"左から右、あるいはその逆順において、桁の数が増減を交互に繰り返している。"},
    {Id:91  ,Name:"ジグザグ"     ,Description:"左から右、あるいはその逆順において、桁の数が増減を交互に繰り返し、さらに2種類の数で数字が構成されている。"},
    {Id:92  ,Name:"周期2方形波"     ,Description:"左から右、あるいはその逆順において、2桁ごとに数が増減を交互に繰り返している。"},
    {Id:93  ,Name:"周期3方形波"     ,Description:"左から右、あるいはその逆順において、3桁ごとに数が増減を交互に繰り返している。"},
    {Id:94  ,Name:"周期4方形波"     ,Description:"左から右、あるいはその逆順において、4桁ごとに数が増減を交互に繰り返している。"},
    {Id:95  ,Name:"キャンバス"    ,Description:"全ての桁の数が「1桁目の数~最後の桁の数」の範囲内に収まっている。"},
    {Id:96  ,Name:"ダース"       ,Description:"数字が12で割り切れる。",memo:`ダースとは12個のこと。よく鉛筆の個数の単位になってる印象。`},
    {Id:97  ,Name:"67ミーム"     ,Description:"数字に「67」が含まれている。",memo:`本家RNGdleにも同じ条件の役があるのだが、結局67とはなんぞや...?　よく海外の人が使うネットミームらしいが...`},
    {Id:98  ,Name:"ニーゴ"       ,Description:"数字に「25」が含まれている。",memo:`元ネタは、プロセカのユニットの一つ「25時、ナイトコードで。」から。略称である「ニーゴ」が役名となった。`},
    {Id:99  ,Name:"ミク"         ,Description:"数字に「39」が含まれている。",memo:`元ネタは、ボカロ文化の火付け役である大人気バーチャルシンガー「初音ミク」から。条件である「39」は「ミク」と読める。`},
    {Id:100 ,Name:"セミ・クリーン",Description:"数字の一の位が5である。",memo:`本家RNGdleからの逆輸入役のうちの1つ。記念すべきID100!`},
    {Id:101 ,Name:"革命"         ,Description:"数字の中に同じ数が4つ以上現れる。",memo:`大富豪の「革命」にちなんで名付けた。ちなみにMKは大富豪のルールをよく分かってない。`},
    {Id:102 ,Name:"島"           ,Description:"いずれかの0以外の桁において、両隣の桁が全て0になっている。"},
    {Id:103 ,Name:"離島"         ,Description:"いずれかの0以外の桁において、左右1,2桁が全て0になっている。"},
    {Id:104 ,Name:"区画分け"      ,Description:"いずれか1つの桁を境に、一方は0~4のみ、もう一方は5~9のみで数字が構成されている。",memo:`思った以上に成立率が高いなと思った役である。`},
    {Id:105 ,Name:"平地"         ,Description:"出現した数字において、桁の最小値と最大値が2以下しか離れていない。"},
    {Id:106 ,Name:"ラッキーセブン(割)",Description:"数字が7で割り切れる。",memo:`本家RNGdleからの逆輸入役である。「(割)」の部分は本家でも「(Divisible)」そのまんまである。`},
    {Id:107 ,Name:"ラッキーセブン",Description:"数字に「777」が含まれている。",memo:`本家RNGdleからの逆輸入役である。本家ではさらに「7777」、「77777」など7がもっとたくさん連続してるとより良い役となるらしい。`},
    {Id:108 ,Name:"けんけんぱ",    Description:"いずれかの桁において、1つ右の桁が別の数でかつ、2つ右の桁が同じ数となっている。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:109 ,Name:"けんけんぱII",  Description:"いずれかの桁において、1、3つ右の桁が別の数でかつ、2、4つ右の桁が同じ数となっている。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:110 ,Name:"けんけんぱIII", Description:"いずれかの桁において、1、3、5つ右の桁が別の数でかつ、2、4、6つ右の桁が同じ数となっている。",memo:`本家RNGdleからの逆輸入役の、発展形である。(本家だと6桁までしかないためこの役は必ず成り立たない。)`},

    {Id:111  ,Name:"コンテインス・1" ,Description:"数字に1を含む。",memo:`<user>BOYKOTAROU</user>作、<url name="「scRNGdle」">https://scratch.mit.edu/projects/933671079</url>からの逆輸入役である。`},
    {Id:112  ,Name:"コンテインス・2" ,Description:"数字に2を含む。",memo:`<user>BOYKOTAROU</user>作、<url name="「scRNGdle」">https://scratch.mit.edu/projects/933671079</url>からの逆輸入役である。`},
    {Id:113  ,Name:"コンテインス・3" ,Description:"数字に3を含む。",memo:`<user>BOYKOTAROU</user>作、<url name="「scRNGdle」">https://scratch.mit.edu/projects/933671079</url>からの逆輸入役である。`},
    {Id:114  ,Name:"コンテインス・4" ,Description:"数字に4を含む。",memo:`<user>BOYKOTAROU</user>作、<url name="「scRNGdle」">https://scratch.mit.edu/projects/933671079</url>からの逆輸入役である。`},
    {Id:115  ,Name:"コンテインス・5" ,Description:"数字に5を含む。",memo:`<user>BOYKOTAROU</user>作、<url name="「scRNGdle」">https://scratch.mit.edu/projects/933671079</url>からの逆輸入役である。`},
    {Id:116  ,Name:"コンテインス・6" ,Description:"数字に6を含む。",memo:`<user>BOYKOTAROU</user>作、<url name="「scRNGdle」">https://scratch.mit.edu/projects/933671079</url>からの逆輸入役である。`},
    {Id:117  ,Name:"コンテインス・7" ,Description:"数字に7を含む。",memo:`<user>BOYKOTAROU</user>作、<url name="「scRNGdle」">https://scratch.mit.edu/projects/933671079</url>からの逆輸入役である。`},
    {Id:118  ,Name:"コンテインス・8" ,Description:"数字に8を含む。",memo:`<user>BOYKOTAROU</user>作、<url name="「scRNGdle」">https://scratch.mit.edu/projects/933671079</url>からの逆輸入役である。`},
    {Id:119  ,Name:"コンテインス・9" ,Description:"数字に9を含む。",memo:`<user>BOYKOTAROU</user>作、<url name="「scRNGdle」">https://scratch.mit.edu/projects/933671079</url>からの逆輸入役である。`},
    {Id:120  ,Name:"コンテインス・0" ,Description:"数字に0を含む。",memo:`<user>BOYKOTAROU</user>作、<url name="「scRNGdle」">https://scratch.mit.edu/projects/933671079</url>からの逆輸入役である。`},

    {Id:121 ,Name:"バイナリ"     , Description:"数字が0と1のみで構成されている。",memo:`バイナリとは2進数という意味。2進数ってかっこいいよね。ちなみにMKは2進数の計算は苦手です笑`},
    {Id:122 ,Name:"孤立"         , Description:"数字内に1つしか含まれてない数が1種類だけ存在する。",memo:`言い換えれば孤高の存在とも言うべきか...?`},
    {Id:123 ,Name:"エネルギー保存則", Description:"両端の桁が同じ数字になっている。",memo:`MKはエネルギー保存則が何なのかよくわかっていない。とりあえず適当に命名した。`},
    {Id:124 ,Name:"悩み"         , Description:"数字に「108」が含まれている。",memo:`108は煩悩の数ともよく言われる。`},
    {Id:125 ,Name:"阪神の幻影"    , Description:"左から右に向かって、数字に「33」が出現したあと、「4」が出現する。",memo:`条件が特殊過ぎるオリジナル役筆頭。やってくれましたね阪神さん笑`},
    {Id:126 ,Name:"阪神っぽいな"  , Description:"左から右に向かって、数字に「33」が出現したあと、「4」が出現する。さらに「33」と「4」の間の桁が全て0である。",memo:`条件が特殊過ぎるオリジナル役筆頭の強化版。これが成り立つと必ず阪神の幻影も成り立つのでセットでお得。ピノキオピーの<url name="某楽曲">https://www.youtube.com/watch?v=EHBFKhLUVig</url>がなかったらこんな名前にはならなかったと思う。`},
    {Id:127 ,Name:"征け"         , Description:"左から右に向かって、数字に「29」が出現したあと、「825」が出現する。",memo:`せきこみごはんさんのボカロ曲である「<url name="征け">https://www.youtube.com/watch?v=0cY4qgR5e9w&t=1s</url>」のプロセカにおけるMASETR譜面がLv29、825コンボであることが元ネタの役。寧々バナー書き下ろし楽曲の一つ。条件からして非常に成立率が低い。MKはとある事情でこの曲と因縁があるし、大好きな曲でもある。(Jシリーズでこの曲を使っているほどには。)`},
    {Id:128 ,Name:"怪獣になりたい", Description:"数字に「500」、「700」、「1200」、「1600」、「1900」、「2800」のいずれかが含まれている。",memo:`プロセカの楽曲、「<url name="怪獣になりたい">https://www.youtube.com/watch?v=TbakFPc4ZTw</url>」の各難易度のコンボ数。数字に00が含まれてると大体成り立つ。`},//
    {Id:129 ,Name:"怪獣になりたい(Lv)", Description:"数字に「10」、「16」、「25」、「32」、「35」、「38」のいずれかが含まれている。",memo:`プロセカの楽曲、「<url name="怪獣になりたい">https://www.youtube.com/watch?v=TbakFPc4ZTw</url>」の各難易度の楽曲Lv。特に38はプロセカ史上初であり全ユーザーを震撼させた。その難易度はまさしく怪獣級。保管庫式RNGdleでは成り立ちやすくよく見かける。`},//
    {Id:130 ,Name:"APPEND37"     , Description:"数字に「2500」、「2555」、「2586」、「1644」、「2050」、「2117」、「2173」、「2334」、「2357」のいずれかが含まれている。",memo:`プロセカにおける楽曲レベルAPPEND Lv37のコンボ数のうちどれか一つが含まれていればいい。範囲は2026年9月に追加された「<url name="こわれちゃった！！">https://www.youtube.com/watch?v=XEvoptb8x8U</url>」まで。`},//
    {Id:131 ,Name:"APPEND38"     , Description:"数字に「2800」、「2333」のいずれかが含まれている。",memo:`プロセカにおける楽曲レベルAPPEND Lv38のコンボ数のうちどれか一つが含まれていればいい。今は「<url name="怪獣になりたい">https://www.youtube.com/watch?v=TbakFPc4ZTw</url>」(2800コンボ)と「<url name="ULTIM@TE☆BE∀M!!">https://www.youtube.com/watch?v=VNK8leVFy-g</url>」(2333コンボ)しかないが、また増えるのだろうか...`},//
    {Id:132 ,Name:"三千世界"      , Description:"数字に「3000」が含まれている。",memo:`黒うさPのボカロ曲である「<url name="千本桜">https://www.youtube.com/watch?v=3GNa3w-7qU8</url>」の歌詞「三千世界」が元ネタの役。`},//
    {Id:133 ,Name:"135番目のステージ", Description:"数字の左端が「135」となっている。",memo:`サツキさんのボカロ曲である「<url name="ヘレディティ">https://www.youtube.com/watch?v=K4TGmA71xgY</url>」の歌詞「135番目のステージ」が元ネタの役。この歌詞に合わせてか楽曲のBPMも135となっている。`},//
    {Id:134 ,Name:"三千体の桑田"   , Description:"数字の左端が「3000」となっている。",memo:`jon-YAKITORYさんのボカロ曲である「<url name="混沌ブギ">https://www.youtube.com/watch?v=1Swg-aBO9eY</url>」の歌詞「三千体の桑田」が元ネタの役。左端4桁指定はなかなかに成立難易度が高い。`},//
    {Id:135 ,Name:"肉"            , Description:"数字に「29」が含まれている。"},
    {Id:136 ,Name:"野菜"          , Description:"数字に「831」が含まれている。"},
    {Id:137 ,Name:"円周率スライス" , Description:"数字に「314」が含まれている。",memo:`本家RNGdleからの逆輸入役である。π=3.14159265359...`},//
    {Id:138 ,Name:"ネイピア数スライス", Description:"数字に「272」が含まれている。",memo:`e=2.71828182846...`},//
    {Id:139 ,Name:"PEAK"          , Description:"最も数が大きい桁が数字の中にたった一つだけ存在する。",memo:`なんとなくで作ってみた役。`},//
    {Id:140 ,Name:"TROUGH"        , Description:"最も数が小さい桁が数字の中にたった一つだけ存在する。",memo:`なんとなくで作ってみた役。`},//
    {Id:141 ,Name:"詰め合わせ"     , Description:"全て異なる数どうしで構成された4連続の桁が存在する。",memo:`作為的にcommonを作り出そうとして生まれた役。成立しない方が珍しい。`},//
    {Id:142 ,Name:"丸く収まってる"  , Description:"数字に0と9両方が1つも含まれていない。",memo:`過去に条件式を間違えてた役。ある意味黒歴史とも言うべきか。(間違えてた頃の条件は「0の出現数と9の出現数が合計1になる」というものだった。)`},//

    
    {Id:143  ,Name:"2^n"  ,Description:"数字が「nを任意整数としたときの、2^n」のどれか1つと一致する。",memo:`1を引くと「2^n」~「15^n」まで全て成り立つのでとんでもないEPとなる。これは本家RNGdleでも同様。`},//
    {Id:144  ,Name:"3^n"  ,Description:"数字が「nを任意整数としたときの、3^n」のどれか1つと一致する。"},
    {Id:145  ,Name:"4^n"  ,Description:"数字が「nを任意整数としたときの、4^n」のどれか1つと一致する。"},
    {Id:146  ,Name:"5^n"  ,Description:"数字が「nを任意整数としたときの、5^n」のどれか1つと一致する。"},
    {Id:147  ,Name:"6^n"  ,Description:"数字が「nを任意整数としたときの、6^n」のどれか1つと一致する。"},
    {Id:148  ,Name:"7^n"  ,Description:"数字が「nを任意整数としたときの、7^n」のどれか1つと一致する。"},
    {Id:149  ,Name:"8^n"  ,Description:"数字が「nを任意整数としたときの、8^n」のどれか1つと一致する。"},
    {Id:150  ,Name:"9^n"  ,Description:"数字が「nを任意整数としたときの、9^n」のどれか1つと一致する。"},
    {Id:151  ,Name:"10^n" ,Description:"数字が「nを任意整数としたときの、10^n」のどれか1つと一致する。"},
    {Id:152  ,Name:"11^n" ,Description:"数字が「nを任意整数としたときの、11^n」のどれか1つと一致する。"},
    {Id:153  ,Name:"12^n" ,Description:"数字が「nを任意整数としたときの、12^n」のどれか1つと一致する。"},
    {Id:154  ,Name:"13^n" ,Description:"数字が「nを任意整数としたときの、13^n」のどれか1つと一致する。"},
    {Id:155  ,Name:"14^n" ,Description:"数字が「nを任意整数としたときの、14^n」のどれか1つと一致する。"},
    {Id:156  ,Name:"15^n" ,Description:"数字が「nを任意整数としたときの、15^n」のどれか1つと一致する。"},

    {Id:157  ,Name:"立方数" ,Description:"数字の立方根が整数である。",memo:`平方根よりもさらにレアな役。成り立ったらすごい！`},
    {Id:158  ,Name:"区画分けII" ,Description:"いずれか1つの桁を境に、一方は偶数のみ、もう一方は奇数のみで数字が構成されている。",memo:`元々「n^4」という名前のMYTHIC役だったのだが、成立条件が全く同じ既存の役があったので条件が変更。その結果RAREまで格下げされた悲しき存在。`},
    {Id:159  ,Name:"n^5" ,Description:"数字が「nを任意整数としたときの、n^5」のどれか1つと一致する。"},
    {Id:160  ,Name:"n^6" ,Description:"数字が「nを任意整数としたときの、n^6」のどれか1つと一致する。"},
    {Id:161  ,Name:"n^7" ,Description:"数字が「nを任意整数としたときの、n^7」のどれか1つと一致する。"},
    {Id:162  ,Name:"n^8" ,Description:"数字が「nを任意整数としたときの、n^8」のどれか1つと一致する。"},
    {Id:163  ,Name:"n^9" ,Description:"数字が「nを任意整数としたときの、n^9」のどれか1つと一致する。"},
    {Id:164  ,Name:"n^10" ,Description:"数字が「nを任意整数としたときの、n^10」のどれか1つと一致する。",memo:`0を引くと「n^2」~「n^10」まで全て成り立つためEPがとんでもないことになる。`},

    {Id:165 ,Name:"パルス(上)"     , Description:"数字の中に1つだけ6以上の数が存在し、それ以外の桁は全て4以下である。"},
    {Id:166 ,Name:"パルス(下)"     , Description:"数字の中に1つだけ4以下の数が存在し、それ以外の桁は全て6以上である。"},
    {Id:167 ,Name:"盆地"           , Description:"両端以外の全ての桁が両端の桁より小さい。"},
    {Id:168 ,Name:"高地"           , Description:"両端以外の全ての桁が両端の桁より大きい。"},
    {Id:169 ,Name:"カルテット"      , Description:"数字がちょうど4種類の数で構成されている。"},
    {Id:170 ,Name:"トリニティ"      , Description:"数字がちょうど3種類の数で構成されている。"},
    {Id:171 ,Name:"カルテット・センチュリー", Description:"数字が25で終わる。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:172 ,Name:"ハーフ・センチュリー",Description:"数字が50で終わる。",memo:`本家RNGdleからの逆輸入役である。(本家だと「Semi-Century」という名前らしい。)`},
    {Id:173 ,Name:"掛け算で表すには難しい", Description:"数字を素因数分解したとき、50以上の素数が現れる。",memo:`素数の下位互換的な奴。`},
    {Id:174 ,Name:"階乗"           , Description:"数字が任意の整数の階乗と一致する。",memo:`成立パターンはなんと11通りしかなく、MYTHICの中でも上澄みの存在である。`},//
    {Id:175 ,Name:"2連2組"         , Description:"2桁連続で同じ数が続くパターンが、2回現れる。"},//
    {Id:176 ,Name:"2連3組"         , Description:"2桁連続で同じ数が続くパターンが、3回現れる。"},//
    {Id:177 ,Name:"2連4組"         , Description:"2桁連続で同じ数が続くパターンが、4回現れる。"},//
    {Id:178 ,Name:"2連2連続"       , Description:"2桁連続で同じ数が続くパターンが、2連続で現れる。"},//
    {Id:179 ,Name:"2連3連続"       , Description:"2桁連続で同じ数が続くパターンが、3連続で現れる。"},//
    {Id:180 ,Name:"3連2組"         , Description:"3桁連続で同じ数が続くパターンが、2回現れる。"},//
    {Id:181 ,Name:"3連2連続"       , Description:"3桁連続で同じ数が続くパターンが、2連続で現れる。"},//
    {Id:182 ,Name:"4連2組"         , Description:"4桁連続で同じ数が続くパターンが、2回現れる。"},//
    {Id:183 ,Name:"銀河鉄道の夜"    , Description:"数字に「999」が含まれている。",memo:`元ネタは「銀河鉄道999」という歌から。ただし、名前が宮沢賢治の作品「銀河鉄道の夜」に似ていたので役名はこっちにした。`},//
    {Id:184 ,Name:"スリーナイン"    , Description:"数字が「999」で終わる。",memo:`本家RNGdleからの逆輸入役である。`},//
    {Id:185 ,Name:"クアッド・ナイン", Description:"数字が「9999」で終わる。",memo:`本家RNGdleからの逆輸入役である。`},//
    {Id:186 ,Name:"クイント・ナイン", Description:"数字が「99999」で終わる。",memo:`本家RNGdleからの逆輸入役である。`},//
    {Id:187 ,Name:"セクト・ナイン"  , Description:"数字が「999999」で終わる。",memo:`本家RNGdleからの逆輸入役である。`},//
    {Id:188 ,Name:"セプト・ナイン"  , Description:"数字が「9999999」で終わる。",memo:`本家RNGdleからの逆輸入役の発展形である。本家だと7桁はないので絶対に成立しない。`},//
    {Id:189 ,Name:"有効数字1桁"     , Description:"左から1番目以外の桁が全て0である。",memo:`有効数字系で一番レアな役。成立したらすごい！`},//
    {Id:190 ,Name:"有効数字2桁"     , Description:"左から2番目の桁が0以外で、それより右の桁は全て0である。"},//
    {Id:191 ,Name:"有効数字3桁"     , Description:"左から3番目の桁が0以外で、それより右の桁は全て0である。"},//
    {Id:192 ,Name:"有効数字4桁"     , Description:"左から4番目の桁が0以外で、それより右の桁は全て0である。"},//
    {Id:193 ,Name:"有効数字5桁"     , Description:"左から5番目の桁が0以外で、それより右の桁は全て0である。"},//
    {Id:194 ,Name:"有効数字6桁"     , Description:"左から6番目の桁が0以外で、それより右の桁は全て0である。",memo:`本来の有効数字の定義とは違う気もするが、まあいっか！`},//
    {Id:195 ,Name:"異端児"          , Description:"数字内に1つしか含まれてない数が1種類だけ存在し、それ以外の桁は全て同じ数である。"},//
    {Id:196 ,Name:"異端双子"        , Description:"数字内に2つしか含まれてない数が1種類だけ存在し、それ以外の桁は全て同じ数である。"},//
    {Id:197 ,Name:"異端児II"        , Description:"数字内に1つしか含まれてない数が2種類だけ存在し、それ以外の桁は全て同じ数である。"},//
    {Id:198 ,Name:"軽い相乗"        , Description:"全桁を掛け合わせた数字が6561以下である。(3^8以下)　ただし0を除く。"},//
    {Id:199 ,Name:"標準的な相乗"    , Description:"全桁を掛け合わせた数字が65536~1679616である。(4^8以上、6^8以下)"},//
    {Id:200 ,Name:"重い相乗"        , Description:"全桁を掛け合わせた数字が5764801以上である。(7^8以上)",memo:`記念すべきID200!`},//
    {Id:201 ,Name:"数分"            , Description:"数字が60で割り切れる。",memo:`1分は60秒`},
    {Id:202 ,Name:"数時間"          , Description:"数字が3600で割り切れる。",memo:`1時間は3600秒`},
    {Id:203 ,Name:"数日"            , Description:"数字が86400で割り切れる。",memo:`1日は86400秒　これを知ってると、Scratchで「2000年からの日数」ブロックを使った秒刻みタイマーができるので覚えておきたい。IMSでもフル活用されている。`},
    {Id:204 ,Name:"数週間"          , Description:"数字が604800で割り切れる。",memo:`1週間は604800秒　MKは1日=86400秒までしか暗記してないけど、人によっては覚えていそうだ。応用例が分からないが...笑`},
    {Id:205 ,Name:"連続マニア"      , Description:"同じ数が連続してない桁が存在しない。"},
    {Id:206 ,Name:"急変"            , Description:"隣の桁との差が9となる桁が存在する。"},
    {Id:207 ,Name:"隣人"            , Description:"隣の桁との差が1となる桁が存在する。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:208 ,Name:"四対子"          , Description:"2桁連続で同じ数が続くパターンが、4回現れる。ただし、同じ数が4連続してはいけない。",memo:`元ネタは麻雀の「七対子」から。`},
    {Id:209 ,Name:"完全同調"         , Description:"数字が全て同じ数で構成されている。"},
    {Id:210 ,Name:"韻"              , Description:"同じ2桁の部分文字列が2つ以上含まれている。",memo:`本家RNGdleからの逆輸入役である。本家と比べたら桁数が増えた分見かけやすくなった。`},
    {Id:211 ,Name:"重韻"             , Description:"同じ2桁の部分文字列が3つ以上含まれている。",memo:`「韻」の強化版。2が3になるだけで成立率はグンと下がる。`},
    {Id:212 ,Name:"高度な韻"         , Description:"同じ3桁の部分文字列が2つ以上含まれている。"},
    {Id:213 ,Name:"完璧な韻"         , Description:"同じ4桁の部分文字列が2つ以上含まれている。"},
    {Id:214 ,Name:"ミニ・エコー"     , Description:"同じ2桁の部分文字列が2つ以上隣接する形で含まれている。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:215 ,Name:"ミニ・エコー・トリプル", Description:"同じ2桁の部分文字列が3つ以上隣接する形で含まれている。",memo:`「ミニ・エコー」の進化形。なんか名前がテトリスの技「T-spin　triple」に似ている気がする。`},
    {Id:216 ,Name:"エコー"           , Description:"同じ3桁の部分文字列が2つ以上隣接する形で含まれている。",memo:`本家RNGdleからの逆輸入役である。保管庫式RNGdleは8桁まであるため比較的成り立ちやすい。`},
    {Id:217 ,Name:"ブックエンド"      , Description:"左端2桁が右端2桁と一致する。",memo:`本家RNGdleからの逆輸入役である。`},
    {Id:218 ,Name:"ミニ・スクランブル" , Description:"ソートすると等差数列となる3桁以上の数字の並びが存在する。",memo:`本家RNGdleでは、ソートした時等差数列ではなくそれぞれ差分が1でなくてはいけない。`},
    {Id:219 ,Name:"スクランブル"       , Description:"ソートすると等差数列となる4桁以上の数字の並びが存在する。",memo:`本家RNGdleでは、6桁の並びが必要であるが、こちらでは4桁で良い。そのためまあまあ成り立ちやすい。`},
    {Id:220 ,Name:"シーケンス(3桁)"    , Description:"等差数列となる3桁以上の数字の並びが存在する。"},
    {Id:221 ,Name:"シーケンス(4桁)"    , Description:"等差数列となる4桁以上の数字の並びが存在する。"},
    {Id:222 ,Name:"シーケンス(5桁)"    , Description:"等差数列となる5桁以上の数字の並びが存在する。"},
    {Id:223 ,Name:"シーケンス(6桁)"    , Description:"等差数列となる6桁以上の数字の並びが存在する。"},
    {Id:224 ,Name:"シーケンス(7桁)"    , Description:"等差数列となる7桁以上の数字の並びが存在する。"},
    {Id:225 ,Name:"シーケンス(8桁)"    , Description:"等差数列となる8桁以上の数字の並びが存在する。"},
    {Id:226 ,Name:"亀裂"              , Description:"数字に4と5が含まれていない。",memo:`適当にここいらでチルい条件の役が欲しいなーと思った末生まれた。`},
    {Id:227 ,Name:"タウスライス"       , Description:"数字に「628」が含まれている。",memo:`τ=6.28318530718... (円周率の2倍)`},
    {Id:228 ,Name:"黄金比スライス"     , Description:"数字に「162」が含まれている。",memo:`φ=(1+√5)/2=1.61803398875... 「φ」は「ふぁい」と読む。`},
    {Id:229 ,Name:"発散"              , Description:"左から右に向かって、数の差分の絶対値が増え続ける。ただし差分が途中で符号逆転してはいけない。(変化なしも可。)"},//
    {Id:230 ,Name:"収束"              , Description:"左から右に向かって、数の差分の絶対値が減り続ける。ただし差分が途中で符号逆転してはいけない。(変化なしも可。)"},//
    {Id:231 ,Name:"発散・振動"         , Description:"左から右に向かって、数の差分の絶対値が増え続ける。(変化なしも可。)"},
    {Id:232 ,Name:"収束・振動"         , Description:"左から右に向かって、数の差分の絶対値が減り続ける。(変化なしも可。)"},
    {Id:233 ,Name:"カクカク"           , Description:"数の差分が0以外となる部分が1ヶ所しかない。",memo:`何をもってして「カクカク」と命名したかは、作者にも分からない。`},
    {Id:234 ,Name:"カクカクII"         , Description:"数の差分が0以外となる部分が2ヶ所しかない。"},
    {Id:235 ,Name:"カクカクIII"        , Description:"数の差分が0以外となる部分が3ヶ所しかない。"},
    {Id:236 ,Name:"偶奇交互"           , Description:"左から右に向かって、偶数と奇数が交互に現れる。(最初は奇数と偶数どちらでも可。)"},
    {Id:237 ,Name:"線対称"             , Description:"数字を横向きにひっくり返しても同じように読める。",memo:`線対称の判定は数字をデジタル数字とみなして行われる。`},
    {Id:238 ,Name:"点対称"             , Description:"数字を180°回転しても同じように読める。",memo:`点対称の判定は数字をデジタル数字とみなして行われる。`},
    {Id:239 ,Name:"404エラー"          , Description:"数字に「404」が含まれている。",memo:`元ネタは「404 Not Found」　Web開発でよく知られるエラーである。`},//
    {Id:240 ,Name:"ダブル・アピアランス", Description:"全ての桁の数字の出現回数が2である。",memo:`出てる数の種類は少ないのにEPが高くならない数字を救うべくこの役が生まれた。`},
    {Id:241 ,Name:"仲良し"              , Description:"2回以上出現する数字が2種類以上存在する。",memo:`同じ数字が少しだけでも出ている時に成立する役が欲しかったため追加した。`},
    {Id:242 ,Name:"似た者の集い"        , Description:"連続する6桁内において、全桁の数字の出現回数が2である。",memo:`なぜ具体的に「連続する6桁」という条件を付け加えたのかは作者もよく分かっていない。`},
    {Id:243 ,Name:"ほぼ全員仲良し"      , Description:"2回以上出現する数字が3種類以上存在する。",memo:`「仲良し」の上位互換。`},
    {Id:244 ,Name:"池"                 , Description:"2桁連続で0が続く。",memo:`0を水と見なして、その広さから連想されるネーミングにしている。`},
    {Id:245 ,Name:"湖"                 , Description:"3桁連続で0が続く。",memo:`0を水と見なして、その広さから連想されるネーミングにしている。「池」の上位互換。`},
    {Id:246 ,Name:"海"                 , Description:"4桁以上連続で0が続く。",memo:`5桁以上連続で0が出ても別に新しい役は成立しない。なんと中途半端な...　「湖」の上位互換`},
    {Id:247 ,Name:"星空の見えない地球発4時のニュース", Description:"数字に「1984」が含まれている。",memo:`フロクロさんのボカロ曲である「<url name="黒塗り世界宛て書簡">https://www.youtube.com/watch?v=8BekVGwSX3c</url>」の歌詞「星空の見えない地球発4時のニュース」が元ネタの役。この歌詞をよく読むと「1984」が隠されている。`},
    {Id:248 ,Name:"足し算"             , Description:"左から1~3桁目のうち2つの桁の和が、残り1つの桁と一致する。",memo:`左端3桁で無性に足し算が成立してないか確かめる癖がついてしまったので役にしてみた。結構出現率は高い。`},
    {Id:249 ,Name:"足し算II"            , Description:"右から1~3桁目のうち2つの桁の和が、残り1つの桁と一致する。"},
    {Id:250 ,Name:"2桁足し算"           , Description:"左から1,2桁目、3,4桁目、5,6桁目で3つの数字を作った時、このうち2つの和が、残り1つの数字と一致する。"},
    {Id:251 ,Name:"2桁足し算II"         , Description:"右から6,5桁目、4,3桁目、2,1桁目で3つの数字を作った時、このうち2つの和が、残り1つの数字と一致する。"},
    {Id:252 ,Name:"大小交互"           , Description:"左から右に向かって、0~4と5~9が交互に現れる。(最初は0~4と5~9どちらも可。)"},
    {Id:253 ,Name:"掛け算"             , Description:"左から1~3桁目のうち2つの桁の積が、残り1つの桁と一致する。"},
    {Id:254 ,Name:"掛け算II"            , Description:"右から1~3桁目のうち2つの桁の積が、残り1つの桁と一致する。"},
    {Id:255 ,Name:"2桁掛け算"           , Description:"左から1,2桁目、3,4桁目、5,6桁目で3つの数字を作った時、このうち2つの積が、残り1つの数字と一致する。"},
    {Id:256 ,Name:"2桁掛け算II"         , Description:"右から6,5桁目、4,3桁目、2,1桁目で3つの数字を作った時、このうち2つの積が、残り1つの数字と一致する。",memo:`条件式が超絶長くて書く側が混乱しそうになった。`},
    {Id:257 ,Name:"簡単に分解できる"     , Description:"数字が2,3,5,7のみを用いて素因数分解可能であるか、もしくはちょうど1である。",memo:`中学の数学のテストだとこういう数字多いけど、いざ0~1億の中にいくつあるかと言われたら、意外と少ないのである。`},
    {Id:258 ,Name:"二重階乗"            , Description:"数字が任意の整数の二重階乗と一致する。",memo:`二重階乗は、n!!で表され、n×(n-2)×(n-4)×...×(1か2)と計算される。n!より成り立つパターンは多いがそれでも成立パターンは僅か17通りであり、MYTHICの中でもレアな存在。`},
    {Id:259 ,Name:"安定した変化"        , Description:"数の差分の絶対値がどの部分でも一定である。"},//
    {Id:260 ,Name:"ファイブ・オブ・ア・カインド", Description:"数字の中に同じ数が5つ現れる。",memo:`本当は「フォーオブアカインド」もやりたかったのだが、既に同じ条件の役があったため不採用となった。`},//
    {Id:261 ,Name:"足して10"            , Description:"両端の桁の和が10である。",memo:`息抜きにまた緩い条件の役が欲しくなったので追加してみた。`},
    {Id:262 ,Name:"日本一高い山"        , Description:"数字に「3776」が含まれている。",memo:`日本一高い山である富士山の標高3776[m]が元ネタ。`},
    {Id:263 ,Name:"世界一高い山"        , Description:"数字に「8848」が含まれている。",memo:`世界最高峰の山であるエベレストの標高8,848[m]が元ネタ。本当はAIが世界一深い湖や海溝なども提案してくれたのだが、ネットに上がってた数字がバラバラだったため不採用となった。`},
    {Id:264 ,Name:"世界一長い川"        , Description:"数字に「6695」が含まれている。",memo:`世界一長い川であるナイルの長さ6,695[km]が元ネタ。`},
    {Id:265 ,Name:"スリーカルテット・センチュリー", Description:"数字が75で終わる。",memo:`本家RNGdleにこの役があったので逆輸入で追加した。`},






    //以下、ピッタリ系　最大100種類ほど用意するつもり。
    {Id:1001,Name:"Excact 1",Description:"数字がぴったり1である。"},
    {Id:1002,Name:"Excact 2",Description:"数字がぴったり2である。"},
    {Id:1003,Name:"Excact 3",Description:"数字がぴったり3である。"},
    {Id:1004,Name:"Excact 4",Description:"数字がぴったり4である。"},
    {Id:1005,Name:"Excact 5",Description:"数字がぴったり5である。"},
    {Id:1006,Name:"Excact 6",Description:"数字がぴったり6である。"},
    {Id:1007,Name:"Excact 7",Description:"数字がぴったり7である。"},
    {Id:1008,Name:"Excact 8",Description:"数字がぴったり8である。"},
    {Id:1009,Name:"Excact 9",Description:"数字がぴったり9である。"},
    {Id:1010,Name:"Excact 10",Description:"数字がぴったり10である。"},

    {Id:1011,Name:"大昔",Description:"数字がぴったり88207130である。",memo:`MKがScratchに共有した作品の中で、最もURL番号が低いのがこれである。なお、MKが一番最初に共有した作品という訳ではなく、ごみ箱に埋まってたのを掘り起こしたものであり、今は「<url name="MK　ビートころころ9.1">https://scratch.mit.edu/projects/88207130/</url>」として再利用されている。`},
    {Id:1012,Name:"レガシー",Description:"数字がぴったり89818430である。",memo:`MKがScratchで3番目に共有した作品である。(<url>https://scratch.mit.edu/projects/89818430</url>)<br>1番目と2番目の共有作品はURL番号が1億を超えていたため繰り上げで3番目が採用となった。`},
    {Id:1013,Name:"円周率",Description:"数字がぴったり314である。",memo:`π=3.14159265359...`},
    {Id:1014,Name:"ネイピア数",Description:"数字がぴったり272である。",memo:`e=2.71828182846...　eはネイピア数を表す記号で、特に解析学において重要な定数となっている。`},
    {Id:1015,Name:"まさに悪魔",Description:"数字がぴったり666である。"},
    {Id:1016,Name:"謎ミーム",Description:"数字がぴったり67である。",memo:`「67ミーム」の進化形。成立させるのは難易度が高い。`},
    {Id:1017,Name:"初音ミク",Description:"数字がぴったり39である。",memo:`元ネタは、ボカロ文化の火付け役である大人気バーチャルシンガー「初音ミク」から。条件である「39」は「ミク」と読める。EXACT役で大変レアなので、略称である「ミク」から一転、フルネームが役名となった。`},
    {Id:1018,Name:"25時、ナイトコードで。",Description:"数字がぴったり25である。",memo:`元ネタは、プロセカのユニットの一つ「25時、ナイトコードで。」から。EXACT役で大変レアなので、略称である「ニーゴ」から一転、正式名称が役名となった。`},
    {Id:1019,Name:"超惜しい",Description:"数字がぴったり99999999である。",memo:`保管庫式RNGdleで引ける最大値1億より1だけ低い。いやあ惜しかったね！`},
    {Id:1020,Name:"1億",Description:"数字がぴったり100000000である。",memo:`保管庫式RNGdleで引ける最大値、1億である。おめでとう！`},

    {Id:1021,Name:"阪神",Description:"数字がぴったり334である。",memo:`2005年の日本シリーズで、阪神タイガースが千葉ロッテを前に33-4という大差で惨敗したことから33-4というネットスラングが生まれた。`},
    {Id:1022,Name:"死に面",Description:"数字がぴったり42である。",memo:`「アトランチスの謎」の42面は、どうあがいても自由落下で死ぬことしかできずゲームオーバーが確定することから「死に面」とも呼ばれている。`},
    {Id:1023,Name:"TOEICの最高点",Description:"数字がぴったり990である。",memo:`TOEICは10~990点の間を5点刻みで点数付けられる形式の試験で、日本では英語力を測る試験としてかなりメジャーなものである。進路選択においてTOEICの点数が関係してくることは少なくない。`},
    {Id:1024,Name:"404 NOT FOUND",Description:"数字がぴったり404である。",memo:`Web開発でよく知られるエラーである。`},
    {Id:1025,Name:"ジャックポット",Description:"数字がぴったり777である。"},
    {Id:1026,Name:"64",Description:"数字がぴったり64である。",memo:`もうちょっとマシな役名なかったのだろうか...　一応64は2^6であり、情報の分野では頻繁に見かける数字である。`},
    {Id:1027,Name:"8bit",Description:"数字がぴったり255である。",memo:`255は8bit二進数が表せる最大値を10進数に直した数字であるからこの役名になった。なお7bitや9bitなどは保管庫式RNGdleにはない。`},
    {Id:1028,Name:"保管庫誕生の時",Description:"数字がぴったり2026である。",memo:`MKの保管庫は2026年に誕生したということが役名の由来。`},
    {Id:1029,Name:"たかだなかの",Description:"数字がぴったり1210である。",memo:`<user>BOYKOTAROU</user>ことたかだなかのの誕生日が12月10日であることが名前の由来。`},
    {Id:1030,Name:"88☆彡",Description:"数字がぴったり88である。",memo:`まらしぃさんと堀江晶太(kemu)さんによるボカロ曲「<url name="88☆彡">https://www.youtube.com/watch?v=505rBX9MNcQ</url>」が名前の由来。プロセカに司バナー書き下ろし楽曲として収録されている。`},

    {Id:1031,Name:"ジャックポットサッドガール",Description:"数字がぴったり776である。"},
    {Id:1032,Name:"たかだなかのII",Description:"数字がぴったり20101210である。",memo:`<user>BOYKOTAROU</user>ことたかだなかのの誕生日が2010年12月10日であることが名前の由来。`},
    {Id:1033,Name:"煩悩",Description:"数字がぴったり108である。"},
    {Id:1034,Name:"七五三",Description:"数字がぴったり753である。"},
    {Id:1035,Name:"The End",Description:"数字がぴったり0である。"},
    {Id:1036,Name:"阪神II",Description:"数字がぴったり3304である。",memo:`「阪神」の別の形。向こうは334ちょうどで成り立つのに対しこちらは33と4の間に0が1つ入ると成立する。`},
    {Id:1037,Name:"銀河鉄道999",Description:"数字がぴったり999である。",memo:`元ネタは「銀河鉄道999」という歌から。MKは朧気ながら太鼓の達人Wiiでやったことがある。`},
    {Id:1038,Name:"FUKUOKA TRIP!!!",Description:"数字がぴったり57である。",memo:`元ネタは<user>BOYKOTAROU</user>さんの作品、「<url name="BKRボールころころ057＜裏命ちゃんのフクオカトリップ奇騒曲＞">https://scratch.mit.edu/projects/1236887249</url>」の使用曲「<url name="裏命ちゃんのフクオカトリップ奇騒曲">https://www.youtube.com/watch?v=YyUYbaBRi5g</url>」から。なおBKRころころの中で唯一他者によって作られた譜面であり、よりによって譜面制作者は僕である。`},
    {Id:1039,Name:"いますぐ輪廻",Description:"数字がぴったり54である。",memo:`元ネタは<user>BOYKOTAROU</user>さんの作品、「<url name="BKRボールころころ054＜______＞">https://scratch.mit.edu/projects/1223233897</url>」の使用曲「<url name="いますぐ輪廻">https://www.youtube.com/watch?v=3iUgKH8c7p4</url>」から。Lv1+ 24(昇格してLv1+ 25)という現環境でもトップクラスの難易度、そして不穏な演出が盛り込まれた作品で同じBKRシリーズ内ではひと際異彩を放つ。全体的に難しすぎるが、ラストには卑怯とも言うべきランダムレーザー配置が待ち構えており悉くAPを抹消してくる。こんな意味不明なステージなのに<url name="APした人">shijimi1221</url>がいるらしい。PSのインフレって怖いなあ。`},
    {Id:1040,Name:"ふたばちゃんねる",Description:"数字がぴったり28である。",memo:`YouTubeで活動している「ふたばちゃんねる」が元ネタ。数字に直して「28」となる。彼はマイクラ実況者の中でもかなりの古参である。`},

    {Id:1041,Name:"肉の日",Description:"数字がぴったり29である。",memp:`よく29日は肉の日と言われるイメージ。`},
    {Id:1042,Name:"プロセカ正式リリース日",Description:"数字がぴったり20200930である。",memo:`2020年9月30日はプロセカが正式リリースされた日である。6周年おめでとう！　時が経つのは早いなあ。<br>なお、MKは2026年1月4日に「怪獣になりたい」を遊びたくてこのゲームを入れたのだが、今は成績に支障が出るほどハマってしまっている。`},
    {Id:1043,Name:"気体定数",Description:"数字がぴったり831である。"},
    {Id:1044,Name:"110番",Description:"数字がぴったり110である。",memo:`事件があったらこの番号へ。多分警察の元へ繋がってる。`},
    {Id:1045,Name:"119番",Description:"数字がぴったり119である。"},
    {Id:1046,Name:"黄金数",Description:"数字がぴったり162である。",memo:`φ=1.61803398875...`},
    {Id:1047,Name:"円周率II",Description:"数字がぴったり31415927である。",memo:`π=3.14159265359...`},
    {Id:1048,Name:"ネイピア数II",Description:"数字がぴったり27182818である。",memo:`e=2.71828182846...`},
    {Id:1049,Name:"黄金数II",Description:"数字がぴったり16180340である。",memo:`φ=1.61803398875...`},
    {Id:1050,Name:"MKのScratch登録日",Description:"数字がぴったり20151022である。",memo:`2015年10月22日はMKがScratchに参加した日である。もう11年経ったってマジですか？`},

    {Id:1051,Name:"夜露死苦！！",Description:"数字がぴったり4649である。",memo:`元ネタは有名なヤンキー用語「夜露死苦」=「よろしく」=「4649」から。`},
    {Id:1052,Name:"r-906",Description:"数字がぴったり906である。",memo:`「r-906」とはボカロPの名前である。`},
    {Id:1053,Name:"タウ",Description:"数字がぴったり628である。",memo :`τ=6.28318530718...`},
    {Id:1054,Name:"タウII",Description:"数字がぴったり62831853である。",memo:`τ=6.28318530718...`},
    {Id:1055,Name:"DECO*27",Description:"数字がぴったり27である。",memo:`「DECO*27」とはボカロPの名前である。`},
    {Id:1056,Name:"バンダイナムコ",Description:"数字がぴったり765である。",memo:`<user>wakannai123</user>からのリクエストで追加が決定した。バンダイナムコと言えば太鼓の達人...(それ以外にもあるやろ。)`},
    {Id:1057,Name:"黒塗り世界宛て書簡",Description:"数字がぴったり1984である。",memo:`フロクロさんのボカロ曲である「<url name="黒塗り世界宛て書簡">https://www.youtube.com/watch?v=8BekVGwSX3c</url>」の歌詞「星空の見えない地球発4時のニュース」が元ネタの役。この歌詞をよく読むと「1984」が隠されている。EXACT役になり、曲名から役が命名されることとなった。なお「1984」というのは「<url name="1984年">https://dic.pixiv.net/a/1984%E5%B9%B4%28%E5%B0%8F%E8%AA%AC%29</url>」という名前の小説を指す。`},
    {Id:1058,Name:"超・謎ミーム",Description:"数字がぴったり67676767である。",memo:`「67ミーム」の進化形その2。成立させるのは難易度が高い。`},
    {Id:1059,Name:"富士山",Description:"数字がぴったり3776である。",memo:`日本一高い山である富士山の標高3,776[m]が元ネタ。EXACT役となり役名は山の名前から直接取られた。`},
    {Id:1060,Name:"エベレスト",Description:"数字がぴったり8848である。",memo:`世界一高い山であるエベレストの標高8,848[m]が元ネタ。EXACT役となり役名は山の名前から直接取られた。エベレストは別名「チョモランマ」とも...`},

    {Id:1061,Name:"ナイル川",Description:"数字がぴったり6695である。",memo:`世界一長い川であるナイルの長さ6,695[km]が元ネタ。EXACT役となり役名は川の名前から直接取られた。`},
    {Id:1062,Name:"ぼくらの16bit戦争",Description:"数字がぴったり16である。",memo:`sasakure. UKさんのボカロ曲である「<url name="ぼくらの16bit戦争">https://www.youtube.com/watch?v=XKTDNQ2sTvM</url>」が元ネタの役。プロセカだと2027年1月にAPPENDの追加が決定されプレイヤー発狂確定となった。(元々高難度である。)`},
    {Id:1063,Name:"保管庫誕生の時II",Description:"数字がぴったり20260318である。",memo:`MKの保管庫は2026年3月18日に誕生したということが役名の由来。(<url name="保管庫のGitHubリポジトリへの最初のコミット">https://github.com/Em-Keejp/Em-Keejp.github.io/commits/main/?after=517a13af8df9f970eb9aee302fce8810cc85728d+174</url>がこの日時だった。しかもこの日はテストも兼ねていたからか8回もコミットしていたらしい...懐かしい。)`},

];

//↓---------------数値分析部--------------------------------------------------------------------------

class numberForAnalyze{ //解析するうえで役立つ機能を集めたクラス。後の判別関数も全て引数はこれ。

    constructor(num){
        //分析するうえで役立つ変数、関数(宣言、原形のみ)
        this.s = String(num); //数字(文字列)
        this.n = num; //数字(数字)
        this.d = this.s.length; //桁数
        this.k = 0;//数の種類
        this.dsum =0; //桁数の合計
        this.dvol =1; //桁数の総積
        this.min=9 //最小値
        this.max=0 //最大値

        this.ap=[0,0,0,0,0,0,0,0,0,0]; //数値の出現数(0~9)
        for(let i=1 ; i<=this.d ; i++){
            if(this.ap[this.lef(i)]==0)this.k++;
            this.ap[this.lef(i)]++;
            this.dsum += Number(this.lef(i));
            this.dvol *= Number(this.lef(i));
            if(Number(this.lef(i))>this.max){this.max=Number(this.lef(i));}
            if(Number(this.lef(i))<this.min){this.min=Number(this.lef(i));}
        }
        this.amax = Math.max(...this.ap)//最大出現数
        this.amin = Math.min(...this.ap)//最小出現数(だいたいは1)

        this.cap=[]; //数字の出現数(連続)
        for(let i=1 ; i<=this.d ; i++){
            if(i>1 && this.lef(i)==this.lef(i-1)){
                this.cap[this.cap.length-1].c++;
            }else{
                this.cap.push({n:this.lef(i) ,c:1});
            }
        }
        this.cmax = Math.max(...this.cap.map(item => item.c));//最大連続数
        this.cmin = Math.min(...this.cap.map(item => item.c));//最小連続数(だいたいは1)

        this.dif=[]; //各桁の差分
        this.adif=[]; //各桁の絶対値差分
        for(let i=2 ; i<=this.d ; i++){
            this.dif.push(Number(this.lef(i))-Number(this.lef(i-1)));
            this.adif.push(Math.abs(Number(this.lef(i))-Number(this.lef(i-1))));
        }
        this.dmax = Math.max(...this.dif);//最大差分大きさ
        this.dmin = Math.min(...this.dif);//最小差分大きさ
        this.admax = Math.max(...this.adif);//最大絶対値差分大きさ
        this.admin = Math.min(...this.adif);//最小絶対値差分大きさ
    }

    lef(i){ //letter of ~　数字のi番目だけを切り出すショートカット記法を導入
        if(i>this.d)return "o";
        if(i<1)return "u";
        return this.s.substring(i-1,i);
    }

    lefn(i){ //letter of (number)~　数字のi番目だけを数字型で切り出すショートカット記法を導入
        if(i>this.d)return 0;
        if(i<1)return 0;
        return Number(this.s.substring(i-1,i));
    }
}



function numAnalyze(num){ //rollした数字を分析する関数

    let na = new numberForAnalyze(num); //数字(クラス) numberForAnalyzeを短縮

    const r={}; //結果(resultを短縮)
//--------------------ピッタリ系------------------------------------------------
    r.I1001=(num==1);
    r.I1002=(num==2);
    r.I1003=(num==3);
    r.I1004=(num==4);
    r.I1005=(num==5);
    r.I1006=(num==6);
    r.I1007=(num==7);
    r.I1008=(num==8);
    r.I1009=(num==9);
    r.I1010=(num==10);

    r.I1011=(num==88207130);
    r.I1012=(num==89818430);
    r.I1013=(num==314);
    r.I1014=(num==272);
    r.I1015=(num==666);
    r.I1016=(num==67);
    r.I1017=(num==39);
    r.I1018=(num==25);
    r.I1019=(num==99999999);
    r.I1020=(num==100000000);

    r.I1021=(num==334);
    r.I1022=(num==42);
    r.I1023=(num==990);
    r.I1024=(num==404);
    r.I1025=(num==777);
    r.I1026=(num==64);
    r.I1027=(num==255);
    r.I1028=(num==2026);
    r.I1029=(num==1210);
    r.I1030=(num==88);

    r.I1031=(num==776);
    r.I1032=(num==20101210);
    r.I1033=(num==108);
    r.I1034=(num==753);
    r.I1035=(num==0);
    r.I1036=(num==3304);
    r.I1037=(num==999);
    r.I1038=(num==57);
    r.I1039=(num==54);
    r.I1040=(num==28);

    r.I1041=(num==29);
    r.I1042=(num==20200930);
    r.I1043=(num==831);
    r.I1044=(num==110);
    r.I1045=(num==119);
    r.I1046=(num==162);
    r.I1047=(num==31415927);
    r.I1048=(num==27182818);
    r.I1049=(num==16180340);
    r.I1050=(num==20151022);

    r.I1051=(num==4649);
    r.I1052=(num==906);
    r.I1053=(num==628);
    r.I1054=(num==62831853);
    r.I1055=(num==27);
    r.I1056=(num==765);
    r.I1057=(num==1984);
    r.I1058=(num==67676767);
    r.I1059=(num==3776);
    r.I1060=(num==8848);

    r.I1061=(num==6695);
    r.I1062=(num==16);
    r.I1063=(num==20260318);

//--------------------判別系------------------------------------------------
    r.I1  = (num%2==0); //偶数
    r.I2  = (num%2==1); //奇数
    r.I3  = isPrime(na); //素数
    r.I4  = iskaibunn(na); //回文

    r.I5  = (na.cmax>=2); //2連
    r.I6  = (na.cmax>=3); //3連
    r.I7  = (na.cmax>=4); //4連
    r.I8  = (na.cmax>=5); //5連
    r.I9  = (na.cmax>=6); //6連
    r.I10 = (na.cmax>=7); //7連
    r.I11 = (na.cmax>=8); //8連

    r.I12 = (2 > na.amax); //不均衡
    r.I13 = !(na.ap.includes(1)); //全員仲良し(na.apに1がいない。)
    r.I14 = (na.lef(na.d)==0); //0に還りつく
    r.I15 = (na.lef(na.d)==0 && na.lef(na.d-1)==0); //センチュリー

    r.I16 = (na.d==9); //9桁
    r.I17 = (na.d==8); //8桁
    r.I18 = (na.d==7); //7桁
    r.I19 = (na.d==6); //6桁
    r.I20 = (na.d==5); //5桁
    r.I21 = (na.d==4); //4桁
    r.I22 = (na.d==3); //3桁
    r.I23 = (na.d==2); //2桁
    r.I24 = (na.d==1); //1桁

    r.I25 = (na.ap[9]>=2);
    r.I26 = (na.ap[8]>=2);
    r.I27 = (na.ap[7]>=2);
    r.I28 = (na.ap[6]>=2);
    r.I29 = (na.ap[5]>=2);
    r.I30 = (na.ap[4]>=2);
    r.I31 = (na.ap[3]>=2);
    r.I32 = (na.ap[2]>=2);
    r.I33 = (na.ap[1]>=2);
    r.I34 = (na.ap[0]>=2);
    
    r.I35 = (na.ap[9]==1);
    r.I36 = (na.ap[8]==1);
    r.I37 = (na.ap[7]==1);
    r.I38 = (na.ap[6]==1);
    r.I39 = (na.ap[5]==1);
    r.I40 = (na.ap[4]==1);
    r.I41 = (na.ap[3]==1);
    r.I42 = (na.ap[2]==1);
    r.I43 = (na.ap[1]==1);
    r.I44 = (na.ap[0]==1);

    r.I45 = (num >= 90000000); //大きな数
    r.I46 = (num >= 99000000); //巨大数
    r.I47 = (num <= 10000000); //小さい数
    r.I48 = (num <= 1000000); //微小数
    r.I49 = (40000000 <= num && num <= 60000000); //おおよそ中央
    r.I50 = (Math.sqrt(num)%1.0==0) //平方根
    r.I51 = (Math.sqrt(Math.sqrt(num))%1.0==0) //平方根の平方根
    r.I52 = (na.ap[0]==0);
    r.I53 = isWave(na);
    r.I54 = ((na.ap[0]+na.ap[2]+na.ap[4]+na.ap[6]+na.ap[8])==0)||((na.ap[1]+na.ap[3]+na.ap[5]+na.ap[7]+na.ap[9])==0);
    r.I55 = ((na.ap[0]+na.ap[1]+na.ap[2]+na.ap[3]+na.ap[4])==0)||((na.ap[5]+na.ap[6]+na.ap[7]+na.ap[8]+na.ap[9])==0);
    r.I56 = ((na.ap[0]+na.ap[1]+na.ap[2]+na.ap[3]+na.ap[4]+na.ap[5])==0);
    r.I57 = ((na.ap[4]+na.ap[5]+na.ap[6]+na.ap[7]+na.ap[8]+na.ap[9])==0);
    r.I58 = (30<=na.dsum && na.dsum<=42);
    r.I59 = (na.dsum<=24);
    r.I60 = (48<=na.dsum);
    r.I61 = (na.dsum==21);
    r.I62 = (na.dsum<=8);
    r.I63 = (64<=na.dsum);
    r.I64 = (na.lef(1)==1);
    r.I65 = ((na.ap[0]>0)+(na.ap[1]>0)+(na.ap[2]>0)+(na.ap[3]>0)+(na.ap[4]>0)+(na.ap[5]>0)+(na.ap[6]>0)+(na.ap[7]>0)+(na.ap[8]>0)+(na.ap[9]>0) >= 5);
    r.I66 = (num>=100000);
    r.I67 = (num>=1000000);
    r.I68 = (num>=10000000);
    r.I69 = (na.cmax==1);
    r.I70 = (Number(na.lef(1))>Number(na.lef(na.d)))
    r.I71 = (na.admax<=1);
    r.I72 = (na.admin>=2);
    r.I73 = (na.dmin>=0);//広義単調増加
    r.I74 = (na.dmax<=0);//広義単調減少
    r.I75 = (na.dmin>=1);//狭義単調増加
    r.I76 = (na.dmax<=-1);//狭義単調減少
    r.I77 = (Math.abs(Number(na.lef(1))-Number(na.lef(na.d)))==1);
    r.I78 = isMountain(na);//mountain
    r.I79 = isMesa(na);//mesa
    r.I80 = isCanyon(na);//canyon
    r.I81 = isValley(na);//valley
    r.I82 = (na.k==2);
    r.I83 = (na.s.includes("42"));
    r.I84 = (na.s.includes("666"));
    r.I85 = (na.s.includes("931"));
    r.I86 = (num%11==0);
    r.I87 = ((na.ap[1]+na.ap[2]+na.ap[4]+na.ap[5]+na.ap[7]+na.ap[8])==0);
    r.I88 = (na.ap[0]>0 && na.ap[9]>0);
    r.I89 = isGravelRoad(na);
    r.I90 = (isGravelRoad(na)&&na.cmax<2);
    r.I91 = (isGravelRoad(na)&&na.cmax<2&&na.k==2);
    r.I92 = isSquareWave(na,2);
    r.I93 = isSquareWave(na,3);
    r.I94 = isSquareWave(na,4);
    r.I95 = ((Number(na.lef(1))<=na.min)&&(Number(na.lef(na.d))>=na.max))||((Number(na.lef(na.d))<=na.min)&&(Number(na.lef(1))>=na.max))
    r.I96 = (num%12==0);
    r.I97 = (na.s.includes("67"));
    r.I98 = (na.s.includes("25"));
    r.I99 = (na.s.includes("39"));
    r.I100= (na.lef(na.d)==5);
    r.I101= (na.amax>=4);
    r.I102= isIland(na);
    r.I103= isFarIland(na);
    r.I104= isSeparate(na,[0,1,2,3,4]);
    r.I105= Math.abs(na.max-na.min)<=2
    r.I106= (num%7==0);
    r.I107 = (na.s.includes("777"));
    r.I108 = isHop(na,1)
    r.I109 = isHop(na,2)
    r.I110 = isHop(na,3)

    r.I111 = (na.s.includes("1"));
    r.I112 = (na.s.includes("2"));
    r.I113 = (na.s.includes("3"));
    r.I114 = (na.s.includes("4"));
    r.I115 = (na.s.includes("5"));
    r.I116 = (na.s.includes("6"));
    r.I117 = (na.s.includes("7"));
    r.I118 = (na.s.includes("8"));
    r.I119 = (na.s.includes("9"));
    r.I120 = (na.s.includes("0"));

    r.I121 = ((na.ap[2]+na.ap[3]+na.ap[4]+na.ap[5]+na.ap[6]+na.ap[7]+na.ap[8]+na.ap[9])==0);
    r.I122 = isLonely(na);
    r.I123 = ((na.lef(1))==(na.lef(na.d)));
    r.I124 = (na.s.includes("108"));
    r.I125 = isStep(na,33,4);
    r.I126 = isStep(na,33,4,"betweenOnly0");
    r.I127 = isStep(na,29,825);
    r.I128 = (na.s.includes("500")||na.s.includes("700")||na.s.includes("1200")||na.s.includes("1600")||na.s.includes("1900")||na.s.includes("2800"));
    r.I129 = (na.s.includes("10")||na.s.includes("16")||na.s.includes("25")||na.s.includes("32")||na.s.includes("35")||na.s.includes("38"));
    r.I130 = (na.s.includes("2500")||na.s.includes("2555")||na.s.includes("2586")||na.s.includes("1644")||na.s.includes("2050")||na.s.includes("2117")||na.s.includes("2173")||na.s.includes("2334")||na.s.includes("2357"));
    r.I131 = (na.s.includes("2800")||na.s.includes("2333"));
    r.I132 = (na.s.includes("3000"));
    r.I133 = (((na.lef(1))==1)&&((na.lef(2))==3)&&((na.lef(3))==5));
    r.I134 = (((na.lef(1))==3)&&((na.lef(2))==0)&&((na.lef(3))==0)&&((na.lef(4))==0));
    r.I135 = (na.s.includes("29"));
    r.I136 = (na.s.includes("831"));
    r.I137 = (na.s.includes("314"));
    r.I138 = (na.s.includes("272"));
    r.I139 = (na.ap[na.max]==1);
    r.I140 = (na.ap[na.min]==1);
    r.I141 = isPacked(na);

    r.I142 = (na.ap[0]+na.ap[9]==0);
    r.I143 = isPowerofn(na,2);
    r.I144 = isPowerofn(na,3);
    r.I145 = isPowerofn(na,4);
    r.I146 = isPowerofn(na,5);
    r.I147 = isPowerofn(na,6);
    r.I148 = isPowerofn(na,7);
    r.I149 = isPowerofn(na,8);
    r.I150 = isPowerofn(na,9);
    r.I151 = isPowerofn(na,10);
    r.I152 = isPowerofn(na,11);
    r.I153 = isPowerofn(na,12);
    r.I154 = isPowerofn(na,13);
    r.I155 = isPowerofn(na,14);
    r.I156 = isPowerofn(na,15);
    r.I157 = isnthRoot(na,3);
    r.I158 = isSeparate(na,[0,2,4,6,8]);
    r.I159 = isnthRoot(na,5);
    r.I160 = isnthRoot(na,6);
    r.I161 = isnthRoot(na,7);
    r.I162 = isnthRoot(na,8);
    r.I163 = isnthRoot(na,9);
    r.I164 = isnthRoot(na,10);

    r.I165 = (na.ap[5]==0)&&(na.ap[6]+na.ap[7]+na.ap[8]+na.ap[9]==1);
    r.I166 = (na.ap[5]==0)&&(na.ap[0]+na.ap[1]+na.ap[2]+na.ap[3]+na.ap[4]==1);
    r.I167 = isBasin(na);
    r.I168 = isPlateau(na);
    r.I169 = (na.k==4);
    r.I170 = (na.k==3);
    r.I171 = ((na.lef(na.d-1))==2)&&((na.lef(na.d))==5);
    r.I172 = ((na.lef(na.d-1))==5)&&((na.lef(na.d))==0);
    r.I173 = isNearPrime(na);
    r.I174 = ["1","2","6","24","120","720","5040","40320","362880","3628800","39916800"].includes(num);
    r.I175 = isPair(na,2,2,false);//2連2組
    r.I176 = isPair(na,2,3,false);//2連3組
    r.I177 = isPair(na,2,4,false);//2連4組
    r.I178 = isPair(na,2,2,true);//2連2連続
    r.I179 = isPair(na,2,3,true);//2連2連続
    r.I180 = isPair(na,3,2,false);//3連2組
    r.I181 = isPair(na,3,2,true);//3連2連続
    r.I182 = isPair(na,4,2,false);//4連2組
    r.I183 = (na.s.includes("999"));
    r.I184 = (((na.lef(na.d-2))==9)&&((na.lef(na.d-1))==9)&&((na.lef(na.d))==9));
    r.I185 = (((na.lef(na.d-3))==9)&&r.I184);
    r.I186 = (((na.lef(na.d-4))==9)&&r.I185);
    r.I187 = (((na.lef(na.d-5))==9)&&r.I186);
    r.I188 = (((na.lef(na.d-6))==9)&&r.I187);
    r.I189 = isSignificantfigures(na,1);
    r.I190 = isSignificantfigures(na,2);
    r.I191 = isSignificantfigures(na,3);
    r.I192 = isSignificantfigures(na,4);
    r.I193 = isSignificantfigures(na,5);
    r.I194 = isSignificantfigures(na,6);
    r.I195 = isMaverick(na,1);
    r.I196 = isMaverick(na,2);
    r.I197 = isMaverick(na,3);
    r.I198 = (0<na.dvol && na.dvol<=6561);
    r.I199 = (65536<=na.dvol && na.dvol<=1679616);
    r.I200 = (5764801<=na.dvol);
    r.I201 = (num%60==0);
    r.I202 = (num%3600==0);
    r.I203 = (num%86400==0);
    r.I204 = (num%604800==0);
    r.I205 = Math.min(...na.cap.map(item => item.c))>1;
    r.I206 = (na.adif).includes(9);
    r.I207 = (na.adif).includes(1);
    r.I208 = (na.cap.length==4)&&(na.cap[0].c==2)&&(na.cap[1].c==2)&&(na.cap[2].c==2)&&(na.cap[3].c==2);
    r.I209 = isMaverick(na,4);
    r.I210 = isRhyme(na,2,2);
    r.I211 = isRhyme(na,2,3);
    r.I212 = isRhyme(na,3,2);
    r.I213 = isRhyme(na,4,2);
    r.I214 = isRhyme(na,2,2,true);
    r.I215 = isRhyme(na,2,3,true);
    r.I216 = isRhyme(na,3,2,true);
    r.I217 = (na.lef(1)==na.lef(na.d-1))&&(na.lef(2)==na.lef(na.d));
    r.I218 = isScramble(na,3);
    r.I219 = isScramble(na,4);
    r.I220 = isSequence(na,3);
    r.I221 = isSequence(na,4);
    r.I222 = isSequence(na,5);
    r.I223 = isSequence(na,6);
    r.I224 = isSequence(na,7);
    r.I225 = isSequence(na,8);
    r.I226 = (na.ap[4]+na.ap[5]==0);
    r.I227 = (na.s.includes("628"));
    r.I228 = (na.s.includes("162"));
    r.I229 = isDivergenceOrConvergence(na,"Divergence",false);
    r.I230 = isDivergenceOrConvergence(na,"Convergence",false);
    r.I231 = isDivergenceOrConvergence(na,"Divergence",true);
    r.I232 = isDivergenceOrConvergence(na,"Convergence",true);
    r.I233 = na.adif.filter(item => item>0).length==1;
    r.I234 = na.adif.filter(item => item>0).length==2;
    r.I235 = na.adif.filter(item => item>0).length==3;
    r.I236 = isAlternating(na,[0,2,4,6,8],[1,3,5,7,9]);
    r.I237 = isLineSymmetry(na);
    r.I238 = isPointSymmetry(na);
    r.I239 = (na.s.includes("404"));
    r.I240 = (na.ap.filter(item => item>0).every(item => item==2));
    r.I241 = (na.ap.filter(item => item>=2).length>=2);
    r.I242 = isGroup(na)
    r.I243 = (na.ap.filter(item => item>=2).length>=3);
    r.I244 = (na.s.includes("00"));
    r.I245 = (na.s.includes("000"));
    r.I246 = (na.s.includes("0000")||na.s.includes("00000")||na.s.includes("000000")||na.s.includes("0000000")||na.s.includes("00000000"));
    r.I247 = (na.s.includes("1984"));
    r.I248 = (na.d>=3)&&((na.lefn(1)+na.lefn(2)==na.lefn(3))||(na.lefn(1)+na.lefn(3)==na.lefn(2))||(na.lefn(2)+na.lefn(3)==na.lefn(1)));
    r.I249 = (na.d>=3)&&((na.lefn(na.d)+na.lefn(na.d-1)==na.lefn(na.d-2))||(na.lefn(na.d)+na.lefn(na.d-2)==na.lefn(na.d-1))||(na.lefn(na.d-1)+na.lefn(na.d-2)==na.lefn(na.d)));
    r.I250 = (na.d>=6)&&((na.lefn(1)*10+na.lefn(2)+na.lefn(3)*10+na.lefn(4)==na.lefn(5)*10+na.lefn(6))||(na.lefn(1)*10+na.lefn(2)+na.lefn(5)*10+na.lefn(6)==na.lefn(3)*10+na.lefn(4))||(na.lefn(3)*10+na.lefn(4)+na.lefn(5)*10+na.lefn(6)==na.lefn(1)*10+na.lefn(2)));
    r.I251 = (na.d>=6)&&((na.lefn(na.d-1)*10+na.lefn(na.d)+na.lefn(na.d-3)*10+na.lefn(na.d-2)==na.lefn(na.d-5)*10+na.lefn(na.d-4))||(na.lefn(na.d-1)*10+na.lefn(na.d)+na.lefn(na.d-5)*10+na.lefn(na.d-4)==na.lefn(na.d-3)*10+na.lefn(na.d-2))||(na.lefn(na.d-3)*10+na.lefn(na.d-2)+na.lefn(na.d-5)*10+na.lefn(na.d-4)==na.lefn(na.d-1)*10+na.lefn(na.d)));
    r.I252 = isAlternating(na,[0,1,2,3,4],[5,6,7,8,9]);
    r.I253 = (na.d>=3)&&((na.lefn(1)*na.lefn(2)==na.lefn(3))||(na.lefn(1)*na.lefn(3)==na.lefn(2))||(na.lefn(2)*na.lefn(3)==na.lefn(1)));
    r.I254 = (na.d>=3)&&((na.lefn(na.d)*na.lefn(na.d-1)==na.lefn(na.d-2))||(na.lefn(na.d)*na.lefn(na.d-2)==na.lefn(na.d-1))||(na.lefn(na.d-1)*na.lefn(na.d-2)==na.lefn(na.d)));
    r.I255 = (na.d>=6)&&(((na.lefn(1)*10+na.lefn(2))  *  (na.lefn(3)*10+na.lefn(4))==na.lefn(5)*10+na.lefn(6))  ||  ((na.lefn(1)*10+na.lefn(2))  *  (na.lefn(5)*10+na.lefn(6))==na.lefn(3)*10+na.lefn(4))  ||  ((na.lefn(3)*10+na.lefn(4))  *  (na.lefn(5)*10+na.lefn(6))==na.lefn(1)*10+na.lefn(2)));
    r.I256 = (na.d>=6)&&(((na.lefn(na.d-1)*10+na.lefn(na.d))  *  (na.lefn(na.d-3)*10+na.lefn(na.d-2))==na.lefn(na.d-5)*10+na.lefn(na.d-4))  ||  ((na.lefn(na.d-1)*10+na.lefn(na.d))  *  (na.lefn(na.d-5)*10+na.lefn(na.d-4))==na.lefn(na.d-3)*10+na.lefn(na.d-2))  ||  ((na.lefn(na.d-3)*10+na.lefn(na.d-2))  *  (na.lefn(na.d-5)*10+na.lefn(na.d-4))==na.lefn(na.d-1)*10+na.lefn(na.d)));
    r.I257 = isEasyToFactor(na);
    r.I258 = ["1","2","3","8","15","48","105","384","945","3840","10395","46080","135135","645120","2027025","10321920","34459425"].includes(num);//二重階乗
    r.I259 = na.adif.every(item => item==na.adif[0]);//安定した変化
    r.I260 = (na.amax>=5);
    r.I261 = (na.lefn(1)+na.lefn(na.d)==10);
    r.I262 = (na.s.includes("3776"));
    r.I263 = (na.s.includes("8848"));
    r.I264 = (na.s.includes("6695"));
    r.I265 = (na.lefn(na.d-1)==7)&&(na.lefn(na.d)==5);


    if(consoleAvoid==0){
        console.log("使用データ");
        console.log(na);
        console.log("分析結果");
        console.log(r);
    }

    return r;
}

function isPrime(na){ //素数判定
    if(na.n<=1)return false;
    if(na.n<=2)return true;
    if(na.n>5&&(na.n%2==0 || na.n%3==0 || na.n%5==0))return false; //大部分の数字はここでカットして時短を図る。

    let i=1
    const repeatLimit = Math.ceil(Math.sqrt(na.n));
    while(i <= repeatLimit-1){
        i++;
        if(na.n%i==0)return false;
    }

    return true;
}

function isNearPrime(na){ //素数っぽいもの判定
    if(na.n<=1)return false;
    let i=2
    while(1){
        if(na.n%i==0)return false;
        if(i>=50)return true;
        i++;
    }
}


function iskaibunn(na){//回文判定
    for(let i=1 ; i<=na.d ; i++){
        if( na.lef(i) != na.lef(na.d+1-i) )return false;
    }
    return true;
}

function isWave(na){ //正弦波判定
    for(let i=1 ; i<=360 ; i++){
        if(Math.round(Math.sin(i*Math.PI/180)*100000000) == na.n)return true;
    }
    return false;
}

function isMountain(na){ //山判定
    if(isMesa(na)&&na.cmax<2)return true;
}

function isMesa(na){ //メサ判定
    if((na.dmin>=0)||(na.dmax<=0))return false;
    let part="up";
    for(let i=0 ; i<na.dif.length ; i++){
        if(na.dif[i]<0 && part=="up"){
            part="down"
        }else if(na.dif[i]>0 && part=="down"){
            return false;
        }
    }
    return true;
}

function isCanyon(na){ //渓谷判定
    if(isValley(na)&&na.cmax<2)return true;
}

function isValley(na){ //谷判定
    if((na.dmin>=0)||(na.dmax<=0))return false;
    let part="down";
    for(let i=0 ; i<na.dif.length ; i++){
        if(na.dif[i]<0 && part=="up"){
            return false;
        }else if(na.dif[i]>0 && part=="down"){
            part="up"
        }
    }
    return true;
}

function isGravelRoad(na){
    let part="unknown";
    for(let i=0 ; i<na.dif.length ; i++){
        if(na.dif[i]==0){
            
        }else if(part=="up"){
            if(na.dif[i]<0){
                return false
            }else{
                part="down"
            };
        }else if(part=="down"){
            if(na.dif[i]>0){
                return false
            }else{
                part="up";
            };
        }else{
            if(na.dif[i]>0){
                part="down"
            }else{
                part="up"
            }
        }
    }
    return true;
}

function isSquareWave(na , cycle){ //方形波判定(下端上端は周期ごとにずれてもOK)

    let fc=na.s;
    if(na.cap[0].c < cycle){
        const r=cycle-na.cap[0].c
        for(let i=0 ; i<r ; i++){
            fc=na.cap[0].n+fc
        }
    }
    if(na.cap[na.cap.length-1].c < cycle){
        const r=cycle-na.cap[na.cap.length-1].c
        for(let i=0 ; i<r ; i++){
            fc=fc+na.cap[na.cap.length-1].n
        }
    }

    let part="unknown";
    let dif=0;
    for(let i=2 ; i<=fc.length ; i++){
        dif=fc.substring(i-1,i)-fc.substring(i-2,i-1);
        if(dif!=0){//数が変わったなら
            if(i%cycle==1){
                if(part=="unknown"){
                    if(dif>0){part="down"}else{part="up"}
                }else if(part=="up"){
                    if(dif<0){return false}else{part="down"};
                }else if(part=="down"){
                    if(dif>0){return false}else{part="up"};
                }
            }else{
                return false;
            }
        }else{
            if(i%cycle==1)return false;
        }
    }
    return true;
}

function isIland(na){
    for(let i=1 ; i<=na.d ; i++){
        if(na.lef(i)>0){
            if(na.lef(i-1)+na.lef(i+1)==0)return true;
        }
    }
    return false
}


function isFarIland(na){
    for(let i=1 ; i<=na.d ; i++){
        if(na.lef(i)>0){
            if(na.lef(i-2)+na.lef(i-1)+na.lef(i+1)+na.lef(i+2)==0)return true;
        }
    }
    return false
}

function isSeparate(na,array){
    let separateSwitch=0;
    for(let i=2 ; i<=na.d ; i++){
            if(array.includes(Number(na.lef(i)))+array.includes(Number(na.lef(i-1)))==1)separateSwitch++;
        }
    if(separateSwitch==1){return true;}else{return false;}
}

function isHop(na , step){
    let s=0;
    for(let i=1 ; i<=na.d ; i++){
        s=1;
        for(let j=1 ; j<=step ;j++){
            if(!((na.lef(i)==na.lef(i+2*j))&&(na.lef(i)!=na.lef(i+2*j-1))))s=0;
        }
        if(s==1)return true;
    }
    return false;
}

function isLonely(na){
    let n=0;
    for(let i=0 ; i<=9 ; i++){
        if(na.ap[i]==1)n++;
    }
    return (n==1);
}

function isPacked(na){
    for(let i=1 ; i<=na.d-3 ; i++){
        if(
            na.lef(i)!=na.lef(i+1)&&
            na.lef(i)!=na.lef(i+2)&&
            na.lef(i)!=na.lef(i+3)&&
            na.lef(i+1)!=na.lef(i+2)&&
            na.lef(i+1)!=na.lef(i+3)&&
            na.lef(i+2)!=na.lef(i+3)
        )return true;
    }
    return false;
}

function log(base,x){
    return Math.log(x)/Math.log(base);
}

function isPowerofn(na,base){
    let power=1;
    while(1){
        if(power>=na.n){
            if(power==na.n){return true;}else{return false;}
        }
        power*=base;
    }
};

function isnthRoot(na , root){
    let n=0;
    let power;
    while(1){
        power=(n**root);
        if(na.n==power)return true;
        if(power>=100000000)return false;
        n++;
    }
}

function isStep(na,num1,num2,term){
    let progress=0;
    let letter=1;
    for(let i=1 ; i<=na.d ; i++){
        if(progress==0){
            if(na.lef(i)==String(num1).substring(letter-1,letter)){
                letter++;
                if(letter>String(num1).length){
                    progress=1;
                    letter=1;
                }
            }else{
                letter=1;
            }
        }else{
            if(na.lef(i)==String(num2).substring(letter-1,letter)){
                letter++;
                if(letter>String(num2).length)return true;
            }else{
                letter=1;
                if(term=="betweenOnly0"){
                    if(na.lef(i)!=0)return false;
                }
            }
        }
    }
    return false;
}

function isBasin(na){
    const border=Math.min(Number(na.lef(1)),Number(na.lef(na.d)));
    for(let i=2 ; i<=na.d-1 ; i++){
        if(Number(na.lef(i))>=border)return false;
    }
    return true;
}

function isPlateau(na){
    const border=Math.max(Number(na.lef(1)),Number(na.lef(na.d)));
    for(let i=2 ; i<=na.d-1 ; i++){
        if(Number(na.lef(i))<=border)return false;
    }
    return true;
}

function isSignificantfigures(na,n){
    if(na.lef(n)!=0 && na.s.length>=n){
        for(let i=n+1 ; i<=na.d ; i++){
            if(na.lef(i)!=0)return false;
        }
        return true;
    }
    return false;
}

function isPair(na,a,b,c){ //a...何連続する?　b...連続の組がいくつあればいい?　c...連続じゃなきゃだめ？
    let n=0; //記録
    for(let i=0 ; i<na.cap.length ; i++){
        if(c){//連続じゃないとだめなら

            if(n==0){//0連続なら、最初が指定連続以上でもOK
                n=Math.floor(na.cap[i].c/a);
                if(n>=b)return true;
            }else{
                n+=Math.floor(na.cap[i].c/a);
                if(n>=b)return true;
                if(na.cap[i].c%a>0)n=0;
            }

        }else{//連続じゃなくても良いなら

            if(na.cap[i].c>=a){
                n+=Math.floor(na.cap[i].c/a);
                if(n>=b)return true;
            }

        }
    }
    return false;
}


function isMaverick(na,pattern){ //patternの意味　1...異端は1桁だけ　2...異端は2桁、どっちも同じ数字　3...異端は2桁、どっちも違う数字　4...異端なんていないんだ！
    
    let Mavericks=[];
    for(let n=0 ; n<=9; n++){//異端じゃない者...n(0~9すべて試す。)
        Mavericks=[];//異端を初期化
        for(let i=1 ; i<=na.d ; i++){//i...調べる桁
            if(na.lef(i)!=n)Mavericks.push(na.lef(i));//異端なら、配列に入れる。
        }
        if(pattern==1){
            if(Mavericks.length==1)return true;
        }else if(pattern==2){
            if((Mavericks.length==2)&&(Mavericks[0]==Mavericks[1]))return true;
        }else if(pattern==3){
            if((Mavericks.length==2)&&(Mavericks[0]!=Mavericks[1]))return true;
        }else if(pattern==4){
            if(Mavericks.length==0)return true;
        }
    }
    return false;
}

function isRhyme(na,a,b,c){ //a...何桁の部分文字列？　b...いくつあればいい？　c...連続じゃなきゃだめ？
    for(let i=1 ; i<=na.d-a+1 ; i++){
        let part=na.s.substring(i-1,i-1+a);
        let n=0;
        for(let j=1 ; j<=na.d-a+1 ; j++){
            if(na.s.substring(j-1,j-1+a)==part){
                n++;
                j+=a-1;
            }
        }
        if(n>=b){
            if(c){//連続じゃないとだめなら
                let consecutive=0;
                for(let j=1 ; j<=na.d-a+1 ; j+=a){
                    if(na.s.substring(j-1,j-1+a)==part){
                        consecutive++;
                        if(consecutive>=b)return true;
                    }else{
                        consecutive=0;
                    }
                }
            }else{
                return true;
            }
        }
    }
    return false;
}

function isScramble(na,a){ //a...何桁の部分文字列？

    for(let i=1 ; i<=na.d-a+1 ; i++){
        let part=na.s.substring(i-1,i-1+a);
        let sortedPart=part.split("").sort();
        const dif=sortedPart[1]-sortedPart[0];
        let passed =true;
        for(let j=1 ; j<sortedPart.length ; j++){
            if(sortedPart[j]-sortedPart[j-1]!=dif)passed=false;
        }
        if(passed)return true;
    }
    return false;
}

function isSequence(na,a){ //a...何桁の部分文字列？
    
    for(let i=1 ; i<=na.d-a+1 ; i++){
        let part=na.s.substring(i-1,i-1+a);
        let sortedPart=part.split("");
        const dif=sortedPart[1]-sortedPart[0];
        let passed =true;
        for(let j=1 ; j<sortedPart.length ; j++){
            if(sortedPart[j]-sortedPart[j-1]!=dif)passed=false;
        }
        if(passed)return true;
    }
    return false;
}

function isDivergenceOrConvergence(na,mode,allowSignChange){ //mode...Divergence(発散) or Convergence(収束)　allowSignChange...符号逆転を許すかどうか

    for(let i=0 ; i<na.dif.length-1 ; i++){
        let dif1=na.dif[i];
        let dif2=na.dif[i+1];
        if(!allowSignChange && (dif1*dif2<0))return false; //allowSignChangeがfalseなら、符号逆転は許さない。
        if(mode=="Divergence" && Math.abs(dif1)>Math.abs(dif2))return false; //発散なら、差分の絶対値が増え続ける必要がある。
        if(mode=="Convergence" && Math.abs(dif1)<Math.abs(dif2))return false; //収束なら、差分の絶対値が減り続ける必要がある。
    }
    return true;
}

function isAlternating(na,array1,array2){
    let part="unknown";
    for(let i=1 ; i<=na.d ; i++){
        if(array1.includes(na.lefn(i))&&array2.includes(na.lefn(i))){//両方に含まれる数字があったら
            if(part=="p1")part="p2";
            else if(part=="p2")part="p1";
        }else if(array1.includes(na.lefn(i))){//array1に含まれる数字なら{
            if(part=="p2")return false;
            part="p2";
        }else if(array2.includes(na.lefn(i))){//array2に含まれる数字なら{
            if(part=="p1")return false;
            part="p1";
        }else{//どちらにも含まれない数字があったら
            return false;
        }
    }
    return true;
}

function isLineSymmetry(na){
    let n=0;
    let m=0;
    for(let i=1 ; i<=na.d ; i++){
        n=na.lef(i);//n...i桁目の数字
        m=na.lef(na.d+1-i);//m...i桁目の数字の対称位置の数字
    }
    return true;
}

function isLineSymmetry(na){
    let n=0;
    let m=0;
    for(let i=1 ; i<=na.d ; i++){
        n=na.lef(i);//n...i桁目の数字
        m=na.lef(na.d+1-i);//m...i桁目の数字の対称位置の数字
        if(n==3||n==4||n==6||n==7||n==9){return false;}//3,4,6,7,9は線対称にならない
        else if(n==2){if(m!=5)return false;}//2は5と線対称
        else if(n==5){if(m!=2)return false;}//5は2と線対称
        else if(n!=m){return false;}//他は自分自身と線対称
    }
    return true;
}

function isPointSymmetry(na){
    let n=0;
    let m=0;
    for(let i=1 ; i<=na.d ; i++){
        n=na.lef(i);//n...i桁目の数字
        m=na.lef(na.d+1-i);//m...i桁目の数字の対称位置の数字
        if(n==3||n==4||n==7){return false;}//3,4,7は点対称にならない
        else if(n==6){if(m!=9)return false;}//6は9と点対称
        else if(n==9){if(m!=6)return false;}//9は6と点対称
        else if(n!=m){return false;}//他は自分自身と点対称
    }
    return true;
}

function isEasyToFactor(na){
    if(na.n==0)return false;
    let n=na.n;
    while(n>1){
        if(n%2==0)n/=2;
        else if(n%3==0)n/=3;
        else if(n%5==0)n/=5;
        else if(n%7==0)n/=7;
        else return false;
    }
    return true;
}


function isGroup(na){
    for(let i=1 ; i<=na.d-5 ; i++){
        let ap=[0,0,0,0,0,0,0,0,0,0];
        for(let j=0 ; j<6 ; j++){
            ap[na.lef(i+j)]++;
        }
        if(ap.filter(item => item>0).every(item => item==2))return true;//全桁の数字の出現回数が2であるかどうか
    }
    return false;
}