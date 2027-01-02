function createWriterList(name , memo){
    return `
            ・<a href="https://scratch.mit.edu/users/${name}/" target="_blank" rel="noopener noreferrer">@${name}</a><br>
            　${memo}<br>
            `;
}


const li_WrittenBy=[createWriterList("mahirokkk",``),
                    ];




const li_theNumberOfAP_NoListed=[//AP数(難易度別)　リスト外 / それぞれ異なる初期値
    249,//EASY
    168,//NORMAL
    50,//HARD
    0,//EXPERT
    0,//MASTER
    0]//APPEND

const li_theNumberOfAP_Listed=[//AP数(難易度別)　リスト内 / 初期値は全て0
    0,//EASY
    0,//NORMAL
    0,//HARD
    0,//EXPERT
    0,//MASTER
    0]//APPEND





function createAllPerfectHistoryList(date , difficulty , level , name , memo ){
    if(date=="0"||date=="不明"){
        date="不明";
    }else{
        date=String(date).slice(0,4)+"/"+
             String(date).slice(4,6)+"/"+
             String(date).slice(6,8);
    }

    let info=``;
    if(memo){
        info = `<span style="font-weight: 600;" title="${memo}">[ i ]</span>`;
    }

    let difficultyID=0
    if(difficulty.trim()=="Easy"){
        difficultyID=0;
    }else if(difficulty.trim()=="Normal"){
        difficultyID=1;
    }else if(difficulty.trim()=="Hard"){
        difficultyID=2;
    }else if(difficulty.trim()=="Expert"){
        difficultyID=3;
    }else if(difficulty.trim()=="Master"){
        difficultyID=4;
    }else if(difficulty.trim()=="Append"){
        difficultyID=5;
    }
    li_theNumberOfAP_Listed[difficultyID]++; //AP数に足していく。


    return `<tr>
                <td>${date}</td>
                <td><span class="pjsekai_difficulty_${difficulty}">(${level})</span> ${name}　　　${info}</td>
            </tr>`;
    //dateについて
    //不明なら 0 、判明しているなら20260920 (2026年9月20日) みたいな8桁で入れる。
    //difficultyについて
    //0...EASY
    //1...NORMAL
    //2...HARD
    //3...EXPERT
    //4...MASTER
    //5...APPEND
}



