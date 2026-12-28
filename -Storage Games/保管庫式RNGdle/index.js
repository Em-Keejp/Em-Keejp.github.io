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
const badgeEarnCountStorageKey = "RNGdle_badgeEarnCount"; //役の成立数を読み込むキー。
let badgeEarnCount = loadBadgeEarnCount(); // 0番目は総ロール数。それ以降は各IDごとの役の成立数。
let LatestRatedNumber = 0;
let LatestRatedNumberRarity = "none";
let previousInput = 0;
let rolling=0;//今ロール演出中？
const top1000000Border=176144;//上位1%ボーダー
const top10000000Border=30433;//上位10%ボーダー
const trashestEP=4096;//最下位(Trashest)
numberRarityPanelAdjust("","none");
modifyNumberOfEarnedBadges();

//効果音設定
const audio_rollStart = new Audio('./SE/rollStart.wav');
const audio_rollFinish = new Audio('./SE/rollFinish.mp3');
const audio_rollFinishLight = new Audio('./SE/rollFinishLight.mp3');

const totalEPBorder=[ //各ランクに到達するために必要なEPライン(役じゃない方)(なお、後に計算で上書きする。)
    {Border:0 ,Rarity:"trash"},
    {Border:4000 ,Rarity:"terrible"},
    {Border:5000 ,Rarity:"bad"},
    {Border:6000 ,Rarity:"common"},
    {Border:8000 ,Rarity:"nice"},
    {Border:10000 ,Rarity:"good"},
    {Border:15000 ,Rarity:"uncommon"},
    {Border:20000 ,Rarity:"rare"},
    {Border:30000 ,Rarity:"great"},
    {Border:45000 ,Rarity:"excellent"},
    {Border:80000 ,Rarity:"epic"},
    {Border:300000 ,Rarity:"anomaly"},
    {Border:5000000 ,Rarity:"legendary"},
    {Border:100000000 ,Rarity:"mythic"},
] 

