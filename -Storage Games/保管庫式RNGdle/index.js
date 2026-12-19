const allNumbers=100000001;
let csvFileHandle = null; //退避用csvファイルに書き込む用
const number = document.getElementById("RNG_number");
const numberDisplay = document.getElementById("RNG_numberDisplay");
const numberDisplayBack = document.getElementById("RNG_numberDisplayBack");
const rollButton = document.getElementById("RNG_rollButton");
const EPDisplay = document.getElementById("RNG_EP");
const rollRarityResult = document.getElementById("RNG_rollRarityResult");
const badges = document.getElementById("RNG_badgeList");
const theNumberOfEarnedBadges=document.getElementById("RNG_theNumberOfEarnedBadges");
const animationSetting = document.getElementById("RNG_animationSetting");
let LatestRatedNumber = 0;
let LatestRatedNumberRarity = "none";
let consoleAvoid = 0;
let previousInput = 0;
numberRarityPanelAdjust("","none");
modifyNumberOfEarnedBadges();

//効果音設定
const audio_rollStart = new Audio('./SE/rollStart.wav');
const audio_rollFinish = new Audio('./SE/rollFinish.mp3');

const totalEPBorder=[ //各ランクに到達するために必要なEPライン(役じゃない方)(なお、後に計算で上書きする。)
    {Border:0 ,Rarity:"trash"},
    {Border:3600 ,Rarity:"terrible"},
    {Border:4800 ,Rarity:"bad"},
    {Border:4000 ,Rarity:"common"},
    {Border:6000 ,Rarity:"nice"},
    {Border:7500 ,Rarity:"good"},
    {Border:85000 ,Rarity:"uncommon"},
    {Border:11000 ,Rarity:"rare"},
    {Border:15000 ,Rarity:"great"},
    {Border:30000 ,Rarity:"excellent"},
    {Border:80000 ,Rarity:"epic"},
    {Border:300000 ,Rarity:"anomaly"},
    {Border:5000000 ,Rarity:"legendary"},
    {Border:100000000 ,Rarity:"mythic"},
] 

