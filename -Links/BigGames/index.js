const li_links_template=[
    createLinks("storagegame","保管庫式RNGdle","-Storage Games/保管庫式RNGdle/index.html"),
    createLinks("storagegame","？？？",""),
    createLinks("storagegame","？？？",""),
    createLinks("storagegame","？？？",""),
    createLinks("storagegame","？？？",""),
];

document.getElementById("linksHeader").innerHTML=
    linksTable("テンプレート",li_links_template,`
        保管庫BigGamesをまとめたリンク集です。まだ1つしかありませんが...<br>
        あまり増やしすぎると容量制限(1GB)に引っかかるかもなので多くても4~5個までかな。<lo>(作業量的にも。)</lo>
    `);