const badgeRankBorder=[//Rank...ランク　next...次のランクまで　Rarity...そのランク時のレアリティ
    {Rank:0 ,next:1    ,Rarity:"none"},
    {Rank:1 ,next:1    ,Rarity:"common"},
    {Rank:2 ,next:2    ,Rarity:"common"},
    {Rank:3 ,next:3    ,Rarity:"common"},
    {Rank:4 ,next:5    ,Rarity:"common"},
    {Rank:5 ,next:10   ,Rarity:"common"},
    {Rank:6 ,next:2    ,Rarity:"nice"},
    {Rank:7 ,next:4    ,Rarity:"nice"},
    {Rank:8 ,next:7    ,Rarity:"nice"},
    {Rank:9 ,next:12   ,Rarity:"nice"},
    {Rank:10,next:20   ,Rarity:"nice"},
    {Rank:11,next:4    ,Rarity:"good"},
    {Rank:12,next:7    ,Rarity:"good"},
    {Rank:13,next:10   ,Rarity:"good"},
    {Rank:14,next:20   ,Rarity:"good"},
    {Rank:15,next:30   ,Rarity:"good"},
    {Rank:16,next:6    ,Rarity:"uncommon"},
    {Rank:17,next:10   ,Rarity:"uncommon"},
    {Rank:18,next:17   ,Rarity:"uncommon"},
    {Rank:19,next:27   ,Rarity:"uncommon"},
    {Rank:20,next:40   ,Rarity:"uncommon"},
    {Rank:21,next:6    ,Rarity:"rare"},
    {Rank:22,next:11   ,Rarity:"rare"},
    {Rank:23,next:22   ,Rarity:"rare"},
    {Rank:24,next:35   ,Rarity:"rare"},
    {Rank:25,next:50   ,Rarity:"rare"},
    {Rank:26,next:8    ,Rarity:"great"},
    {Rank:27,next:16   ,Rarity:"great"},
    {Rank:28,next:29   ,Rarity:"great"},
    {Rank:29,next:48   ,Rarity:"great"},
    {Rank:30,next:75   ,Rarity:"great"},
    {Rank:31,next:10   ,Rarity:"excellent"},
    {Rank:32,next:30   ,Rarity:"excellent"},
    {Rank:33,next:50   ,Rarity:"excellent"},
    {Rank:34,next:75   ,Rarity:"excellent"},
    {Rank:35,next:100  ,Rarity:"excellent"},
    {Rank:36,next:100  ,Rarity:"epic"},//epic以降は一気に難化する。(10ランク分)
    {Rank:37,next:120  ,Rarity:"epic"},
    {Rank:38,next:160  ,Rarity:"epic"},
    {Rank:39,next:210  ,Rarity:"epic"},
    {Rank:40,next:280  ,Rarity:"epic"},
    {Rank:41,next:390  ,Rarity:"epic"},
    {Rank:42,next:500  ,Rarity:"epic"},
    {Rank:43,next:640  ,Rarity:"epic"},
    {Rank:44,next:800  ,Rarity:"epic"},
    {Rank:45,next:1000 ,Rarity:"epic"},
    {Rank:46,next:200  ,Rarity:"anomaly"},//anomalyは15ランク分
    {Rank:47,next:240  ,Rarity:"anomaly"},
    {Rank:48,next:280  ,Rarity:"anomaly"},
    {Rank:49,next:350  ,Rarity:"anomaly"},
    {Rank:50,next:420  ,Rarity:"anomaly"},
    {Rank:51,next:500  ,Rarity:"anomaly"},
    {Rank:52,next:600  ,Rarity:"anomaly"},
    {Rank:53,next:720  ,Rarity:"anomaly"},
    {Rank:54,next:850  ,Rarity:"anomaly"},
    {Rank:55,next:1000 ,Rarity:"anomaly"},
    {Rank:56,next:1200 ,Rarity:"anomaly"},
    {Rank:57,next:1500 ,Rarity:"anomaly"},
    {Rank:58,next:1900 ,Rarity:"anomaly"},
    {Rank:59,next:2400 ,Rarity:"anomaly"},
    {Rank:60,next:3000 ,Rarity:"anomaly"},
    {Rank:61,next:300  ,Rarity:"legendary"},//legendaryは20ランク分
    {Rank:62,next:330  ,Rarity:"legendary"},
    {Rank:63,next:370  ,Rarity:"legendary"},
    {Rank:64,next:420  ,Rarity:"legendary"},
    {Rank:65,next:480  ,Rarity:"legendary"},
    {Rank:66,next:550  ,Rarity:"legendary"},
    {Rank:67,next:630  ,Rarity:"legendary"},
    {Rank:68,next:720  ,Rarity:"legendary"},
    {Rank:69,next:820  ,Rarity:"legendary"},
    {Rank:70,next:1000 ,Rarity:"legendary"},
    {Rank:71,next:1150 ,Rarity:"legendary"},
    {Rank:72,next:1300 ,Rarity:"legendary"},
    {Rank:73,next:1500 ,Rarity:"legendary"},
    {Rank:74,next:1800 ,Rarity:"legendary"},
    {Rank:75,next:2200 ,Rarity:"legendary"},
    {Rank:76,next:2700 ,Rarity:"legendary"},
    {Rank:77,next:3300 ,Rarity:"legendary"},
    {Rank:78,next:4000 ,Rarity:"legendary"},
    {Rank:79,next:4800 ,Rarity:"legendary"},
    {Rank:80,next:6000 ,Rarity:"legendary"},
    {Rank:81,next:500 ,Rarity:"mythic"},//mythicは20ランク分
    {Rank:82,next:550 ,Rarity:"mythic"},
    {Rank:83,next:600 ,Rarity:"mythic"},
    {Rank:84,next:680 ,Rarity:"mythic"},
    {Rank:85,next:800 ,Rarity:"mythic"},
    {Rank:86,next:950 ,Rarity:"mythic"},
    {Rank:87,next:1120,Rarity:"mythic"},
    {Rank:88,next:1400,Rarity:"mythic"},
    {Rank:89,next:1700,Rarity:"mythic"},
    {Rank:90,next:2100,Rarity:"mythic"},
    {Rank:91,next:2600,Rarity:"mythic"},
    {Rank:92,next:3200,Rarity:"mythic"},
    {Rank:93,next:4000,Rarity:"mythic"},
    {Rank:94,next:5000,Rarity:"mythic"},
    {Rank:95,next:6000,Rarity:"mythic"},
    {Rank:96,next:7000,Rarity:"mythic"},
    {Rank:97,next:8000,Rarity:"mythic"},
    {Rank:98,next:9000,Rarity:"mythic"},
    {Rank:99,next:10000,Rarity:"mythic"},
    {Rank:100,next:Infinity ,Rarity:"mythic"},
]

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
    if(badge.Id>1000){
        badge.Rarity="exact";
    }
})
    renderBadgeCollection();
}


function loadBadgeEarnCount(){//役の成立数を読み込む
    const maxBadgeId = Math.max(0, ...badgeDatas.map(badge => badge.Id));
    let saved = [];
    try {
        const parsed = JSON.parse(localStorage.getItem(badgeEarnCountStorageKey) || "[]");
        if(Array.isArray(parsed)) saved = parsed;
    } catch (error) {
        console.warn("役の成立回数を読み込めませんでした。", error);
    }

    return Array.from({length: maxBadgeId + 1}, (_, id) => {
        const count = saved[id];
        return Number.isSafeInteger(count) && count >= 0 ? count : 0;
    });
}







//---↑ここまで、初期化動作部------------------------------------------------------------





const discoveredBadgeStorageKey = "RNGdle_discoveredBadges";
const pendingBadgeNewStorageKey = "RNGdle_pendingBadgeNew";
function getDiscoveredBadgeIds(){
    try {
        const saved = JSON.parse(localStorage.getItem(discoveredBadgeStorageKey) || "[]");
        const validIds = new Set(badgeDatas.map(badge => badge.Id));
        return new Set(Array.isArray(saved) ? saved.filter(id => validIds.has(id)) : []);
    } catch {
        return new Set();
    }
}