const badgeDatas=[ //役番号(ID), 役名前 ,　説明 (獲得EPは仮、あとで上書き)
    {Id:1   ,Name:"偶数" ,Description:"数字が偶数である。"},
    {Id:2   ,Name:"奇数" ,Description:"数字が奇数である。"},
    {Id:3   ,Name:"素数" ,Description:"数字が素数である。"},
    {Id:4   ,Name:"回文" ,Description:"逆から読んでも同じ数字である。"},

    {Id:5   ,Name:"2連" ,Description:"2桁連続で同じ数が続く。"},
    {Id:6   ,Name:"3連" ,Description:"3桁連続で同じ数が続く。"},
    {Id:7   ,Name:"4連" ,Description:"4桁連続で同じ数が続く。"},
    {Id:8   ,Name:"5連" ,Description:"5桁連続で同じ数が続く。"},
    {Id:9   ,Name:"6連" ,Description:"6桁連続で同じ数が続く。"},
    {Id:10  ,Name:"7連" ,Description:"7桁連続で同じ数が続く。"},
    {Id:11  ,Name:"8連" ,Description:"8桁連続で同じ数が続く。"},

    {Id:12  ,Name:"不均衡" ,Description:"全ての桁が違う数字である。"},
    {Id:13  ,Name:"全員仲良し" ,Description:"全ての桁の数字が少なくとももう一度出現している。"},
    {Id:14  ,Name:"0に還り着く" ,Description:"数字が0で終わる。"},
    {Id:15  ,Name:"センチュリー" ,Description:"数字が00で終わる。"},

    {Id:16  ,Name:"9桁" ,Description:"数字がちょうど9桁である。"},
    {Id:17  ,Name:"8桁" ,Description:"数字がちょうど8桁である。"},
    {Id:18  ,Name:"7桁" ,Description:"数字がちょうど7桁である。"},
    {Id:19  ,Name:"6桁" ,Description:"数字がちょうど6桁である。"},
    {Id:20  ,Name:"5桁" ,Description:"数字がちょうど5桁である。"},
    {Id:21  ,Name:"4桁" ,Description:"数字がちょうど4桁である。"},
    {Id:22  ,Name:"3桁" ,Description:"数字がちょうど3桁である。"},
    {Id:23  ,Name:"2桁" ,Description:"数字がちょうど2桁である。"},
    {Id:24  ,Name:"1桁" ,Description:"数字がちょうど1桁である。"},

    {Id:25  ,Name:"ナイン" ,Description:"数字に9を2つ以上含む。"},
    {Id:26  ,Name:"エイト" ,Description:"数字に8を2つ以上含む。"},
    {Id:27  ,Name:"セブン" ,Description:"数字に7を2つ以上含む。"},
    {Id:28  ,Name:"シックス" ,Description:"数字に6を2つ以上含む。"},
    {Id:29  ,Name:"ファイブ" ,Description:"数字に5を2つ以上含む。"},
    {Id:30  ,Name:"フォー" ,Description:"数字に4を2つ以上含む。"},
    {Id:31  ,Name:"スリー" ,Description:"数字に3を2つ以上含む。"},
    {Id:32  ,Name:"ツー" ,Description:"数字に2を2つ以上含む。"},
    {Id:33  ,Name:"ワン" ,Description:"数字に1を2つ以上含む。"},
    {Id:34  ,Name:"ゼロ" ,Description:"数字に0を2つ以上含む。"},

    {Id:35  ,Name:"フッ素" ,Description:"数字に9を1つだけ含む。"},
    {Id:36  ,Name:"酸素"   ,Description:"数字に8を1つだけ含む。"},
    {Id:37  ,Name:"窒素"   ,Description:"数字に7を1つだけ含む。"},
    {Id:38  ,Name:"炭素"   ,Description:"数字に6を1つだけ含む。"},
    {Id:39  ,Name:"ホウ素" ,Description:"数字に5を1つだけ含む。"},
    {Id:40  ,Name:"ベリリウム"  ,Description:"数字に4を1つだけ含む。"},
    {Id:41  ,Name:"リチウム"   ,Description:"数字に3を1つだけ含む。"},
    {Id:42  ,Name:"ヘリウム"   ,Description:"数字に2を1つだけ含む。"},
    {Id:43  ,Name:"水素"       ,Description:"数字に1を1つだけ含む。"},
    {Id:44  ,Name:"おばけ"     ,Description:"数字に0を1つだけ含む。"},

    {Id:45  ,Name:"大きな数"   ,Description:"数字が90,000,000以上である。"},
    {Id:46  ,Name:"巨大数"     ,Description:"数字が99,000,000以上である。"},
    {Id:47  ,Name:"小さな数"   ,Description:"数字が10,000,000以下である。"},
    {Id:48  ,Name:"微小数"     ,Description:"数字が1,000,000以下である。"},
    {Id:49  ,Name:"おおよそ中央",Description:"数字が40,000,000以上60,000,000以下である。"},
    {Id:50  ,Name:"平方数"     ,Description:"数字の平方根が整数である。"},
    {Id:51  ,Name:"平方数の中の平方数"     ,Description:"数字の平方根が整数であり、その平方根もまた整数である。"},
    {Id:52  ,Name:"ヴォイド"     ,Description:"数字に0が1つもない。"},
    {Id:53  ,Name:"正弦波"       ,Description:"数字が「dを1~360(度)の任意整数としたときの、sin(d)×100000000を四捨五入した値」のどれか1つと一致する。"},
    {Id:54  ,Name:"フラッシュ"   ,Description:"数字の全桁が奇数あるいは偶数である。"},
    {Id:55  ,Name:"偏り"        ,Description:"数字が5以上の数のみ、あるいは4以下の数のみで構成されている。"},
    {Id:56  ,Name:"過大偏"       ,Description:"数字が6以上の数のみで構成されている。"},
    {Id:57  ,Name:"過小偏"       ,Description:"数字が3以下の数のみで構成されている。"},
    {Id:58  ,Name:"標準的な重さ" ,Description:"桁の合計が30~42である。"},
    {Id:59  ,Name:"羽" 　　　　　,Description:"桁の合計が24以下である。"},
    {Id:60  ,Name:"要石" 　　　　,Description:"桁の合計が48以上である。"},
    {Id:61  ,Name:"ブラックジャック",Description:"桁の合計がぴったり21である。"},
    {Id:62  ,Name:"空気" 　　　　,Description:"桁の合計が8以下である。"},
    {Id:63  ,Name:"ブラックホール",Description:"桁の合計が64以上である。"},
    {Id:64  ,Name:"オリジン・ワン",Description:"一番左の桁が1である。"},
    {Id:65  ,Name:"賑やか"       ,Description:"5種類以上の数が揃っている。"},
    {Id:66  ,Name:"銀の盾"       ,Description:"数字が10万以上である。"},
    {Id:67  ,Name:"金の盾"       ,Description:"数字が100万以上である。"},
    {Id:68  ,Name:"ダイヤモンドの盾",Description:"数字が1000万以上である。"},
    {Id:69  ,Name:"不連続"       ,Description:"連続している数がどこにもない。"},
    {Id:70  ,Name:"打ち上げ"      ,Description:"一番左の桁が一番右の桁より大きい。"},
    {Id:71  ,Name:"なだらかな変化" ,Description:"全ての桁において、隣の桁との差が1以下である。"},
    {Id:72  ,Name:"激しい変化"    ,Description:"全ての桁において、隣の桁との差が2以上である。"},
    {Id:73  ,Name:"広義単調増加"  ,Description:"左から右に向かって、桁の数字が変わらないか、上がり続ける。"},
    {Id:74  ,Name:"広義単調減少"  ,Description:"左から右に向かって、桁の数字が変わらないか、下がり続ける。"},
    {Id:75  ,Name:"狭義単調増加"  ,Description:"左から右に向かって、桁の数字が上がり続ける。"},
    {Id:76  ,Name:"狭義単調減少"  ,Description:"左から右に向かって、桁の数字が下がり続ける。"},
    {Id:77  ,Name:"ギャップ・ワン",Description:"両端の桁の差が1である。"},
    {Id:78  ,Name:"山"           ,Description:"左から右に向かって、数字が上がり続けた後、下がり続ける。"},
    {Id:79  ,Name:"メサ"         ,Description:"左から右に向かって、数字が上がり続けた後、下がり続ける。変化なしも可。"},
    {Id:80  ,Name:"渓谷"         ,Description:"左から右に向かって、数字が下がり続けた後、上がり続ける。"},
    {Id:81  ,Name:"谷"           ,Description:"左から右に向かって、数字が下がり続けた後、上がり続ける。変化なしも可。"},
    {Id:82  ,Name:"双対"         ,Description:"数字がちょうど2種類の数で構成されている。"},
    {Id:83  ,Name:"生きる意味"    ,Description:"数字に「42」が含まれている"},
    {Id:84  ,Name:"悪魔"         ,Description:"数字に「666」が含まれている"},
    {Id:85  ,Name:"臭い"         ,Description:"数字に「931」が含まれている"},
    {Id:86  ,Name:"イレヴンス"    ,Description:"数字が11で割り切れる。"},
    {Id:87  ,Name:"3割フィーバー" ,Description:"全桁の数が3で割り切れる。"},
    {Id:88  ,Name:"両極端"        ,Description:"数字に0と9の両方が含まれている。"},
    {Id:89  ,Name:"砂利道"       ,Description:"左から右、あるいはその逆順において、桁の数が増減を交互に繰り返している。変化なしも可。"},
    {Id:90  ,Name:"でこぼこ"     ,Description:"左から右、あるいはその逆順において、桁の数が増減を交互に繰り返している。"},
    {Id:91  ,Name:"ジグザグ"     ,Description:"左から右、あるいはその逆順において、桁の数が増減を交互に繰り返し、さらに2種類の数で数字が構成されている。"},
    {Id:92  ,Name:"周期2方形波"     ,Description:"左から右、あるいはその逆順において、2桁ごとに数が増減を交互に繰り返している。"},
    {Id:93  ,Name:"周期3方形波"     ,Description:"左から右、あるいはその逆順において、3桁ごとに数が増減を交互に繰り返している。"},
    {Id:94  ,Name:"周期4方形波"     ,Description:"左から右、あるいはその逆順において、4桁ごとに数が増減を交互に繰り返している。"},
    {Id:95  ,Name:"キャンバス"    ,Description:"全ての桁の数が「1桁目の数~最後の桁の数」の範囲内に収まっている。"},
    {Id:96  ,Name:"ダース"       ,Description:"数字が12で割り切れる。"},
    {Id:97  ,Name:"67ミーム"     ,Description:"数字に「67」が含まれている。"},
    {Id:98  ,Name:"ニーゴ"       ,Description:"数字に「25」が含まれている。"},
    {Id:99  ,Name:"ミク"         ,Description:"数字に「39」が含まれている。"},
    {Id:100 ,Name:"セミ・クリーン",Description:"数字の一の位が5である。"},
    {Id:101 ,Name:"革命"         ,Description:"数字の中に同じ数が4つ以上現れる。"},
    {Id:102 ,Name:"島"           ,Description:"いずれかの0以外の桁において、両隣の桁が全て0になっている。"},
    {Id:103 ,Name:"離島"         ,Description:"いずれかの0以外の桁において、左右1,2桁が全て0になっている。"},
    {Id:104 ,Name:"区画分け"      ,Description:"いずれか1つの桁を境に、一方は0~4のみ、もう一方は5~9のみで数字が構成されている。"},
    {Id:105 ,Name:"平地"         ,Description:"出現した数字において、桁の最小値と最大値が2以下しか離れていない。"},
    {Id:106 ,Name:"ラッキーセブン(割)",Description:"数字が7で割り切れる。"},
    {Id:107 ,Name:"ラッキーセブン",Description:"数字に「777」が含まれている。"},
    {Id:108 ,Name:"けんけんぱ",    Description:"いずれかの桁において、1つ右の桁が別の数でかつ、2つ右の桁が同じ数となっている。"},
    {Id:109 ,Name:"けんけんぱII",  Description:"いずれかの桁において、1、3つ右の桁が別の数でかつ、2、4つ右の桁が同じ数となっている。"},
    {Id:110 ,Name:"けんけんぱIII", Description:"いずれかの桁において、1、3、5つ右の桁が別の数でかつ、2、4、6つ右の桁が同じ数となっている。"},

    {Id:111  ,Name:"コンテインス・1" ,Description:"数字に1を含む。"},
    {Id:112  ,Name:"コンテインス・2" ,Description:"数字に2を含む。"},
    {Id:113  ,Name:"コンテインス・3" ,Description:"数字に3を含む。"},
    {Id:114  ,Name:"コンテインス・4" ,Description:"数字に4を含む。"},
    {Id:115  ,Name:"コンテインス・5" ,Description:"数字に5を含む。"},
    {Id:116  ,Name:"コンテインス・6" ,Description:"数字に6を含む。"},
    {Id:117  ,Name:"コンテインス・7" ,Description:"数字に7を含む。"},
    {Id:118  ,Name:"コンテインス・8" ,Description:"数字に8を含む。"},
    {Id:119  ,Name:"コンテインス・9" ,Description:"数字に9を含む。"},
    {Id:120  ,Name:"コンテインス・0" ,Description:"数字に0を含む。"},

    {Id:121 ,Name:"バイナリ"     , Description:"数字が0と1のみで構成されている。"},//
    {Id:122 ,Name:"孤立"         , Description:"数字内に1つしか含まれてない数が1種類だけ存在する。"},//
    {Id:123 ,Name:"エネルギー保存則", Description:"両端の桁が同じ数字になっている。"},//
    {Id:124 ,Name:"悩み"         , Description:"数字に「108」が含まれている。"},//
    {Id:125 ,Name:"阪神の幻影"    , Description:"左から右に向かって、数字に「33」が出現したあと、「4」が出現する。"},//
    {Id:126 ,Name:"阪神っぽいな"  , Description:"左から右に向かって、数字に「33」が出現したあと、「4」が出現する。さらに「33」と「4」の間の桁が全て0である。"},//
    {Id:127 ,Name:"征け"         , Description:"左から右に向かって、数字に「29」が出現したあと、「825」が出現する。"},//
    {Id:128 ,Name:"怪獣になりたい", Description:"数字に「500」、「700」、「1200」、「1600」、「1900」、「2800」のいずれかが含まれている。"},//
    {Id:129 ,Name:"怪獣になりたい(Lv)", Description:"数字に「10」、「16」、「25」、「32」、「35」、「38」のいずれかが含まれている。"},//
    {Id:130 ,Name:"APPEND37"     , Description:"数字に「2500」、「2555」、「2586」、「1644」、「2050」、「2117」、「2173」、「2334」、「2357」のいずれかが含まれている。"},//
    {Id:131 ,Name:"APPEND38"     , Description:"数字に「2800」、「2333」のいずれかが含まれている。"},//
    {Id:132 ,Name:"三千世界"      , Description:"数字に「3000」が含まれている。"},//
    {Id:133 ,Name:"135番目のステージ", Description:"数字の左端が「135」となっている。"},//
    {Id:134 ,Name:"3000体の桑田"   , Description:"数字の左端が「3000」となっている。"},//
    {Id:135 ,Name:"肉"            , Description:"数字に「29」が含まれている。"},//
    {Id:136 ,Name:"野菜"          , Description:"数字に「831」が含まれている。"},//
    {Id:137 ,Name:"円周率スライス" , Description:"数字に「314」が含まれている。"},//
    {Id:138 ,Name:"ネイピア数スライス", Description:"数字に「272」が含まれている。"},//
    {Id:139 ,Name:"PEAK"          , Description:"最も数が大きい桁が数字の中にたった一つだけ存在する。"},//
    {Id:140 ,Name:"TROUGH"        , Description:"最も数が小さい桁が数字の中にたった一つだけ存在する。"},//
    {Id:141 ,Name:"詰め合わせ"     , Description:"全て異なる数どうしで構成された4連続の桁が存在する。"},//
    {Id:142 ,Name:"丸く収まってる"  , Description:"数字に0と9両方が1つも含まれていない。"},//

    
    {Id:143  ,Name:"2^n" ,Description:"数字が「nを任意整数としたときの、2^n」のどれか1つと一致する。"},//
    {Id:144  ,Name:"3^n" ,Description:"数字が「nを任意整数としたときの、3^n」のどれか1つと一致する。"},//
    {Id:145  ,Name:"4^n" ,Description:"数字が「nを任意整数としたときの、4^n」のどれか1つと一致する。"},//
    {Id:146  ,Name:"5^n" ,Description:"数字が「nを任意整数としたときの、5^n」のどれか1つと一致する。"},//
    {Id:147  ,Name:"6^n" ,Description:"数字が「nを任意整数としたときの、6^n」のどれか1つと一致する。"},//
    {Id:148  ,Name:"7^n" ,Description:"数字が「nを任意整数としたときの、7^n」のどれか1つと一致する。"},//
    {Id:149  ,Name:"8^n" ,Description:"数字が「nを任意整数としたときの、8^n」のどれか1つと一致する。"},//
    {Id:150  ,Name:"9^n" ,Description:"数字が「nを任意整数としたときの、9^n」のどれか1つと一致する。"},//
    {Id:151  ,Name:"10^n" ,Description:"数字が「nを任意整数としたときの、10^n」のどれか1つと一致する。"},//
    {Id:152  ,Name:"11^n" ,Description:"数字が「nを任意整数としたときの、11^n」のどれか1つと一致する。"},//
    {Id:153  ,Name:"12^n" ,Description:"数字が「nを任意整数としたときの、12^n」のどれか1つと一致する。"},//
    {Id:154  ,Name:"13^n" ,Description:"数字が「nを任意整数としたときの、13^n」のどれか1つと一致する。"},//
    {Id:155  ,Name:"14^n" ,Description:"数字が「nを任意整数としたときの、14^n」のどれか1つと一致する。"},//
    {Id:156  ,Name:"15^n" ,Description:"数字が「nを任意整数としたときの、15^n」のどれか1つと一致する。"},//

    {Id:157  ,Name:"立方数" ,Description:"数字の立方根が整数である。"},//
    {Id:158  ,Name:"n^4" ,Description:"数字が「nを任意整数としたときの、n^4」のどれか1つと一致する。"},//
    {Id:159  ,Name:"n^5" ,Description:"数字が「nを任意整数としたときの、n^5」のどれか1つと一致する。"},//
    {Id:160  ,Name:"n^6" ,Description:"数字が「nを任意整数としたときの、n^6」のどれか1つと一致する。"},//
    {Id:161  ,Name:"n^7" ,Description:"数字が「nを任意整数としたときの、n^7」のどれか1つと一致する。"},//
    {Id:162  ,Name:"n^8" ,Description:"数字が「nを任意整数としたときの、n^8」のどれか1つと一致する。"},//
    {Id:163  ,Name:"n^9" ,Description:"数字が「nを任意整数としたときの、n^9」のどれか1つと一致する。"},//
    {Id:164  ,Name:"n^10" ,Description:"数字が「nを任意整数としたときの、n^10」のどれか1つと一致する。"},//

    {Id:165 ,Name:"パルス(上)"     , Description:"数字の中に1つだけ6以上の数が存在し、それ以外の桁は全て4以下である。"},//
    {Id:166 ,Name:"パルス(下)"     , Description:"数字の中に1つだけ4以下の数が存在し、それ以外の桁は全て6以上である。"},//
    {Id:167 ,Name:"盆地"           , Description:"両端以外の全ての桁が両端の桁より小さい。"},//
    {Id:168 ,Name:"高地"           , Description:"両端以外の全ての桁が両端の桁より大きい。"},//
    {Id:169 ,Name:"カルテット"      , Description:"数字がちょうど4種類の数で構成されている。"},//
    {Id:170 ,Name:"トリニティ"      , Description:"数字がちょうど3種類の数で構成されている。"},//
    {Id:171 ,Name:"カルテット・センチュリー", Description:"数字が25で終わる。"},//
    {Id:172 ,Name:"ハーフ・センチュリー",Description:"数字が50で終わる。"},//
    {Id:173 ,Name:"掛け算で表すには難しい", Description:"数字を素因数分解したとき、50以上の素数が現れる。"},//
    {Id:174 ,Name:"階乗"           , Description:"数字が任意の整数の階乗と一致する。"},//
    {Id:175 ,Name:"2連2組"         , Description:"2桁連続で同じ数が続くパターンが、2回現れる。"},//
    {Id:176 ,Name:"2連3組"         , Description:"2桁連続で同じ数が続くパターンが、3回現れる。"},//
    {Id:177 ,Name:"2連4組"         , Description:"2桁連続で同じ数が続くパターンが、4回現れる。"},//
    {Id:178 ,Name:"2連2連続"       , Description:"2桁連続で同じ数が続くパターンが、2連続で現れる。"},//
    {Id:179 ,Name:"2連3連続"       , Description:"2桁連続で同じ数が続くパターンが、3連続で現れる。"},//
    {Id:180 ,Name:"3連2組"         , Description:"3桁連続で同じ数が続くパターンが、2回現れる。"},//
    {Id:181 ,Name:"3連2連続"       , Description:"3桁連続で同じ数が続くパターンが、2連続で現れる。"},//
    {Id:182 ,Name:"4連2組"         , Description:"4桁連続で同じ数が続くパターンが、2回現れる。"},//
    {Id:183 ,Name:"銀河鉄道の夜"    , Description:"数字に「999」が含まれている。"},//
    {Id:184 ,Name:"スリーナイン"    , Description:"数字が「999」で終わる。"},//
    {Id:185 ,Name:"クアッド・ナイン", Description:"数字が「9999」で終わる。"},//
    {Id:186 ,Name:"クイント・ナイン", Description:"数字が「99999」で終わる。"},//
    {Id:187 ,Name:"セクト・ナイン"  , Description:"数字が「999999」で終わる。"},//
    {Id:188 ,Name:"セプト・ナイン"  , Description:"数字が「9999999」で終わる。"},//
    {Id:189 ,Name:"有効数字1桁"     ,Description:"左から1番目以外の桁が全て0である。"},//
    {Id:190 ,Name:"有効数字2桁"     ,Description:"左から2番目の桁が0以外で、それより右の桁は全て0である。"},//
    {Id:191 ,Name:"有効数字3桁"     ,Description:"左から3番目の桁が0以外で、それより右の桁は全て0である。"},//
    {Id:192 ,Name:"有効数字4桁"     ,Description:"左から4番目の桁が0以外で、それより右の桁は全て0である。"},//
    {Id:193 ,Name:"有効数字5桁"     ,Description:"左から5番目の桁が0以外で、それより右の桁は全て0である。"},//
    {Id:194 ,Name:"有効数字6桁"     ,Description:"左から6番目の桁が0以外で、それより右の桁は全て0である。"},//
    {Id:195 ,Name:"異端児"          ,Description:"数字内に1つしか含まれてない数が1種類だけ存在し、それ以外の桁は全て同じ数である。"},//
    {Id:196 ,Name:"異端双子"        ,Description:"数字内に2つしか含まれてない数が1種類だけ存在し、それ以外の桁は全て同じ数である。"},//
    {Id:197 ,Name:"異端児II"        ,Description:"数字内に1つしか含まれてない数が2種類だけ存在し、それ以外の桁は全て同じ数である。"},//
    {Id:198 ,Name:"軽い相乗"        ,Description:"全桁を掛け合わせた数字が6561以下である。(3^8以下)　ただし0を除く。"},//
    {Id:199 ,Name:"標準的な相乗"     ,Description:"全桁を掛け合わせた数字が65536~1679616である。(4^8以上、6^8以下)"},//
    {Id:200 ,Name:"重い相乗"        ,Description:"全桁を掛け合わせた数字が5764801以上である。(7^8以上)"},//
    {Id:201 ,Name:"数分"            ,Description:"数字が60で割り切れる。"},
    {Id:202 ,Name:"数時間"          ,Description:"数字が3600で割り切れる。"},
    {Id:203 ,Name:"数日"            ,Description:"数字が86400で割り切れる。"},
    {Id:204 ,Name:"数週間"          ,Description:"数字が604800で割り切れる。"},
    {Id:205 ,Name:"連続マニア"      ,Description:"同じ数が連続してない桁が存在しない。"},
    {Id:206 ,Name:"急変"            ,Description:"隣の桁との差が9となる桁が存在する。"},
    {Id:207 ,Name:"隣人"            ,Description:"隣の桁との差が1となる桁が存在する。"},
    {Id:208 ,Name:"四対子"          ,Description:"2桁連続で同じ数が続くパターンが、4回現れる。ただし、同じ数が4連続してはいけない。"},//
    {Id:209 ,Name:"完全同調"        ,Description:"数字が全て同じ数で構成されている。"},//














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

    {Id:1011,Name:"大昔",Description:"数字がぴったり88207130である。 (BE9.1のURL)"},
    {Id:1012,Name:"レガシー",Description:"数字がぴったり89818430である。 (MKの3番目の共有作品のURL)"},
    {Id:1013,Name:"円周率",Description:"数字がぴったり314である。 (π=3.14159265359...)"},
    {Id:1014,Name:"ネイピア数",Description:"数字がぴったり272である。 (e=2.71828182846...)"},
    {Id:1015,Name:"まさに悪魔",Description:"数字がぴったり666である。"},
    {Id:1016,Name:"謎ミーム",Description:"数字がぴったり67である。"},
    {Id:1017,Name:"初音ミク",Description:"数字がぴったり39である。"},
    {Id:1018,Name:"25時、ナイトコードで。",Description:"数字がぴったり25である。"},
    {Id:1019,Name:"超惜しい",Description:"数字がぴったり99999999である。 (最大値より1だけ低い)"},
    {Id:1020,Name:"1億",Description:"数字がぴったり100000000である。 (最大値)"},

    {Id:1021,Name:"阪神",Description:"数字がぴったり334である。"},
    {Id:1022,Name:"死に面",Description:"数字がぴったり42である。 (「アトランチスの謎」の42面は、どうあがいても自由落下で死ぬことしかできずゲームオーバーが確定することから「死に面」とも呼ばれている。)"},
    {Id:1023,Name:"TOEICの最高点",Description:"数字がぴったり990である。"},
    {Id:1024,Name:"404 NOT FOUND",Description:"数字がぴったり404である。"},
    {Id:1025,Name:"ジャックポット",Description:"数字がぴったり777である。"},
    {Id:1026,Name:"64",Description:"数字がぴったり64である。"},
    {Id:1027,Name:"8bit",Description:"数字がぴったり255である。"},
    {Id:1028,Name:"保管庫誕生の時",Description:"数字がぴったり2026である。"},
    {Id:1029,Name:"たかだなかの",Description:"数字がぴったり1210である。"},
    {Id:1030,Name:"88☆彡",Description:"数字がぴったり88である。"},

    {Id:1031,Name:"ジャックポットサッドガール",Description:"数字がぴったり776である。"},
    {Id:1032,Name:"たかだなかのII",Description:"数字がぴったり20101210である。"},
    {Id:1033,Name:"煩悩",Description:"数字がぴったり108である。"},
    {Id:1034,Name:"七五三",Description:"数字がぴったり753である。"},
    {Id:1035,Name:"The End",Description:"数字がぴったり0である。"},
    {Id:1036,Name:"阪神II",Description:"数字がぴったり3304である。"},
    {Id:1037,Name:"銀河鉄道999",Description:"数字がぴったり999である。"},
    {Id:1038,Name:"FUKUOKA TRIP!!!",Description:"数字がぴったり57である。"},
    {Id:1039,Name:"いますぐ輪廻",Description:"数字がぴったり54である。"},
    {Id:1040,Name:"ふたばちゃんねる",Description:"数字がぴったり28である。"},

    {Id:1041,Name:"肉の日",Description:"数字がぴったり29である。"},//
    {Id:1042,Name:"プロセカ正式リリース日",Description:"数字がぴったり20200930である。(2020年9月30日)"},//
    {Id:1043,Name:"気体定数",Description:"数字がぴったり831である。"},//
    {Id:1044,Name:"110番",Description:"数字がぴったり110である。"},//
    {Id:1045,Name:"119番",Description:"数字がぴったり119である。"},//
    {Id:1046,Name:"黄金数",Description:"数字がぴったり162である。 (φ=1.61803398875...)"},//
    {Id:1047,Name:"円周率II",Description:"数字がぴったり31415927である。 (π=3.14159265359...)"},
    {Id:1048,Name:"ネイピア数II",Description:"数字がぴったり27182818である。 (e=2.71828182846...)"},
    {Id:1049,Name:"黄金数II",Description:"数字がぴったり16180340である。 (φ=1.61803398875...)"},//
    {Id:1050,Name:"MKのScratch登録日",Description:"数字がぴったり20151022である。(2015年10月22日)"},

    {Id:1051,Name:"夜露死苦！！",Description:"数字がぴったり4649である。"},
    {Id:1052,Name:"r-906",Description:"数字がぴったり906である。(「r-906」とはボカロPの名前である。)"},
    {Id:1053,Name:"タウ",Description:"数字がぴったり628である。 (τ=6.28318530718...)"},//
    {Id:1054,Name:"タウII",Description:"数字がぴったり62831853である。 (π=6.28318530718...)"},
    {Id:1055,Name:"DECO*27",Description:"数字がぴったり27である。 (「DECO*27」とはボカロPの名前である。)"},
];