const li_allPerfectHistory=[
    createAllPerfectHistoryList(0       ,"Hard"  ,18,"惑星ループ","MKがHardで初めてAPを達成した譜面。"),
    createAllPerfectHistoryList(0       ,"Expert",23,"あいしていたのに","MKがExpertで初めてAPを達成した譜面。"),
    createAllPerfectHistoryList(20260919,"Expert",23,"Highlight"),
    createAllPerfectHistoryList(20260920,"Easy"  ,7 ,"カレシのジュード"),
    createAllPerfectHistoryList(20260920,"Normal",14,"このふざけた素晴らしき世界は、僕の為にある"),
    createAllPerfectHistoryList(20260921,"Easy"  ,5, "オーバーコード"),
    createAllPerfectHistoryList(20260921,"Easy"  ,7, "ヘッジホッグ"),
    createAllPerfectHistoryList(20260922,"Easy"  ,9, "フロイライン=オジョウサマ"),
    createAllPerfectHistoryList(20260922,"Easy"  ,9, "電光刹歌"),
    createAllPerfectHistoryList(20260923,"Easy"  ,9, "What's up? Pop!"),
    createAllPerfectHistoryList(20260923,"Normal",14,"What's up? Pop!"),
    createAllPerfectHistoryList(20260923,"Easy"  ,9, "こわれちゃった！！"),
    createAllPerfectHistoryList(20260923,"Normal",15,"こわれちゃった！！","この日は音楽ショップの楽曲全購入記念で未回収の高難度曲を下埋めしてた。そしたらAPが4つも出た。"),
    createAllPerfectHistoryList(20260923,"Hard  ",17,"夏に透明"),
    createAllPerfectHistoryList(20260924,"Easy  ",9 ,"一億年恋してる"),
    createAllPerfectHistoryList(20260924,"Hard  ",17,"コスモスパイス"),
    createAllPerfectHistoryList(20260924,"Easy  ",9 ,"アンチサイノウ"),
    createAllPerfectHistoryList(20260926,"Hard  ",18,"正解"),
    createAllPerfectHistoryList(20260927,"Hard  ",17,"モザイクロール (Reloaded)"),
    createAllPerfectHistoryList(20260927,"Hard  ",18,"マリオネットダンサー"),
    createAllPerfectHistoryList(20260928,"Normal",12,"Blue Star"),
    createAllPerfectHistoryList(20260928,"Expert",23,"クリスタルスノウ","3曲目のExpertAP、やったぜ。"),
    createAllPerfectHistoryList(20260929,"Normal",12,"告白"),
    createAllPerfectHistoryList(20260930,"Easy  ",7 ,"エメラルド","初手4連トレースとかいうEasyにしては特異点すぎる譜面を飛ばしてきてて笑った。その他、途中にフリック終点が1か所あったりと、他のEasyとは雰囲気の違う譜面となっている。楽曲レベルが6だったら周年の数字と重なってさらに良かったのに..."),
    createAllPerfectHistoryList(20260930,"Normal",13,"エメラルド","この日はエメラルドの下埋めをした。ついでにこの曲のアナザーボーカルは追加当日に全部解放しておいた。(つまり主人公組のキャラランクだけその分上がり方向に偏るのである。)"),
    createAllPerfectHistoryList(20260930,"Hard  ",18,"エメラルド","無事Easy~Hardを全て初見AP、短め(意外にも1分50秒あった。)なのもあってやりやすかったぜ。しかし最近のHardはこの曲もそうだけど本当に混フレが多い気がする。"),
    createAllPerfectHistoryList(20260930,"Easy  ",9 ,"星界ちゃんと可不ちゃんのおつかい合騒曲"),
    createAllPerfectHistoryList(20261001,"Expert",24,"マインドブランド","ExpertAPの4曲目かつ、Lv24以上の初AP！　やったー！"),
    createAllPerfectHistoryList(20261002,"Easy  ",6 ,"い～やい～やい～や"),
    createAllPerfectHistoryList(20261002,"Normal",12,"とても素敵な六月でした"),
    createAllPerfectHistoryList(20261002,"Normal",13,"天秤、指先で触れて"),
    createAllPerfectHistoryList(20261004,"Easy  ",8 ,"オツキミリサイタル","完全な偶然ではあるがこの曲とLEMON MELON COOKIEは全難易度でLvが同じらしい。"),
    createAllPerfectHistoryList(20261006,"Easy  ",7 ,"ボッカデラベリタ"),
    createAllPerfectHistoryList(20261006,"Normal",13,"ハウトゥー世界征服"),
    createAllPerfectHistoryList(20261006,"Easy  ",5 ,"あいしていたのに","コンボ数は112と少なめだがEasyにしてはサビ前に小粒が多かった印象。Easy譜面ってそんなもん？"),
    createAllPerfectHistoryList(20261006,"Normal",12,"D/N/A","わーい今日はAP日和だ～"),
    createAllPerfectHistoryList(20261006,"Easy  ",7 ,"卑怯戦隊うろたんだー","喰らえ最終卑怯必殺奥義、『バレット・オブ・ウロタンダー！！』"),
    createAllPerfectHistoryList(20261007,"Hard  ",16,"すれすれ","朝イチに時間スレスレでやるプロセカは気持ちいZOY！"),
    createAllPerfectHistoryList(20261008,"Hard  ",17,"推定ラブソング","追加されて多分わずか1日後、みんライで初見APした。"),
    createAllPerfectHistoryList(20261009,"Hard  ",17,"ダーリン","追加当日、みんライで初見AP！　やったー！ (しかしスコアは最下位であった。)"),
    createAllPerfectHistoryList(20261010,"Easy  ",5 ,"導火愛"),
    createAllPerfectHistoryList(20261010,"Easy  ",5 ,"夜明けと蛍"),
    createAllPerfectHistoryList(20261013,"Normal",12,"drop pop candy"),
    createAllPerfectHistoryList(20261013,"Normal",12,"ドラマツルギー"),
    createAllPerfectHistoryList(20261014,"Easy  ",7 ,"難聴系男子が倒せない"),
    createAllPerfectHistoryList(20261014,"Easy  ",5 ,"きのせい","最後だんだんノーツがでっかくなる..."),
    createAllPerfectHistoryList(20261015,"Normal",13,"ヘッジホッグ"),
    createAllPerfectHistoryList(20261018,"Normal",14,"混沌ブギ"),
    createAllPerfectHistoryList(20261018,"Easy  ",6, "ジェヘナ"),
    createAllPerfectHistoryList(20261018,"Normal",13,"一億年恋してる" ,"最後だけ音が治安悪すぎる..."),
    createAllPerfectHistoryList(20261018,"Normal",13,"電光刹歌" ,"昨日までのブランクがなかったかのように今日は4つもAPが出た♪"),
    createAllPerfectHistoryList(20261020,"Easy  ",9, "バカ通信","密度が高くてまるでNormalのLv10を相手してるかのような感覚だった。しかも最後にフリックがあるという..."),
    createAllPerfectHistoryList(20261020,"Easy  ",5, "アヤノの幸福理論"),
    createAllPerfectHistoryList(20261021,"Easy  ",9, "天樂"),
    createAllPerfectHistoryList(20261021,"Easy  ",6, "ハイドレンジア"),
    createAllPerfectHistoryList(20261022,"Expert",24,"ロキ","朝イチでやったらいきなり出た。Expert5曲目のAP!　よっしゃー!"),
    createAllPerfectHistoryList(20261023,"Easy  ",7, "永遠甚だしい"),
    createAllPerfectHistoryList(20261023,"Normal",13,"太陽系デスコ"),
    createAllPerfectHistoryList(20261023,"Normal",12,"DAYBREAK FRONTLINE"),
    createAllPerfectHistoryList(20261023,"Easy  ",6, "DREAM PLACE"),
    createAllPerfectHistoryList(20261023,"Easy  ",7, "*ハロー、プラネット。","今日は絶好調、APが5つも出た♪"),
    createAllPerfectHistoryList(20261024,"Easy  ",6, "タイムマシン"),
    createAllPerfectHistoryList(20261026,"Normal",13,"厨病激発ボーイ"),
    createAllPerfectHistoryList(20261027,"Hard  ",15,"再生","何気に公式譜面ではレアキャラなLv15　物量はレベル通り少なかったが、いやらしい同時押しや小粒がありやや神経を使う。"),
    createAllPerfectHistoryList(20261027,"Hard  ",16,"彗星ノ銀河"),
    createAllPerfectHistoryList(20261028,"Normal",12,"永遠甚だしい"),
    createAllPerfectHistoryList(20261029,"Easy  ",6, "推定ラブソング"),
    createAllPerfectHistoryList(20261029,"Normal",12,"Ribbon"),
    createAllPerfectHistoryList(20261030,"Normal",11,"SAIRAI"),
    createAllPerfectHistoryList(20261101,"Hard  ",18,"踊"),
    createAllPerfectHistoryList(20261101,"Hard  ",16,"ブラック★ロックシューター"),
    createAllPerfectHistoryList(20261101,"Hard  ",18,"化けの花"),
    createAllPerfectHistoryList(20261105,"Normal",12,"LEADER","最近全然APがないなーと思ってたら3日間もブランクがあったとは..."),
    createAllPerfectHistoryList(20261105,"Normal",13,"ダーリン","Mrsの曲にも全く同じ名前のものがあったような...　中身は全く別物だけど。"),
    createAllPerfectHistoryList(20261106,"Normal",11,"レム"),
    createAllPerfectHistoryList(20261106,"Hard  ",17,"Change me"),
    createAllPerfectHistoryList(20261107,"Easy  ",6 ,"ウミユリ海底譚"),
    createAllPerfectHistoryList(20261108,"Easy  ",6 ,"ヘレディティ"),
    createAllPerfectHistoryList(20261108,"Expert",22,"告白","Expert6曲目のAPにしてLv22の初AP!　よっしゃー!"),
    createAllPerfectHistoryList(20261108,"Easy  ",8 ,"嗚呼、素晴らしきニャン生"),
    createAllPerfectHistoryList(20261108,"Normal",12,"光"),
    createAllPerfectHistoryList(20261113,"Expert",24,"インテグラル","なんか突発で出たわ。Expert7曲目のAPが4日間のブランクを打破！"),
    createAllPerfectHistoryList(20261113,"Hard  ",16,"Fondant Step"),
    createAllPerfectHistoryList(20261115,"Easy  ",6 ,"プロポーズ"),
    createAllPerfectHistoryList(20261115,"Easy  ",5 ,"空に免じて"),
    createAllPerfectHistoryList(20261116,"Easy  ",5 ,"プレデター","この譜面、Lv5なのに最後に終点フリックがあった...まじか..."),
    createAllPerfectHistoryList(20261118,"Easy  ",8 ,"ラビットホール","プロセカを期に初めてこの曲聴いたが、思ったよりロックな音が鳴ってたなーって印象。歌詞は知らない方が良さそうだ..."),
    createAllPerfectHistoryList(20261120,"Easy  ",8 ,"エターナルアリア",),
    createAllPerfectHistoryList(20261120,"Easy  ",8 ,"ローリンガール","ついに同じ楽曲レベルで3連続APしてしまった...(過去にLv9の3連続APもあった。)"),
    createAllPerfectHistoryList(20261122,"Easy  ",8 ,"このまんまでいこう","そしてLv8を4連続APと...　記録更新だね！"),
    createAllPerfectHistoryList(20261122,"Normal",13,"空想フォレスト","しかしその記録はすぐNormalによって途絶えることとなった。"),
    createAllPerfectHistoryList(20261123,"Normal",12,"カレシのジュード"),
    createAllPerfectHistoryList(20261123,"Normal",13,"徳川カップヌードル禁止令"),
    createAllPerfectHistoryList(20261123,"Easy  ",9 ,"アンハッピーリフレイン"),
    createAllPerfectHistoryList(20261123,"Normal",12,"陽だまりのセツナ","Normalのくせしてまあまあ物量あった気がする。"),
    createAllPerfectHistoryList(20261123,"Normal",12,"このまんまでいこう","今日はAPが5つも出た。絶好調★"),
    createAllPerfectHistoryList(20261124,"Easy  ",7 ,"ワールズエンド・ダンスホール"),
    createAllPerfectHistoryList(20261125,"Normal",11,"Just Be Friends"),
    createAllPerfectHistoryList(20261125,"Easy  ",9 ,"アディショナルメモリー"),
    createAllPerfectHistoryList(20261126,"Normal",13,"Snow Fairy Story"),
    createAllPerfectHistoryList(20261127,"Easy  ",7 ,"みくみくにしてあげる♪【してやんよ】"),
    createAllPerfectHistoryList(20261129,"Easy  ",6 ,"いますぐ輪廻","Lv6の密度じゃなかった気がするのだが...気のせいか。"),
    createAllPerfectHistoryList(20261129,"Normal",14,"アイ"),
    createAllPerfectHistoryList(20261129,"Easy  ",6 ,"Masquerade"),
    createAllPerfectHistoryList(20261129,"Normal",13,"デロスサントス"),
    createAllPerfectHistoryList(20261129,"Normal",12,"難聴系男子が倒せない"),
    createAllPerfectHistoryList(20261202,"Hard  ",19,"キラー","久しぶりにHARD以上のAPが出た。"),
    createAllPerfectHistoryList(20261202,"Normal",12,"ヘレディティ"),
    createAllPerfectHistoryList(20261203,"Normal",12,"ヒビカセ"),
    createAllPerfectHistoryList(20261204,"Hard  ",18,"劣等上等"),
    createAllPerfectHistoryList(20261204,"Hard  ",17,"ハナタバ"),
    createAllPerfectHistoryList(20261206,"Normal",11,"星を探して♭♭","♭は音楽記号で「フラット」と読むが、この曲では僕は「フラ」と読むことにしてる。そっちの方が語感良いから。"),
    createAllPerfectHistoryList(20261206,"Easy  ",5 ,"生きる"),
    createAllPerfectHistoryList(20261208,"Normal",13,"ラビットホール"),
    createAllPerfectHistoryList(20261211,"Hard  ",19,"ラヴィ"),
    createAllPerfectHistoryList(20261212,"Hard  ",16,"そこに在る、光。"),
    createAllPerfectHistoryList(20261213,"Normal",13,"スーパーヒーロー"),
    createAllPerfectHistoryList(20261215,"Hard  ",16,"ミューテーション"),
    createAllPerfectHistoryList(20261216,"Hard  ",18,"Hello Builder"),
    createAllPerfectHistoryList(20261216,"Hard  ",18,"レグルス (REMIX)","ここに来てHARDがAPラッシュ！　「うれしい」な！"),
    createAllPerfectHistoryList(20261221,"Easy  ",7 ,"アストロノーツ","なんと前回APから5日間も空いてしまった..."),
    createAllPerfectHistoryList(20261223,"Hard  ",18,"ONESELF"),
    createAllPerfectHistoryList(20261225,"Easy  ",6 ,"ドゥーマー"),
    createAllPerfectHistoryList(20261226,"Hard  ",18,"Calc."),
    createAllPerfectHistoryList(20261227,"Easy  ",8 ,"アンノウン・マザーグース"),
    createAllPerfectHistoryList(20261228,"Normal",14,"アディショナルメモリー"),
    createAllPerfectHistoryList(20261229,"Normal",13,"アンハッピーリフレイン"),
    createAllPerfectHistoryList(20261229,"Easy  ",6 ,"ミューテーション","中盤くらいに終点フリックがあったかと思えば、ラストに演出だけのトレースガイドまで...　最近Easy譜面も表現が多彩になったような気がする。"),
    createAllPerfectHistoryList(20261230,"Hard  ",17,"再会"),
    createAllPerfectHistoryList(20270102,"Expert",25,"FUN!!","新年初にして、ついにExpert8曲目、さらにLv25初のAP!　やったぜー！"),
                    ];


   