let discoveredBadgeIds = getDiscoveredBadgeIds();
function getPendingBadgeNewIds(){
    try {
        const saved = JSON.parse(localStorage.getItem(pendingBadgeNewStorageKey) || "[]");
        const validIds = new Set(badgeDatas.map(badge => badge.Id));
        return new Set(Array.isArray(saved) ? saved.filter(id => validIds.has(id) && discoveredBadgeIds.has(id)) : []);
    } catch {
        return new Set();
    }
}

let pendingBadgeNewIds = getPendingBadgeNewIds();
let collectionBadgeNewIds = new Set();
function savePendingBadgeNewIds(){
    try {
        localStorage.setItem(pendingBadgeNewStorageKey, JSON.stringify([...pendingBadgeNewIds]));
    } catch (error) {
        console.warn("図鑑のNEW表示を保存できませんでした。", error);
    }
}
function saveBadgeEarnCount(){
    try {
        localStorage.setItem(badgeEarnCountStorageKey, JSON.stringify(badgeEarnCount));
    } catch (error) {
        console.warn("役の成立回数を保存できませんでした。", error);
    }
}





function createCollectionNewTag(count){
    const indicator = document.createElement("span");
    indicator.className = "RNG_newIndicator";
    const tag = document.createElement("span");
    tag.className = "RNG_newTag";
    tag.textContent = "NEW!";
    const countText = document.createElement("span");
    countText.className = "RNG_newTagCount";
    countText.textContent = `×${count}`;
    indicator.append(tag, countText);
    return indicator;
}