initializeGame();

async function initializeGame(){
    await loadAppearanceCounts();
    badgeDatas.forEach(function(badge){ //役のレアリティと獲得EPを初期化
    badge.EP=Math.round((allNumbers/badge.apperance)*100);
    badge.rate = badge.apperance/allNumbers;
    badge.ratePercent = 10000/badge.EP;
    if(badge.ratePercent>=50){
        badge.Rarity="common"    
    }else if(badge.ratePercent>=30){
        badge.Rarity="nice"
    }else if(badge.ratePercent>=15){
        badge.Rarity="good"
    }else if(badge.ratePercent>=7){
        badge.Rarity="uncommon"
    }else if(badge.ratePercent>=3){
        badge.Rarity="rare"
    }else if(badge.ratePercent>=1){
        badge.Rarity="great"
    }else if(badge.ratePercent>=0.3){
        badge.Rarity="excellent"
    }else if(badge.ratePercent>=0.06){
        badge.Rarity="epic"
    }else if(badge.ratePercent>=0.01){
        badge.Rarity="anomaly"
    }else if(badge.ratePercent>=0.001){
        badge.Rarity="legendary"
    }else{
        badge.Rarity="mythic"
    }

    if(badge.apperance=="null"){
        badge.Rarity="none"; 
        badge.EP = 100;   
        badge.rate = 1;
        badge.ratePercent = 100;
    }
})
}