const allPerfectHistory = document.getElementById("allPerfectHistory"); //リストを書く
      allPerfectHistory.innerHTML=`<table border="1">${li_allPerfectHistory.join("")}</table>`;



const allPerfectData = document.getElementById("allPerfectData"); //データを書く
if(allPerfectData){
    let content=`` //htmlの中身

    //表1 : 難易度種別AP数
    content+=`<h3>難易度種別ALL PERFECT!! 達成数
    </h3><table border="1" class="Deco_A">
    <thead>
        <tr>
            <th class="right">難易度</th>
            <th>総AP数</th>
            <th>リスト内</th>
            <th>リスト外</th>
        </tr>
    </thead>
    `
    
    let totalAP_Listed=0
    let totalAP_NoListed=0
    content+=`<tbody>`
    for (  var i = 0;  i < 6;  i++  ) {

        let difficulty=""
        if(i==0){difficulty="Easy";}
        else if(i==1){difficulty="Normal";}
        else if(i==2){difficulty="Hard";}
        else if(i==3){difficulty="Expert";}
        else if(i==4){difficulty="Master";}
        else if(i==5){difficulty="Append";}
        content+=`<tr>
        <td class="right"><span class="pjsekai_difficulty_${difficulty}">${difficulty.toUpperCase()}</span></td>
        <td class="center">${li_theNumberOfAP_NoListed[i]+li_theNumberOfAP_Listed[i]}</td>
        <td class="center">${li_theNumberOfAP_Listed[i]}</td>
        <td class="center">${li_theNumberOfAP_NoListed[i]}</td>
        </tr>`
        totalAP_Listed+=li_theNumberOfAP_Listed[i]
        totalAP_NoListed+=li_theNumberOfAP_NoListed[i]
    }
    content+=`</tbody>`

    content+=`
    <tfoot>
        <tr>
            <td class="bold size_B center">合計</td>
            <td class="center hi">${totalAP_NoListed+totalAP_Listed}</td>
            <td class="center hi">${totalAP_Listed}</td>
            <td class="center hi">${totalAP_NoListed}</td>
        </tr>
    </tfoot>
    </table>`//表1END


      allPerfectData.innerHTML=`${content}`;
}
      