function renderBadgeCollection(newBadgeIds = collectionBadgeNewIds){　//役の図鑑表示
    const list = document.getElementById("RNG_collectionList");
    const progress = document.getElementById("RNG_collectionProgress");
    if(!list || !progress)return;

    progress.replaceChildren(`発見済み ${discoveredBadgeIds.size} / ${badgeDatas.length}`);
    if(newBadgeIds.size > 0){
        progress.appendChild(createCollectionNewTag(newBadgeIds.size));
    }
    list.replaceChildren();

    if(collectionView === "standard"){
        list.classList.remove("RNG_collectionListById");
        const sortDirection = collectionSortDirection === "asc" ? 1 : -1;
        const orderedBadges = [...badgeDatas].sort((a, b) => {//ソートアルゴリズムの中身
            let comparison = 0;
            if(collectionSortBy === "name"){
                comparison = String(a.Name ?? "").localeCompare(String(b.Name ?? ""), "ja", {numeric: true, sensitivity: "base"});
            }else{
                let aValue;
                let bValue;
                if(collectionSortBy === "id"){
                    aValue = a.Id;
                    bValue = b.Id;
                }else if(collectionSortBy === "earned"){
                    aValue = -badgeEarnCount[a.Id] || 0;
                    bValue = -badgeEarnCount[b.Id] || 0;
                }else{ // EP順（従来どおり、出現率の高い役から並べる）
                    aValue = Number(a.apperance) * -1;
                    bValue = Number(b.apperance) * -1;
                }
                const aOrder = Number.isFinite(aValue) ? aValue : Infinity;
                const bOrder = Number.isFinite(bValue) ? bValue : Infinity;
                comparison = aOrder - bOrder;
            }
            return comparison * sortDirection || a.Id - b.Id;
        });//ソート終了

        if(collectionDisplayFormat === "tilemap"){
            list.classList.add("RNG_collectionTileMap");
            orderedBadges.forEach(badge => {
                const discovered = discoveredBadgeIds.has(badge.Id);
                const tile = document.createElement("div");
                tile.className = `RNG_collectionTile RNG_${badge.Rarity || "none"}${discovered ? "" : " RNG_locked"}`;
                if(newBadgeIds.has(badge.Id)) tile.classList.add("has-new");
                tile.setAttribute("role", "img");
                tile.setAttribute("aria-label", discovered ? `ID ${badge.Id}: ${badge.Name}、取得済み${newBadgeIds.has(badge.Id) ? "、NEW" : ""}` : `ID ${badge.Id}: 未取得`);
                tile.title = discovered   ? `ID ${badge.Id}: ${badge.Name} (${badge.Description})\n+${badge.EP}EP　　${modifyPercent(badge.apperance/allNumbers)}%` : 
                                            `ID ${badge.Id}: ？？？ (${badge.Description})\n+？？？EP　　？？？%`;
                const id = document.createElement("span");
                id.className = "RNG_collectionTileId";
                id.textContent = badge.Id;
                tile.appendChild(id);
                if(discovered){
                    let rankIndex = 0;
                    let rankCount = badgeEarnCount[badge.Id] || 0;
                    while(rankIndex < badgeRankBorder.length - 1 && rankCount >= badgeRankBorder[rankIndex].next){
                        rankCount -= badgeRankBorder[rankIndex].next;
                        rankIndex++;
                    }
                    const tileRank = document.createElement("span");
                    tileRank.className = `RNG_collectionTileRank RNG_badge-rankIndicatorWrap RNG_${badgeRankBorder[rankIndex].Rarity}`;
                    const tileRankText = document.createElement("span");
                    tileRankText.className = "RNG_badge-rankIndicator";
                    tileRankText.textContent = `★${badgeRankBorder[rankIndex].Rank}`;
                    tileRank.appendChild(tileRankText);
                    tile.appendChild(tileRank);
                    const name = document.createElement("span");
                    name.className = "RNG_collectionTileName";
                    name.textContent = badge.Name;
                    tile.appendChild(name);
                }
                list.appendChild(tile);
            });
            return;
        }
        list.classList.remove("RNG_collectionTileMap");
        list.classList.add("RNG_collectionListById");
        orderedBadges.forEach(badge => {
            const discovered = discoveredBadgeIds.has(badge.Id);
            const card = badgeLayout(badge, {locked: !discovered, isNew: newBadgeIds.has(badge.Id)});
            card.classList.add("RNG_collectionBadge", "RNG_collectionBadgeById");
            list.appendChild(card);
        });
    }else{
        list.classList.remove("RNG_collectionTileMap");
        list.classList.remove("RNG_collectionListById");

        const rarityOrder = ["common", "nice", "good", "uncommon", "rare", "great", "excellent", "epic", "anomaly", "legendary", "mythic", "exact","none"];
        rarityOrder.forEach(rarity => {
            const groupBadges = badgeDatas
                .filter(badge => (badge.Rarity || "none") === rarity)
                .sort((a, b) => {
                    const aPattern = Number(a.apperance);
                    const bPattern = Number(b.apperance);
                    const aOrder = Number.isFinite(aPattern) ? aPattern : Infinity;
                    const bOrder = Number.isFinite(bPattern) ? bPattern : Infinity;
                    return bOrder - aOrder || a.Id - b.Id;
                });
            if(groupBadges.length === 0) return;

            const group = document.createElement("section");
            group.className = "RNG_collectionGroup";
            const heading = document.createElement("button");
            heading.className = `RNG_collectionGroupTitle RNG_${rarity}`;
            heading.type = "button";
            heading.setAttribute("aria-expanded", "false");
            const discoveredCount = groupBadges.filter(badge => discoveredBadgeIds.has(badge.Id)).length;
            const newCount = groupBadges.filter(badge => newBadgeIds.has(badge.Id)).length;
            const arrow = document.createElement("span");
            arrow.className = "RNG_collectionGroupArrow";
            arrow.textContent = "▶";
            const rarityBadge = document.createElement("span");
            rarityBadge.className = `RNG_collectionGroupRarity RNG_${rarity}`;
            const rarityFrame = document.createElement("span");
            rarityFrame.className = "RNG_badge-rarity";
            const rarityText = document.createElement("span");
            rarityText.className = "RNG_badge-rarityText";
            rarityText.textContent = rarity.toUpperCase();
            rarityFrame.appendChild(rarityText);
            rarityBadge.appendChild(rarityFrame);
            const count = document.createElement("span");
            count.className = "RNG_collectionGroupCount";
            count.textContent = `${discoveredCount}/${groupBadges.length}`;
            heading.append(arrow, rarityBadge, count);
            const newCountTag = createCollectionNewTag(newCount);
            newCountTag.classList.toggle("is-empty", newCount === 0);
            newCountTag.setAttribute("aria-hidden", String(newCount === 0));
            heading.appendChild(newCountTag);
            const complete = document.createElement("span");
            complete.className = "RNG_collectionComplete";
            complete.textContent = "COMPLETE!";
            const isComplete = discoveredCount === groupBadges.length;
            complete.classList.toggle("is-hidden", !isComplete);
            complete.setAttribute("aria-hidden", String(!isComplete));
            heading.appendChild(complete);

            const groupContent = document.createElement("div");
            groupContent.className = "RNG_collectionGroupContent";
            groupContent.hidden = true;
            heading.addEventListener("click", () => {
            const expanded = heading.getAttribute("aria-expanded") === "true";
                heading.setAttribute("aria-expanded", String(!expanded));
                arrow.textContent = expanded ? "▶" : "▼";
                groupContent.hidden = expanded;
            });
            group.append(heading, groupContent);

            groupBadges.forEach(badge => {
                const discovered = discoveredBadgeIds.has(badge.Id);
                const card = badgeLayout(badge, {locked: !discovered, isNew: newBadgeIds.has(badge.Id)});
                card.classList.add("RNG_collectionBadge");
                groupContent.appendChild(card);
            });
            list.appendChild(group);
        });
    }
    userTagConvert();
    urlTagConvert();
    return;
}

let collectionView = "rarity";
let collectionSortBy = "id";
let collectionSortDirection = "asc";
let collectionDisplayFormat = "list";
document.querySelectorAll("[data-collection-view]").forEach(tab => {
    tab.addEventListener("click", () => {
        collectionView = tab.dataset.collectionView;
        document.getElementById("RNG_standardDisplayControls").hidden = collectionView !== "standard";
        document.querySelectorAll("[data-collection-view]").forEach(item => {
            const active = item === tab;
            item.classList.toggle("is-active", active);
            item.setAttribute("aria-pressed", String(active));
        });
        renderBadgeCollection();
    });
});