function numberRarityPanelAdjust(num,rarity){
    if(rarity){
        numberDisplay.classList=`RNG_`+rarity;
    }
    numberDisplayBack.classList="RNG_number-rarity"
    number.classList="RNG_number-rarityText"
    if(num){
        document.querySelector(".RNG_number-rarity").style.width = `${4.8+4.18*(String(num).length-1)}`+`rem`;
    }else{
        document.querySelector(".RNG_number-rarity").style.width = `20rem`;
    }
    previousInput = number.value;
}

function  modifyNumberOfEarnedBadges(earned){
    theNumberOfEarnedBadges.innerHTML=`
        <span class="size_D bold">成立した役<span>
    `
    if(earned){
        theNumberOfEarnedBadges.innerHTML+=`
            <span class="size_D bold"> (${earned})<span>
        `
    }
}

function insertPeriod(input){ //数字にコンマを挿入する関数
    let modified="";
    for(let i=1 ; i<=String(input).length ; i++){
        if(i%3==1 && i>1){
            modified=`,`+modified;
        }
        modified=String(input).substring(String(input).length-i,String(input).length-i+1)+modified;
    }
    return modified;
}

function inputCorrect(mode){
    const allowedTexts=["0","1","2","3","4","5","6","7","8","9"];//許される文字
        let correctedInput="";
        for(let i=1 ; i<=String(number.value).length ; i++){
            console.log(String(number.value).substring(i-1,i));
            if(allowedTexts.includes(String(number.value).substring(i-1,i))){
                correctedInput+=String(number.value).substring(i-1,i);    
            }
        }
    if(mode=="preparation"){
        number.value = correctedInput;
        if(String(number.value).length > 8)number.value=100000000;
    }else{
        number.value=Number(correctedInput);
        if(number.value > 100000000)number.value=100000000;
        if(number.value < 0)number.value=0;
    }
}








