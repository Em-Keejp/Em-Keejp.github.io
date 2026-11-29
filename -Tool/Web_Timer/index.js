function createWriterList(name , memo){
    return `
            ・<a href="https://scratch.mit.edu/users/${name}/" target="_blank" rel="noopener noreferrer">@${name}</a><br>
            　${memo}<br><br>
            `;
}


const li_WrittenBy=[createWriterList("mahirokkk",""),
                    ];





class timerDisplay{ //タイマー表示部クラス

    constructor(){ //コンストラクタ　クラス宣言時に最初に実行される。
        this.hour = 0;
        this.minute = 0;
        this.second = 0;
        this.millisecond = 0;
    }

    reset(){
        this.constructor();
    }

    setTimer(seconds){
        this.millisecond = Math.floor(100*(seconds%1.0));
        this.second = Math.floor(seconds%60);
        this.minute = Math.floor((Math.floor(seconds/60))%60);
        this.hour = Math.floor(seconds/3600);
    }

    displayTimer(seconds){
        this.setTimer(seconds);
        return   String(this.hour).padStart(2, "0")+` : ` //.padStart(2, "0");　... 文字列の先頭に指定した文字を追加して、指定した長さにするメソッド
                +String(this.minute).padStart(2, "0")+` : `
                +String(this.second).padStart(2, "0")+`.`
                +String(this.millisecond).padStart(2, "0")
    }

    displayTimerWithTheme(seconds){
        this.setTimer(seconds);
        return  `${String(this.hour  ).padStart(2, "0")}`+` : `+ 
                `${String(this.minute).padStart(2, "0")}`+` : `+
                `${String(this.second).padStart(2, "0")}`+
                `<span style="font-size : 75%">.${String(this.millisecond).padStart(2, "0")}</span>`
    }

    displaySecondsTimerWithTheme(seconds){
        this.setTimer(seconds);
        return  `${String(Math.floor(seconds))}`+
                `<span style="font-size : 75%">.${String(this.millisecond).padStart(2, "0")}</span>`
    }

    
}