document.getElementById("RNG_collectionDisplayFormat").addEventListener("change", event => {
    collectionDisplayFormat = event.target.value;
    renderBadgeCollection();
});

document.getElementById("RNG_collectionSortBy").addEventListener("change", event => {
    collectionSortBy = event.target.value;
    renderBadgeCollection();
});
document.getElementById("RNG_collectionSortDirection").addEventListener("click", event => {
    collectionSortDirection = collectionSortDirection === "asc" ? "desc" : "asc";
    const directionButton = event.currentTarget;
    const directionLabel = collectionSortDirection === "asc" ? "昇順" : "降順";
    directionButton.setAttribute("aria-label", directionLabel);
    directionButton.title = directionLabel;
    directionButton.querySelector("span").textContent = collectionSortDirection === "asc" ? "▲" : "▼";
    renderBadgeCollection();
});

document.querySelectorAll(".RNG_tab").forEach(tab => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".RNG_tab").forEach(item => {
            const active = item === tab;
            item.classList.toggle("is-active", active);
            if(active) item.setAttribute("aria-current", "page");
            else item.removeAttribute("aria-current");
        });
        document.querySelectorAll(".RNG_tabPanel").forEach(panel => {
            panel.hidden = panel.dataset.panel !== tab.dataset.tab;
        });
        if(tab.dataset.tab === "collection"){
            collectionBadgeNewIds = new Set(pendingBadgeNewIds);
            pendingBadgeNewIds.clear();
            savePendingBadgeNewIds();
            renderBadgeCollection(collectionBadgeNewIds);
        }else{
            collectionBadgeNewIds.clear();
        }
    });
});





document.getElementById("RNG_historyResetButton").addEventListener("click", () => {
    if(!window.confirm("役図鑑の収集記録をすべてリセットします。よろしいですか？")) return;

    discoveredBadgeIds.clear();
    pendingBadgeNewIds.clear();
    collectionBadgeNewIds.clear();
    try {
        localStorage.removeItem(discoveredBadgeStorageKey);
        localStorage.removeItem(pendingBadgeNewStorageKey);
        localStorage.removeItem(badgeEarnCountStorageKey);
    } catch (error) {
        console.warn("収集記録を保存領域から削除できませんでした。", error);
    }
    badgeEarnCount = Array(badgeEarnCount.length).fill(0);
    renderBadgeCollection();
});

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