rollButton.addEventListener("click" , async function() {
    if (rollButton.disabled) return;

    rollButton.disabled = true;
    const result = Math.floor(Math.random() * 100000001);
    const resultText = String(result);

    if(animationSetting.value<3){
    let rollongDigits=[0,0,0,0,0,0,0,0,0];
    let rollingDelay=[15,20,25,30,35,40,45,50,60]; //ロール速さ(桁別に指定可能)
    if(animationSetting.value==1){
        rollingDelay=[45,50,60,75,95,120,150,200,250];
        audio_rollStart.currentTime = 0;
        audio_rollStart.play();
    }
    for(let fixedDigits = 1; fixedDigits <= 9; fixedDigits++) {
        for (let frame = 0; frame < 9; frame++) {
            for(let i=fixedDigits ; i<=9 ; i++){
                rollongDigits[i-1]=Math.floor(Math.random() * 10);
            }
            number.value=rollongDigits.join("");
            numberRarityPanelAdjust(number.value, "none");
            await new Promise(resolve => setTimeout(resolve, rollingDelay[fixedDigits-1]));
        }
        if(9-resultText.length>=fixedDigits){
            rollongDigits[fixedDigits-1]="";
        }else{
            rollongDigits[fixedDigits-1]=resultText.substring(fixedDigits-(9-resultText.length)-1,fixedDigits-(9-resultText.length));
        }
    }
    if(animationSetting.value==1){
        audio_rollStart.currentTime = 999;
        audio_rollFinish.currentTime = 0;
        audio_rollFinish.play();
    }
    }

    number.value = result;
    await numProceed(result);
    rollButton.disabled = false;
});

