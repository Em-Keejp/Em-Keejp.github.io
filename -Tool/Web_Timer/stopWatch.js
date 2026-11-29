let startTime = 0; //スタート時の時間
let endSeconds = 0; //ストップ時の秒数
let seconds = 0; //タイマーに表示する秒数
let timerId = null; //タイマー稼働中？
let lapRecords =[]; //LAP記録(秒数)
let lapRecordsType =[]; //LAP記録(アクション)

let Disp1 = new timerDisplay(); //タイマー表示部

//タイマー表示部(最初の値は0)
const timer = document.getElementById("stopWatch_timer")
timer.innerHTML =Disp1.displayTimerWithTheme(0);
// START / STOPボタン
const startstopButton = document.getElementById("stopWatch_startstop");
// RESETボタン
const resetButton = document.getElementById("stopWatch_reset");
// LAPボタン
const lapButton = document.getElementById("stopWatch_lap");
// LAPボタン
const lapDeleteButton = document.getElementById("stopWatch_lapDelete");
// LAPリストボックス
const lapListBox = document.getElementById("stopWatch_lapListBox");
// LAPリスト
const lapList = document.getElementById("stopWatch_lapList");
// 総LAP数
const NumOfLaps = document.getElementById("stopWatch_NumOfLaps");
// コンフィグ
const SR = document.getElementById("stopWatch_lapConfig_SR"); //Stop-Record
const LR = document.getElementById("stopWatch_lapConfig_LR"); //Lap-Record
const RR = document.getElementById("stopWatch_lapConfig_RR"); //Reset-Record
const SS = document.getElementById("stopWatch_lapConfig_SS"); //Stop-Show
const LS = document.getElementById("stopWatch_lapConfig_LS"); //Lap-Show
const RS = document.getElementById("stopWatch_lapConfig_RS"); //Reset-Show



//効果音設定
const audio_start = new Audio('./SE/start.wav');
const audio_stop  = new Audio('./SE/stop.wav');
const audio_reset = new Audio('./SE/reset.wav');
const audio_lap   = new Audio('./SE/lap.wav');
const audio_lapDelete  = new Audio('./SE/lapDelete.mp3');

//LAP更新関数
function lapReload(){
    let lapRecordsJoinedHtml="";
    let DiffTotal=0;
    for(let i=0 ; i<lapRecords.length ; i++){

        //差分計算
        if(lapRecordsType[i-1]=="reset" || i==0){
            DiffTotal = lapRecords[i];
        }else{
            DiffTotal += lapRecords[i]-lapRecords[i-1];
            if(DiffTotal<0){
                DiffTotal = lapRecords[i];
            }
        }

        //構成部
        if((lapRecordsType[i]=="stop"&&SS.checked)||(lapRecordsType[i]=="lap"&&LS.checked)||(lapRecordsType[i]=="reset"&&RS.checked)){
            lapRecordsJoinedHtml += `
                <tr>
                    <td class="stopWatch_lapAction_${lapRecordsType[i]}">${i+1}</td>
                    <td class="bold">${Disp1.displayTimerWithTheme(lapRecords[i])}</td>
                    <td>+${Disp1.displaySecondsTimerWithTheme(DiffTotal)}</td>
                </tr>
            `;
            DiffTotal=0;
        }
        
        
    }
    lapList.innerHTML=`
        <colgroup>
            <col style="width: 15%;">
            <col style="width: 50%;">
            <col style="width: 35%;">
        </colgroup>
    `+lapRecordsJoinedHtml

    NumOfLaps.innerHTML=`総LAP数 : ${lapRecords.length}/999`
}

lapReload();

SS.addEventListener("change",()=>{lapReload();})
RS.addEventListener("change",()=>{lapReload();})
LS.addEventListener("change",()=>{lapReload();})



//LAP追加関数
function lap(action){
    if(lapRecords.length>=999)return; //LAPが999個ならこれ以上追加はできない。

    lapRecords.push(seconds);
    lapRecordsType.push(action);

    lapReload();

    if((action=="stop"&&SS.checked)||(action=="lap"&&LS.checked)||(action=="reset"&&RS.checked)){
        lapListBox.scrollTop = lapListBox.scrollHeight; //新lap生成時に自動的に最下にスクロール
    }
}



// START / STOPボタンの動作
startstopButton.addEventListener("click", function() {

    if(timerId == null){ //タイマー停止中なら
        startTime = performance.now()-(endSeconds*1000);
        timerId = requestAnimationFrame(updateTimer); //タイマー稼働させる。
        startstopButton.innerHTML=`STOP`; //ボタンの文字はSTOPに変更。
        startstopButton.style="background: #B84C4C;"
        audio_start.currentTime = 0;
        audio_start.play();
    }else{
        timerId = null; //タイマー停止させる。
        startstopButton.innerHTML=`RESTART`; //ボタンの文字はRESTARTに変更。
        startstopButton.style="background: #25865D;"
        if(SR.checked){
            lap("stop");
        }

        audio_stop.currentTime = 0;
        audio_stop.play();
    }

});



// RESETボタンの動作
resetButton.addEventListener("click", function() {

    timerId = null; //タイマー停止させる。
    endSeconds = 0;
    timer.innerHTML =Disp1.displayTimerWithTheme(0);
    startstopButton.innerHTML=`START`; //ボタンの文字はRESTARTに変更。
    startstopButton.style="background: #25865D;"
    if(RR.checked){
        lap("reset");
    }

    lapDiffernce = 0; //LAP差分リセット
    seconds = 0;

    audio_reset.currentTime = 0;
    audio_reset.play();
});



// LAPボタンの動作
lapButton.addEventListener("click", function() {

    if(LR.checked){
        lap("lap");
    }

    audio_lap.currentTime = 0;
    audio_lap.play();    
});



// LAPDELETEボタンの動作
lapDeleteButton.addEventListener("click", function() {

    lapList.innerHTML=`
            <colgroup>
                <col style="width: 15%;">
                <col style="width: 50%;">
                <col style="width: 35%;">
            </colgroup>
    `;

    lapRecords =[];
    lapRecordsType =[];

    audio_lapDelete.currentTime = 0;
    audio_lapDelete.play();
});





function updateTimer() {

    if(!timerId) { //タイマー停止命令を受けたら、if内の処理だけ行う。
        endSeconds = seconds; //ストップ時の秒数を記録
        return; //ストップウォッチ停止
    }

    // 経過時間を計算
    let elapsedTime = performance.now() - startTime;

    // ミリ秒を秒に変換
    seconds = elapsedTime / 1000 ;

    // 画面に表示
    document.getElementById("stopWatch_timer").innerHTML =
    Disp1.displayTimerWithTheme(seconds);

    timerId = requestAnimationFrame(updateTimer);
}