function modifyNumberOfEarnedBadges(earned, newlyEarned){
    theNumberOfEarnedBadges.replaceChildren();

    
    const label = document.createElement("span");
    label.className = "size_D bold";
    label.textContent = "成立した役 ";
    theNumberOfEarnedBadges.appendChild(label);

    if(earned){
        const earnedCount = document.createElement("span");
        earnedCount.className = "size_D bold";
        earnedCount.textContent = String(earned ?? 0);
        theNumberOfEarnedBadges.appendChild(earnedCount);
    }

    if(newlyEarned){
        const newCount = document.createElement("span");
        newCount.innerHTML= `　<span class="RNG_newTag">NEW!</span>×${newlyEarned}`;
        theNumberOfEarnedBadges.appendChild(newCount);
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
    number.disabled = true;
    number.blur();
    const result = Math.floor(Math.random() * 100000001);
    const resultText = String(result);

    if(animationSetting.value<3){
        rolling=1;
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
        rolling=0;
    }
    if(animationSetting.value!=1){
        audio_rollFinishLight.currentTime = 0;
        audio_rollFinishLight.play();
    }

    number.value = result;
    await numProceed(result,"roll");
    number.disabled = false;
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
        audio_rollFinishLight.currentTime = 0;
        audio_rollFinishLight.play();
        await numProceed(number.value,"simulate");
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
    if(EP==trashestEP)return "trashest";
    totalEPBorder.forEach(function(tier){
        if(tier.Border<=EP)rarity = tier.Rarity;
    })
    return rarity;
}

function displayBadges(EarnedBagdes, newBadgeIds = new Set(), yetBadgeIds = new Set()){//バッジ表示

    const sortedEarnedBadges=EarnedBagdes.toSorted((x, y) =>x.apperance - y.apperance)

    badges.innerHTML="";

    //console.log("獲得したバッジ")
    //console.log(EarnedBagdes)

    sortedEarnedBadges.forEach(function(element) {
        console.log(element);
        badges.appendChild(badgeLayout(element, {
            isNew: newBadgeIds.has(element.Id),
            isYet: yetBadgeIds.has(element.Id)
        }));
    });
    userTagConvert();
    urlTagConvert();
}






let badgeDetailPanelCounter = 0;
function badgeLayout(element, {locked = false, isNew = false, isYet = false} = {}){ //バッジのレイアウト
    //バッジ全体
        const badgeElement = document.createElement("div");
        badgeElement.classList.add("RNG_badge",`RNG_`+(locked ? "none" : element.Rarity));
        badgeElement.setAttribute("role", "button");
        badgeElement.tabIndex = 0;
        badgeElement.setAttribute("aria-expanded", "false");
        if(locked) badgeElement.classList.add("is-locked", `RNG_${element.Rarity || "none"}`);

        const earnedCount = badgeEarnCount[element.Id] || 0;
        let rankIndex = 0;
        let countWithinRank = earnedCount;
        while(rankIndex < badgeRankBorder.length - 1 && countWithinRank >= badgeRankBorder[rankIndex].next){
            countWithinRank -= badgeRankBorder[rankIndex].next;
            rankIndex++;
        }
        const currentRank = badgeRankBorder[rankIndex];

        //バッジ名と説明(左)
        const left =　document.createElement("div");
            left.classList.add("RNG_badge-left");

            const title = document.createElement("div"); //バッジ名とレアリティ
            title.classList.add("RNG_badge-title");

            const name = document.createElement("span"); //バッジ名
            name.classList.add("RNG_badge-name");
            name.textContent = locked ? "？？？" : element.Name;

            const rarity = document.createElement("span"); //レアリティ
            rarity.classList.add("RNG_badge-rarity");
            const rarityText = document.createElement("span");
            rarityText.classList.add("RNG_badge-rarityText");
            rarityText.textContent = (element.Rarity || "none").toUpperCase();
            rarity.appendChild(rarityText);

            const newTag = document.createElement("span");
            newTag.classList.add("RNG_newTag");
            newTag.textContent = "NEW!";
            const yetTag = document.createElement("span");
            yetTag.classList.add("RNG_yetTag");
            yetTag.textContent = "YET";

            if(locked){
                title.append(name);
            }else{
                title.append(name,rarity);
                if(!isNew && !isYet){
                    const headerRank = document.createElement("span");
                    headerRank.className = `RNG_badge-rankIndicatorWrap RNG_${currentRank.Rarity}`;
                    const headerRankText = document.createElement("span");
                    headerRankText.className = "RNG_badge-rankIndicator";
                    headerRankText.textContent = `★${currentRank.Rank}`;
                    headerRank.appendChild(headerRankText);
                    title.appendChild(headerRank);
                }
                if(isYet) title.appendChild(yetTag);
                else if(isNew) title.appendChild(newTag);
            }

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
            epText.textContent = "+" +`${insertPeriod(locked ? "???" : element.EP)}`+ " EP";
            ep.appendChild(epText)

            const details = document.createElement("div")
            details.classList.add("RNG_details");
                details.innerHTML =`
                    出現率 : ${locked ? "???" : modifyPercent(element.apperance/allNumbers)+`%`}<br>
                    パターン : ${locked ? "???" : element.apperance}<br>
                    Id:${element.Id}
                `
            

        right.append(ep,details);

        const expandedDetails = document.createElement("div");
        expandedDetails.className = "RNG_badge-expandedDetails";
        expandedDetails.id = `RNG_badge-expandedDetails-${++badgeDetailPanelCounter}`;
        expandedDetails.hidden = true;
        badgeElement.setAttribute("aria-controls", expandedDetails.id);

        const toggleExpandedDetails = () => {
            const expanded = badgeElement.getAttribute("aria-expanded") === "true";
            badgeElement.setAttribute("aria-expanded", String(!expanded));
            expandedDetails.hidden = expanded;
        };
        badgeElement.addEventListener("click", event => {
            if(locked||event.target.closest?.("a, button, input, select, textarea, [contenteditable='true']")) return;
            toggleExpandedDetails();
        });
        badgeElement.addEventListener("keydown", event => {
            if(event.target != badgeElement) return;
            if(event.key === "Enter" || event.key === " "){
                event.preventDefault();
                toggleExpandedDetails();
            }
        });

        //expandedDetailsに追加する内容
        const memo = document.createElement("div");
        memo.className = "RNG_badge-memo";
        memo.innerHTML = element.memo ? `${element.memo}` : `※作者のメモはありません。`;
        const earnCount=document.createElement("div");
        earnCount.className = "RNG_badge-earnCount";
        earnCount.innerHTML = `成立した回数 : ${badgeEarnCount[element.Id]}<span style="font-size:0.8rem"> / ${badgeEarnCount[0]}</span><br>成立した割合 : ${modifyPercent(badgeEarnCount[element.Id]/badgeEarnCount[0])}%`;
        const badgeRank=document.createElement("div");
        badgeRank.className = "RNG_badge-rank";

        const rankLabel = document.createElement("span");
        rankLabel.className = "RNG_badge-rankLabel";
        const levelText = document.createElement("span");
        levelText.innerHTML = `<span class="RNG_badge-rankIndicatorWrap RNG_${currentRank.Rarity}"><span class="RNG_badge-rankIndicator">★${currentRank.Rank}</span></span>　ランク:`;
        const rankRarity = document.createElement("span");
        rankRarity.className = `RNG_badge-rarity RNG_${currentRank.Rarity}`;
        rankRarity.style=`
            transform: translateY(2px);
        `
        const rankRarityText = document.createElement("span");
        rankRarityText.className = "RNG_badge-rarityText";
        rankRarityText.style=`
            font-size:1rem;
        `
        rankRarityText.textContent = currentRank.Rarity.toUpperCase();
        rankRarity.appendChild(rankRarityText);
        rankLabel.append(levelText, rankRarity);
        badgeRank.appendChild(rankLabel);
        const rankBreak = document.createElement("span");
        rankBreak.className = "RNG_badge-rankBreak";
        rankBreak.setAttribute("aria-hidden", "true");
        badgeRank.appendChild(rankBreak);

        if(Number.isFinite(currentRank.next)){
            const progress = Math.min(countWithinRank / currentRank.next, 1);
            const progressTrack = document.createElement("span");
            progressTrack.className = `RNG_badge-rankTrack RNG_${currentRank.Rarity}`;
            progressTrack.setAttribute("role", "progressbar");
            progressTrack.setAttribute("aria-label", `次のレベルまで`);
            progressTrack.setAttribute("aria-valuemin", "0");
            progressTrack.setAttribute("aria-valuemax", String(currentRank.next));
            progressTrack.setAttribute("aria-valuenow", String(countWithinRank));
            const progressFill = document.createElement("span");
            progressFill.className = "RNG_badge-rankProgress";
            progressFill.style.width = `${progress * 100}%`;
            const progressText = document.createElement("span");
            progressText.className = "RNG_badge-rankText";
            progressText.textContent = `${countWithinRank}/${currentRank.next}`;
            progressTrack.append(progressFill, progressText);
            const remainingText = document.createElement("span");
            remainingText.className = "RNG_badge-rankText";
            remainingText.innerHTML = `次のレベルまで ${currentRank.next - countWithinRank}回 
            <span style="font-size:0.8rem">
                (${badgeEarnCount[element.Id]}/${badgeEarnCount[element.Id]+currentRank.next - countWithinRank})
            </span>
            `;
            badgeRank.append(progressTrack, remainingText);
        }else{
            const maxRankText = document.createElement("span");
            maxRankText.className = "RNG_badge-rankText";
            maxRankText.textContent = "最高ランク";
            badgeRank.appendChild(maxRankText);
        }

        expandedDetails.append(memo,earnCount,badgeRank);
        badgeElement.append(left,right,expandedDetails);
        return badgeElement;
}






function modifyPercent(input){ //%補正関数
    let percent=Math.floor((input)*10000)/100;
    if(percent<0.1){
        if(percent<0.1)percent=Math.floor((input)*100*1000)/1000;
        if(percent<0.01)percent=Math.floor((input)*100*10000)/10000;
        if(percent<0.001)percent=Math.floor((input)*100*100000)/100000;
        if(percent<0.0001)percent=Math.floor((input)*100*1000000)/1000000;
        if(percent<0.00001)percent=Math.floor((input)*100*10000000)/10000000;
    }
    return percent;
}






let ratingDataPromise = null;

async function rating(EP){
    const target = Number(EP);
    if (!Number.isFinite(target)) return null;

    // CSVは初回だけ取得し、以降の呼び出しでは読み込み結果を再利用する。
    if (ratingDataPromise === null) {
        ratingDataPromise = Promise.all([
            fetch("./top100000EPs.csv"),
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
        {group: sampleGroups[0], firstRank: 100001,   lastRank: 1000000,   minEP: top1000000Border},
        {group: sampleGroups[1], firstRank: 1000001,  lastRank: 10000000,  minEP: top10000000Border},
        {group: sampleGroups[2], firstRank: 10000001, lastRank: 100000000, minEP: -Infinity}
    ];

    const band = rankBands.find(item => target >= item.minEP) || rankBands[rankBands.length - 1];
    const fraction = countAtLeast(band.group, target) / band.group.length;
    let rating = Math.round(band.firstRank + fraction * (band.lastRank - band.firstRank));
    if(EP==trashestEP){
        rating=100000001;
    }else{
        rating=Math.min(rating,100000000)
    }
    return rating;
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



async function numProceed(num, runType = "roll"){ //分析→役の表示まで一貫して行う関数
    await updateTotalEPBorders();
    const results = numAnalyze(num); //数字の分析！
    const EarnedBagdes = getEarnedBagdes(results);
    const isSimulation = runType === "simulate";
    const newBadgeIds = new Set(isSimulation ? [] : EarnedBagdes.filter(badge => !discoveredBadgeIds.has(badge.Id)).map(badge => badge.Id));
    const yetBadgeIds = new Set(isSimulation ? EarnedBagdes.filter(badge => !discoveredBadgeIds.has(badge.Id)).map(badge => badge.Id) : []);
    if(isSimulation){
        // シミュレート結果は図鑑の取得・NEW通知に反映しない。
    }else{
        newBadgeIds.forEach(id => pendingBadgeNewIds.add(id));//図鑑に新規登録する部分
        savePendingBadgeNewIds();

        EarnedBagdes.forEach(badge => {//図鑑登録とバッジの獲得回数を記録する部分
            discoveredBadgeIds.add(badge.Id);
            badgeEarnCount[badge.Id]++;
        });
        badgeEarnCount[0]++;
        saveBadgeEarnCount();

        try {
            localStorage.setItem(discoveredBadgeStorageKey, JSON.stringify([...discoveredBadgeIds]));
        } catch (error) {
            console.warn("役図鑑の発見状況を保存できませんでした。", error);
        }
    }
    renderBadgeCollection(collectionBadgeNewIds);
    const totalEP = calculateTotalEP(EarnedBagdes); //EPの計算
    const rarity = determineTotalEPRarity(totalEP); //レアリティの計算
    //EPDisplay.className = `RNG_`+rarity;
    EPDisplay.innerHTML = insertPeriod(totalEP)+`<span class="size_K">EP</span>`;
    displayBadges(EarnedBagdes, newBadgeIds, yetBadgeIds); //成立した役の表示

    numberRarityPanelAdjust(num,rarity);
    modifyNumberOfEarnedBadges(EarnedBagdes.length, isSimulation ? 0 : newBadgeIds.size);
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
            if(rank>100000){
                if(rank<100000001){
                    ratingDisplay.textContent = `上位${modifyPercent(rank/allNumbers)}%`;
                }else{
                    ratingDisplay.textContent = `最下位`;
                }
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
        

        if(num%10000==0){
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
    let top=-Infinity;
    let topnum=0;
    let bottom=Infinity;
    let bottomnum=0;
    let ep=0;
    let num=0;
    const target=document.getElementById("RNG_ratingCheckBox").value;
    for (let n=0 ; n<=1000000 ; n++){

        num=Math.floor(10000000 + Math.random() * 80000001)
        ep=calculateTotalEP(getEarnedBagdes(numAnalyze(num)))
        if(target<ep)exceeds++;
        if(ep>top){top=ep; topnum=num;}
        if(ep<bottom){bottom=ep; bottomnum=num;}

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
    console.log(`最上位は`);
    console.log(`${topnum} の　${top} EP`);
    console.log(`最下位は`);
    console.log(`${bottomnum} の　${bottom} EP`);
    
    consoleAvoid =0; //consoleに書き込むな！という命令(やっとかないとクラッシュする。)
})



//トップ100,000のデータ作成　※超絶時間がかかる。(ついでに下位1万も。)
let top100000=[];
let ep=0;
document.getElementById("RNG_top1000RatingInput").addEventListener("click",async()=>{
    consoleAvoid =1; //consoleに書き込むな！という命令(やっとかないとクラッシュする。)
    for (let n=0 ; n<=100000000 ; n++){

        ep=calculateTotalEP(getEarnedBagdes(numAnalyze(n)))
        top100000.push({number:n,EP:ep});
        trashestEP=Math.min(trashestEP,ep);
        if(n%10000==0){
            top100000.sort((x, y) =>y.EP - x.EP)
            top100000.splice(100000)
            number.value=n;
            numberRarityPanelAdjust(n,"none");
            await new Promise(function(resolve) {
                setTimeout(resolve, 1);
            });
        }
    }
    console.log("上位10万")
    console.log(top100000);
    console.log("最下位のEP")
    console.log(trashestEP);
    consoleAvoid =0; //consoleに書き込むな！という命令(やっとかないとクラッシュする。)
})

//トップ100,000のデータをcsvに移す処理
document.getElementById("RNG_top1000RatingSave").addEventListener("click",async()=>{
    await selectCsvFile(); //書き込むcsvファイル選択

    if (csvFileHandle === null) {
        alert("CSVファイルを選択してください。");
        return;
    }

    // オブジェクトを number,EP の2列に変換してCSVとして保存する。
    const rows = top100000.map(({number, EP}) => `${Number(number)},${Number(EP)}`);
    const writable = await csvFileHandle.createWritable();
    await writable.write(rows.join("\n"));
    await writable.close();

    console.log(`トップ${rows.length}件をCSVに保存しました。`);
})






//top100,000ボーダーは、1149016EPである。
//top1%ボーダーは、???EPと仮置きする。
//top10%ボーダーは、???EPと仮置きする。

//トップ1%と10%と100%のデータ作成　それぞれ10万個のランダムEPから抽選
let top1000000sample=[top1000000Border]; //1,001 ~ 1,000,000位 最後尾は100万位の推定EPを置く
let top10000000sample=[top10000000Border]; //1,000,001 ~ 10,000,000位 最後尾は1000位の推定EPを置く
let top100000000sample=[]; //10000001~最下位

document.getElementById("RNG_wholeRatingInput").addEventListener("click",async()=>{
    consoleAvoid =1; //consoleに書き込むな！という命令(やっとかないとクラッシュする。)
    const requireDatas=100000; //データの要求数
    let ep; //抽選されたEP
    let i=2; //埋まったデータ数
    for (let n=1 ; i<requireDatas*3 ; n++){

        ep=calculateTotalEP(getEarnedBagdes(numAnalyze(Math.floor(Math.random() * 100000001))))

        if(1149016>ep){//EPが10万位ボーダーより下ならば
            if(ep>top1000000Border){
                if(top1000000sample.length<requireDatas){
                    top1000000sample.push(ep);
                     i++;
                }
            }else if(ep>top10000000Border){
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
//1000行目が1,000,000位
//2000行目が10,000,000位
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