number.addEventListener("focus" , function() { //サイズをテキストボックスに
    numberRarityPanelAdjust(100000000);
});
number.addEventListener("input" , function() { //サイズをテキストボックスに
    numberRarityPanelAdjust(100000000);
    inputCorrect("preparation");
});

number.addEventListener("blur" , function() { //focusされなくなったら
    inputCorrect("preparation");
    if(number.value==LatestRatedNumber){
        numberRarityPanelAdjust(number.value , LatestRatedNumberRarity);
    }else{
        numberRarityPanelAdjust(number.value , "none");
    }
});

number.addEventListener("keydown" , async function(event) { //範囲に収まらない入力は無理やり調節
    if(event.key=="Enter"){
        number.blur();
        event.preventDefault();
        inputCorrect("analyze");
        await numProceed(number.value);
    }
});


function getEarnedBagdes(results){ //結果から成立した役を抽出(EPデータ付きで。)

    return badgeDatas.filter(function(badge){
        return results[`I`+`${badge.Id}`]==true;
    });

}

function calculateTotalEP(EarnedBagdes){ //合計EPの算出

    const totalEP=EarnedBagdes.reduce(function(sum , badge){
        return sum+badge.EP;
    },0)

    return totalEP;
}

function determineTotalEPRarity(EP){//合計EPのレアリティを算出する
    let rarity="none";
    totalEPBorder.forEach(function(tier){
        if(tier.Border<=EP)rarity = tier.Rarity;
    })
    return rarity;
}

function displayBadges(EarnedBagdes){

    const sortedEarnedBadges=EarnedBagdes.toSorted((x, y) =>x.apperance - y.apperance)

    badges.innerHTML="";

    //console.log("獲得したバッジ")
    //console.log(EarnedBagdes)

    sortedEarnedBadges.forEach(function(element) {
        console.log(element);

        //バッジ全体
        const badgeElement = document.createElement("div");
        badgeElement.classList.add("RNG_badge",`RNG_`+element.Rarity);

        //バッジ名と説明(左)
        const left =　document.createElement("div");
            left.classList.add("RNG_badge-left");

            const title = document.createElement("div"); //バッジ名とレアリティ
            title.classList.add("RNG_badge-title");

            const name = document.createElement("span"); //バッジ名
            name.classList.add("RNG_badge-name");
            name.textContent = element.Name;

            const rarity = document.createElement("span"); //レアリティ
            rarity.classList.add("RNG_badge-rarity");
            const rarityText = document.createElement("span");
            rarityText.classList.add("RNG_badge-rarityText");
            rarityText.textContent = element.Rarity.toUpperCase();
            rarity.appendChild(rarityText);

            title.append(name,rarity);

            const description = document.createElement("div"); //バッジの説明
            description.classList.add("RNG_badge-description");
            description.textContent = element.Description;

        left.append(title,description);

        //EP数とその他データ(右)
        const right =　document.createElement("div");
            right.classList.add("RNG_badge-right");

            const ep = document.createElement("div");
            ep.classList.add("RNG_badge-ep");
            const epText = document.createElement("div");
            epText.classList.add("RNG_EPfont","RNG_badge-epText");
            epText.textContent = "+" +`${insertPeriod(element.EP)}`+ " EP";
            ep.appendChild(epText)

            const details = document.createElement("div")
            details.classList.add("RNG_details");
                let probability=Math.round((element.apperance/allNumbers)*10000)/100;
                if(probability<0.1){
                    if(probability<0.1)probability=Math.round((element.apperance/allNumbers)*100*1000)/1000;
                    if(probability<0.01)probability=Math.round((element.apperance/allNumbers)*100*10000)/10000;
                    if(probability<0.001)probability=Math.round((element.apperance/allNumbers)*100*100000)/100000;
                    if(probability<0.0001)probability=Math.round((element.apperance/allNumbers)*100*1000000)/1000000;
                    if(probability<0.00001)probability=Math.round((element.apperance/allNumbers)*100*10000000)/10000000;
                } 
            details.innerHTML =`
                出現率 : ${probability}%<br>
                パターン : ${element.apperance}<br>
                Id:${element.Id}
            `

        right.append(ep,details);

        badgeElement.append(left,right);
        badges.appendChild(badgeElement);
    });

}

let ratingDataPromise = null;

async function rating(EP){
    const target = Number(EP);
    if (!Number.isFinite(target)) return null;

    // CSVは初回だけ取得し、以降の呼び出しでは読み込み結果を再利用する。
    if (ratingDataPromise === null) {
        ratingDataPromise = Promise.all([
            fetch("./top1000EPs.csv"),
            fetch("./top1p,10p,100pEPs.csv")
        ]).then(async ([topResponse, sampleResponse]) => {
            if (!topResponse.ok || !sampleResponse.ok) {
                throw new Error("順位データCSVを読み込めませんでした。");
            }

            const [topText, sampleText] = await Promise.all([
                topResponse.text(),
                sampleResponse.text()
            ]);

            const top = topText.split(/\r?\n/).map(line => {
                const columns = line.split(",");
                return Number(columns[1]);
            }).filter(Number.isFinite).sort((a, b) => b - a);

            const allSamples = sampleText.split(/\r?\n/)
                .filter(value => value.trim() !== "")
                .map(value => Number(value))
                .filter(Number.isFinite);
            const groupSize = Math.floor(allSamples.length / 3);
            const sampleGroups = [0, 1, 2].map(group =>
                allSamples.slice(group * groupSize, group === 2 ? undefined : (group + 1) * groupSize)
                    .sort((a, b) => b - a)
            );

            if (top.length === 0 || sampleGroups.some(group => group.length === 0)) {
                throw new Error("順位データCSVに有効な数値がありません。");
            }
            return {top, sampleGroups};
        }).catch(error => {
            // 読み込み失敗後に再試行できるよう、失敗したPromiseは破棄する。
            ratingDataPromise = null;
            throw error;
        });
    }

    const {top, sampleGroups} = await ratingDataPromise;

    // 標本内でEP以上の値が何件あるかを二分探索で数える。
    function countAtLeast(values, value) {
        let low = 0;
        let high = values.length;
        while (low < high) {
            const middle = Math.floor((low + high) / 2);
            if (values[middle] >= value) low = middle + 1;
            else high = middle;
        }
        return low;
    }

    const topFloor = top[top.length - 1];
    if (target >= topFloor) {
        return Math.max(1, countAtLeast(top, target));
    }

    // 各標本群は順位帯の両端を表す。標本内の割合を順位帯へ線形に写す。
    const rankBands = [
        {group: sampleGroups[0], firstRank: 1001, lastRank: 1000000, minEP: 115600},
        {group: sampleGroups[1], firstRank: 1000001, lastRank: 10000000, minEP: 23900},
        {group: sampleGroups[2], firstRank: 10000001, lastRank: 100000000, minEP: -Infinity}
    ];

    const band = rankBands.find(item => target >= item.minEP) || rankBands[rankBands.length - 1];
    const fraction = countAtLeast(band.group, target) / band.group.length;
    return Math.round(band.firstRank + fraction * (band.lastRank - band.firstRank));
}

let totalEPBorderPromise = null;

async function updateTotalEPBorders(){
    if (totalEPBorderPromise === null) {
        totalEPBorderPromise = (async () => {
            // 表の各「上位%」の下限を順位に換算し、その順位に届く最小EPを二分探索する。
            const topPercentByRarity = [
                ["terrible", 99.9],
                ["bad", 99],
                ["common", 97],
                ["nice", 70],
                ["good", 50],
                ["uncommon", 30],
                ["rare", 15],
                ["great", 7],
                ["excellent", 3],
                ["epic", 1],
                ["anomaly", 0.3],
                ["legendary", 0.06],
                ["mythic", 0.01]
            ];

            const findMinimumEPForRank = async targetRank => {
                let low = 0;
                let high = 1;
                while ((await rating(high)) > targetRank) {
                    high *= 2;
                }

                while (low < high) {
                    const middle = Math.floor((low + high) / 2);
                    if ((await rating(middle)) <= targetRank) high = middle;
                    else low = middle + 1;
                }
                return low;
            };

            for (const [rarity, topPercent] of topPercentByRarity) {
                const targetRank = Math.round(topPercent * 1000000);
                const tier = totalEPBorder.find(item => item.Rarity === rarity);
                tier.Border = await findMinimumEPForRank(targetRank);
            }
        })().catch(error => {
            // CSVを取得できない環境では、既存の境界値を保ってゲームを続行する。
            console.warn("順位データからレアリティ境界を計算できませんでした。", error);
        });
    }
    await totalEPBorderPromise;
}

// ページ表示後に境界値の計算を始め、ロール時にも完了を待つ。
//境界の値をhtmlの方にも知らせる。
updateTotalEPBordersAndWriteInHtml();

async function updateTotalEPBordersAndWriteInHtml(){
    try {
        await updateTotalEPBorders();
        totalEPBorder.forEach(function(rarity){
            document.querySelector(`.RNG_totalEPBorder_${rarity.Rarity}`).textContent=insertPeriod(rarity.Border);
        })
    }catch (error) {
        console.error("レアリティ境界値の読み込みに失敗しました。", error);
    }
}



async function numProceed(num){ //分析→役の表示まで一貫して行う関数
    await updateTotalEPBorders();
    const results = numAnalyze(num); //数字の分析！
    const EarnedBagdes = getEarnedBagdes(results); //成立した役を抽出
    const totalEP = calculateTotalEP(EarnedBagdes); //EPの計算
    const rarity = determineTotalEPRarity(totalEP); //レアリティの計算
    //EPDisplay.className = `RNG_`+rarity;
    EPDisplay.innerHTML = insertPeriod(totalEP)+`<span class="size_K">EP</span>`;
    displayBadges(EarnedBagdes); //成立した役の表示

    numberRarityPanelAdjust(num,rarity);
    modifyNumberOfEarnedBadges(EarnedBagdes.length);
    LatestRatedNumber=num;
    LatestRatedNumberRarity=rarity;

    //ロール結果(レアリティ、上位%)を表示
    rollRarityResult.innerHTML=`
        <div class="RNG_${rarity}">
            <div class="RNG_badge-rarity">
                <span class="RNG_badge-rarityText">${rarity.toUpperCase()}</span>
            </div>
        </div>
    `    
    const ratingDisplay = document.createElement("div");
    ratingDisplay.textContent = "順位を計算中...";
    rollRarityResult.appendChild(ratingDisplay);

    try {
        const rank = await rating(totalEP);
        if(rank==null){
            ratingDisplay.textContent = "順位を計算できません。"    
        }else{
            if(rank>10000){
                ratingDisplay.textContent = `上位${Math.round(rank/100000001*10000)/100}%`;
            }else{
                ratingDisplay.textContent = `${rank}位`;
            } 
        }
    } catch (error) {
        console.error("順位データの読み込みに失敗しました。", error);
        ratingDisplay.textContent = "順位データを読み込めません";
    }
}


//↑---------------基本動作部--------------------------------------------------------------------------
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
}



function numAnalyze(num){ //rollした数字を分析する関数

    let na = new numberForAnalyze(num); //数字(クラス) numberForAnalyzeを短縮

    const r={}; //結果(resultを短縮)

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
    r.I104= isSeparate(na);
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
    r.I142 = (na.ap[0]+na.ap[9]==1);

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
    r.I158 = isnthRoot(na,4);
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


function isSeparate(na){
    let separateSwitch=0;
    for(let i=2 ; i<=na.d ; i++){
            if((na.lef(i)>4 && na.lef(i-1)<5)||(na.lef(i-1)>4 && na.lef(i)<5))separateSwitch++;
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















//キケン区域！！！----------------------------------------------------------------------------------------

document.getElementById("RNG_BadgeApperanceCalculate").addEventListener("click",async()=>{
    calculateBadgeApperance(); //本当に必要な時だけ実行せよ。不要ならば必ずコメントアウト
})

document.getElementById("RNG_BadgeApperanceSave").addEventListener("click",async()=>{
    saveBadgeApperance(); //本当に必要な時だけ実行せよ。不要ならば必ずコメントアウト
})

async function calculateBadgeApperance(){　//バッジの出現数を計算する関数
    
    consoleAvoid =1; //consoleに書き込むな！という命令(やっとかないとクラッシュする。)
    badgeDatas.forEach(function(badge){ 
        badge.apperance=0; //各バッジの出現数を初期化
    })

    let allNumbers=0;
    for (let num=0 ; num<=100000000 ; num++){

        allNumbers++;
        getEarnedBagdes(numAnalyze(num)).forEach(function(eardnedBadege){
            badgeDatas[badgeDatas.findIndex(item => item.Id==eardnedBadege.Id)].apperance++;
        })
        

        if(num%100000==0){
            number.value=num;
            numberRarityPanelAdjust(num,"none");
            await new Promise(function(resolve) {
                setTimeout(resolve, 1);
            });
        }
    }

    consoleAvoid =0;
}

async function saveBadgeApperance(){　//バッジの出現数を計算する関数
    await selectCsvFile(); //書き込むcsvファイル選択
    await saveAppearanceCounts(); //出現数をcsvに書き込む    
}



async function selectCsvFile() { //csvファイルを選んでね！
    [csvFileHandle] = await window.showOpenFilePicker({
        types: [{
            description: "CSV File",
            accept: {"text/csv": [".csv"]}
        }]
    });
}

async function saveAppearanceCounts() { //所定の場所のcsvを上書き。
     if (csvFileHandle === null) {
        alert("CSVファイルを選択してください。");
        return;
    }

    // CSVを読み込む
    const file = await csvFileHandle.getFile();
    const content = await file.text();

    // CSVを行ごとに分割する
    const rows = content.split(/\r?\n/);

    badgeDatas.forEach(function(badge){//全バッジごとに代入(csvがnullのときだけ！)
        // Id行目を取得する（配列の添字は0から始まる）
        if(badge.apperance>0){//出現可能なバッジのみに適用
            const cells = rows[badge.Id - 1];
            if (cells == undefined){

            }else if (cells == "null" || cells=="Null" || cells=="NULL"){
                console.log("代入可能");
                rows[badge.Id - 1]=badge.apperance;
            } //nullの場合のみ代入可能　更新したかったら所定の場所を全てnullに変える。
        }
    })


    const writable = await csvFileHandle.createWritable();
    await writable.write(rows.join("\n"));
    await writable.close();

    console.log(rows);
}



async function loadAppearanceCounts() {
    // CSVファイルを読み込む
    const response = await fetch("./badgeApperance.csv");

    // 読み込みに失敗した場合
    if (!response.ok) {
        throw new Error("CSVファイルの読み込みに失敗しました。");
    }

     // CSVの内容を文字列として取得
    const content = await response.text();

    // 行ごとに分割
    const rows = content.split(/\r?\n/);

    badgeDatas.forEach(function(badge){
        badge.apperance = rows[badge.Id - 1];
    })

    console.log(badgeDatas);
}


//標本調査でEPの順位を大まかに予想する。予想結果はコンソールへ
document.getElementById("RNG_ratingCheck").addEventListener("click",async()=>{
    consoleAvoid =1; //consoleに書き込むな！という命令(やっとかないとクラッシュする。)
    let exceeds=0;
    const target=document.getElementById("RNG_ratingCheckBox").value;
    for (let n=0 ; n<=1000000 ; n++){

        if(target<calculateTotalEP(getEarnedBagdes(numAnalyze(Math.floor(Math.random() * 100000001)))))exceeds++;

        if(n%10000==0){
            number.value=n;
            numberRarityPanelAdjust(n,"none");
            await new Promise(function(resolve) {
                setTimeout(resolve, 1);
            });
        }
    }
    console.log(`${target}EP の予想順位`);
    console.log(`${exceeds*100} 位`);
    consoleAvoid =0; //consoleに書き込むな！という命令(やっとかないとクラッシュする。)
})



//トップ1000のデータ作成　※超絶時間がかかる。
let top1000=[];
document.getElementById("RNG_top1000RatingInput").addEventListener("click",async()=>{
    consoleAvoid =1; //consoleに書き込むな！という命令(やっとかないとクラッシュする。)
    for (let n=0 ; n<=100000000 ; n++){

        top1000.push({number:n,EP:calculateTotalEP(getEarnedBagdes(numAnalyze(n)))});
        if(n%10000==0){
            top1000.sort((x, y) =>y.EP - x.EP)
            top1000.splice(1000)
            number.value=n;
            numberRarityPanelAdjust(n,"none");
            await new Promise(function(resolve) {
                setTimeout(resolve, 1);
            });
        }
    }
    console.log(top1000);
    consoleAvoid =0; //consoleに書き込むな！という命令(やっとかないとクラッシュする。)
})

//トップ1000のデータをcsvに移す処理
document.getElementById("RNG_top1000RatingSave").addEventListener("click",async()=>{
    await selectCsvFile(); //書き込むcsvファイル選択

    if (csvFileHandle === null) {
        alert("CSVファイルを選択してください。");
        return;
    }

    // オブジェクトを number,EP の2列に変換してCSVとして保存する。
    const rows = top1000.map(({number, EP}) => `${Number(number)},${Number(EP)}`);
    const writable = await csvFileHandle.createWritable();
    await writable.write(rows.join("\n"));
    await writable.close();

    console.log(`トップ${rows.length}件をCSVに保存しました。`);
})






//top1000ボーダーは、64206690EPである。
//top1%ボーダーは、115600EPと仮置きする。
//top10%ボーダーは、23900EPと仮置きする。

//トップ1%と10%と100%のデータ作成　それぞれ10万個のランダムEPから抽選
let top1000000sample=[115600]; //1001~1000000位 最後尾は115600を置く
let top10000000sample=[23900]; //1000001~10000000位 最後尾は2390を置く
let top100000000sample=[]; //10000001~最下位

document.getElementById("RNG_wholeRatingInput").addEventListener("click",async()=>{
    consoleAvoid =1; //consoleに書き込むな！という命令(やっとかないとクラッシュする。)
    const requireDatas=100000; //データの要求数
    let ep; //抽選されたEP
    let i=2; //埋まったデータ数
    for (let n=1 ; i<requireDatas*3 ; n++){

        ep=calculateTotalEP(getEarnedBagdes(numAnalyze(Math.floor(Math.random() * 100000001))))

        if(64206690>ep && ep>115600){
            if(top1000000sample.length<requireDatas){
                top1000000sample.push(ep);
                i++;
            }
        }else if(ep>23900){
            if(top10000000sample.length<requireDatas){
                top10000000sample.push(ep);
                i++;
            }
        }else{
            if(top100000000sample.length<requireDatas){
                top100000000sample.push(ep);
                i++;
            }
        }

        if(n%10000==0){
            number.value=i;
            numberRarityPanelAdjust(i,"none");
            await new Promise(function(resolve) {
                setTimeout(resolve, 1);
            });
        }
    }
    number.value=i;
    numberRarityPanelAdjust(i,"none");
    top1000000sample.sort((x, y) => y - x);
    top10000000sample.sort((x, y) => y - x);
    top100000000sample.sort((x, y) => y - x);
    console.log(top1000000sample);
    console.log(top10000000sample);
    console.log(top100000000sample);
    consoleAvoid =0; //consoleに書き込むな！という命令(やっとかないとクラッシュする。)
})

//トップ1%,10%,100%のデータをcsvに移す処理
//1000行目が1000000位
//2000行目が10000000位
//3000行目が最下位　(推定)
document.getElementById("RNG_wholeRatingSave").addEventListener("click",async()=>{
    await selectCsvFile(); //書き込むcsvファイル選択
    if (csvFileHandle === null) {
        alert("CSVファイルを選択してください。");
        return;
    }
    // 3つの配列を指定順に縦につなぎ、1行につきEPを1つ保存する。
    const rows = [
        ...top1000000sample,
        ...top10000000sample,
        ...top100000000sample
    ].map(EP => Number(EP));
    const writable = await csvFileHandle.createWritable();
    await writable.write(rows.join("\n"));
    await writable.close();
})


