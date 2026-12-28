// Les 01
window.lessons.push(
{
id: "it-001",
category: "basic",
order: 1,
title: "Tellen van 1 tot 1000",
topic: "Getallen en uitspraak",
content: "",
questions: [
["Hoe zeg je 7 in het Italiaans?",["sei","sette","otto","nove"],1,"Sette betekent zeven."],
["Wat betekent venti?",["10","12","20","30"],2,"Venti betekent twintig."],
["Hoe zeg je 40?",["quaranta","cinquanta","trenta","sessanta"],0,"Quaranta is veertig."],
["Wat is 21 in het Italiaans?",["ventidue","ventuno","ventotto","trentuno"],1,"21 is ventuno."],
["Wat betekent cento?",["10","100","1000","200"],1,"Cento betekent honderd."],
["Hoe zeg je 50?",["sessanta","quaranta","cinquanta","settanta"],2,"Cinquanta betekent vijftig."],
["Wat is 18?",["diciotto","diciassette","diciannove","sedici"],0,"Diciotto betekent achttien."],
["Wat betekent mille?",["100","500","1000","10"],2,"Mille betekent duizend."],
["Hoe zeg je 28?",["ventuno","ventotto","trentotto","diciotto"],1,"28 is ventotto."],
["Wat is 300?",["duecento","trecento","quattrocento","cinquecento"],1,"Trecento betekent driehonderd."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik ben eenentwintig jaar oud.",answer:"Ho ventuno anni."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Ci sono cento persone.",answer:"Er zijn honderd mensen."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Vijftig.",answer:"Cinquanta."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Duecento.",answer:"Tweehonderd."}
]
}
);

// Les 01 – proefles voor het nieuwe lessysteem.
// De oude vragen en vertaalzinnen blijven beschikbaar voor de automatisch
// samengestelde Taalhavens en Brugwachtersproeven.
(function () {
    const lesson = window.lessons.find(l => l.id === "it-001");
    if (!lesson) return;
    const groups = [
        ["1–10", [
            ["uno","oe-no","1 – één"], ["due","doe-ee","2 – twee"],
            ["tre","tree","3 – drie"], ["quattro","kwat-tro","4 – vier"],
            ["cinque","tsjien-kwe","5 – vijf"], ["sei","sèj","6 – zes"],
            ["sette","set-te","7 – zeven"], ["otto","ot-to","8 – acht"],
            ["nove","no-ve","9 – negen"], ["dieci","djè-tsjie","10 – tien"]
        ]],
        ["11–20", [
            ["undici","oen-die-tsjie","11 – elf"], ["dodici","do-die-tsjie","12 – twaalf"],
            ["tredici","tree-die-tsjie","13 – dertien"], ["quattordici","kwat-tor-die-tsjie","14 – veertien"],
            ["quindici","kwien-die-tsjie","15 – vijftien"], ["sedici","sè-die-tsjie","16 – zestien"],
            ["diciassette","die-tsjas-set-te","17 – zeventien"], ["diciotto","die-tsjot-to","18 – achttien"],
            ["diciannove","die-tsjan-no-ve","19 – negentien"], ["venti","ven-tie","20 – twintig"]
        ]],
        ["Tientallen", [
            ["trenta","tren-ta","30 – dertig"], ["quaranta","kwa-ran-ta","40 – veertig"],
            ["cinquanta","tsjien-kwan-ta","50 – vijftig"], ["sessanta","ses-san-ta","60 – zestig"],
            ["settanta","set-tan-ta","70 – zeventig"], ["ottanta","ot-tan-ta","80 – tachtig"],
            ["novanta","no-van-ta","90 – negentig"]
        ]],
        ["Honderdtallen en duizend", [
            ["cento","tsjen-to","100 – honderd"], ["duecento","doe-ee-tsjen-to","200 – tweehonderd"],
            ["trecento","tree-tsjen-to","300 – driehonderd"], ["quattrocento","kwat-tro-tsjen-to","400 – vierhonderd"],
            ["cinquecento","tsjien-kwe-tsjen-to","500 – vijfhonderd"], ["seicento","sèj-tsjen-to","600 – zeshonderd"],
            ["settecento","set-te-tsjen-to","700 – zevenhonderd"], ["ottocento","ot-to-tsjen-to","800 – achthonderd"],
            ["novecento","no-ve-tsjen-to","900 – negenhonderd"], ["mille","mil-le","1000 – duizend"]
        ]]
    ];
    const grid = rows => '<div class="oe-theory-grid">' + rows.map(([it, sound, nl]) =>
        '<div class="word"><div class="italian">' + it + '</div><div class="ipa">' + sound +
        '</div><div class="translation">' + nl + '</div></div>').join("") + '</div>';
    lesson.content = `
      <p>Na deze les kun je Italiaanse getallen herkennen, zelf samenstellen en je leeftijd noemen.
      De uitspraak is een benadering in Nederlandse klanken. Lees de woorden hardop.</p>
      <h3>1. De basis: 1 tot en met 10</h3>${grid(groups[0][1])}
      <h3>2. Van 11 tot en met 20</h3>
      <p>Elf tot en met zestien leer je uit je hoofd. Bij 17, 18 en 19 herken je aan het einde
      sette, otto en nove. Let op de dubbele letters in diciassette en diciotto.</p>
      ${grid(groups[1][1])}
      <h3>3. Tientallen en eenheden combineren</h3>${grid(groups[2][1])}
      <div class="oe-theory-tip"><strong>De regel:</strong> schrijf het tiental en de eenheid aan elkaar.
      Anders dan in het Nederlands komt het tiental eerst: 35 = trenta + cinque = trentacinque.
      Bij uno en otto vervalt de laatste klinker van het tiental:
      venti + uno = ventuno; venti + otto = ventotto.
      Samengestelde getallen die eindigen op drie krijgen een accent op tré, bijvoorbeeld ventitré (23).</div>
      <ul><li>21 = ventuno (ven-toe-no)</li><li>28 = ventotto (ven-tot-to)</li>
      <li>35 = trentacinque (tren-ta-tsjien-kwe)</li><li>47 = quarantasette (kwa-ran-ta-set-te)</li>
      <li>68 = sessantotto (ses-san-tot-to)</li><li>99 = novantanove (no-van-ta-no-ve)</li></ul>
      <h3>4. Honderdtallen en duizend</h3>${grid(groups[3][1])}
      <p>Schrijf het honderdtal vóór de rest van het getal, ook als één woord:
      247 = duecento + quarantasette = duecentoquarantasette.
      Vóór ottanta vervalt de o van cento: 381 = trecentottantuno.
      999 = novecentonovantanove.</p>
      <h3>5. Getallen gebruiken in een zin</h3>
      <p>Voor leeftijd gebruik je in het Italiaans <strong>hebben</strong> in plaats van <strong>zijn</strong>.
      Ho = ik heb, hai = jij hebt, anni = jaren. Quanti = hoeveel. Io betekent ik en mag in deze zin worden weggelaten. Voor anni hoor je ook ventun anni; beide vormen zijn goed. De h in ho en hai spreek je niet uit.</p>
      ${grid([["ho","oo","ik heb"],["hai","ai","jij hebt"],["anni","an-nie","jaren"],["quanti","kwan-tie","hoeveel"],["persone","per-so-ne","mensen"]])}
      <div class="word"><b>Quanti anni hai?</b><div class="ipa">kwan-tie an-nie ai</div><div class="translation">Hoe oud ben je?</div></div>
      <div class="word"><b>Ho ventuno anni.</b><div class="ipa">oo ven-toe-no an-nie</div><div class="translation">Ik ben 21 jaar oud.</div></div>
      <div class="word"><b>Ci sono cento persone.</b><div class="ipa">tsjie so-no tsjen-to per-so-ne</div><div class="translation">Er zijn honderd mensen.</div></div>
      <p>Ci sono betekent hier 'er zijn'. In het voorbeeld komt eerst ci sono,
      daarna het getal en het zelfstandig naamwoord persone.</p>
      <div class="oe-theory-tip"><strong>Onthoud:</strong> getallen vormen één woord; bij leeftijd gebruik je ho of hai.
      Je oefent hierna eerst met uitleg, daarna volgt een aparte toets.</div>
    `;
    const choice = (id, prompt, options, correctIndex, explanation, type="choice") =>
        ({ id, type, prompt, options, correctIndex, explanation });
    const text = (id, type, prompt, accepted, explanation, direction) =>
        ({ id, type, prompt, accepted, explanation, direction });
    const order = (id, prompt, tokens, accepted, explanation) =>
        ({ id, type:"order", prompt, tokens, accepted, explanation });
    const match = (id, pairs) =>
        ({ id, type:"matching", prompt:"Koppel elk Italiaans getal aan het juiste cijfer.", pairs,
            explanation:"Herhaal de getallen hardop in het Italiaans." });
    lesson.engine = {
        practice: [
            choice("p1","Wat betekent quattro?",["6","2","4","5"],2,"Quattro betekent vier."),
            match("p2",[["uno","1"],["cinque","5"],["nove","9"],["dieci","10"]]),
            choice("p3","Hoe schrijf je 17?",["diciotto","diciassette","sedici","diciannove"],1,"Diciassette betekent zeventien."),
            text("p4","translation","Vertaal naar het Italiaans: twaalf.",["dodici"],"Dodici betekent twaalf.","Nederlands → Italiaans"),
            choice("p5","Welk getal is quaranta?",["40","30","50","60"],0,"Quaranta = veertig."),
            text("p6","fill","Vul de ontbrekende letters in: 21 = vent___",["uno"],"De i van venti valt weg vóór uno: ventuno."),
            text("p7","correction","Verbeter het woord voor 28: ventiotto.",["ventotto"],"Bij otto vervalt de i uit venti."),
            text("p8","translation","Wat betekent duecento?",["tweehonderd","200"],"Due + cento = tweehonderd.","Italiaans → Nederlands"),
            order("p9","Zet de woorden op volgorde: Ik ben 21 jaar oud.",["anni","Ho","ventuno"],["Ho ventuno anni"],"Voor leeftijd gebruik je ho (ik heb) + getal + anni."),
            text("p10","conjugation","Vul 'ik heb' in: ___ ventuno anni.",["ho"],"Ho betekent ik heb; de h is stil."),
            choice("p11","Quanti anni hai?\nJe bent twintig jaar. Kies je antwoord.",
                ["Ho dieci anni.","Ho venti anni.","Hai venti anni.","Ci sono venti persone."],1,
                "Ho venti anni betekent ik ben twintig jaar oud.","dialogue"),
            choice("p12","Hoe schrijf je 247?",["duecentoquarantasette","duecentosettantaquattro","quattrocentoventi","duecentoquaranta"],0,
                "200 + 47 = duecentoquarantasette.")
        ],
        exam: [
            choice("e1","Hoe schrijf je 7?",["sei","sette","otto","nove"],1,"Sette betekent zeven."),
            match("e2",[["tre","3"],["due","2"],["undici","11"],["diciannove","19"]]),
            text("e3","translation","Vertaal naar het Nederlands: otto.",["acht","8"],"Otto betekent acht.","Italiaans → Nederlands"),
            choice("e4","Wat betekent sedici?",["15","17","12","16"],3,"Sedici betekent zestien."),
            text("e5","translation","Vertaal naar het Italiaans: veertien.",["quattordici"],"Quattordici is veertien.","Nederlands → Italiaans"),
            choice("e6","Hoe schrijf je 50?",["sessanta","quaranta","cinquanta","settanta"],2,"Cinquanta betekent vijftig."),
            text("e7","correction","Verbeter het woord voor 68: sessantaotto.",["sessantotto"],"De a van sessanta valt weg vóór otto."),
            text("e8","translation","Schrijf 35 in het Italiaans.",["trentacinque"],"Trenta + cinque = trentacinque.","Nederlands → Italiaans"),
            choice("e9","Wat is de correcte spelling van 23?",["ventitre","ventitré","ventitrè","ventitreé"],1,"Samengestelde getallen op drie eindigen op -tré."),
            text("e10","fill","Vul de ontbrekende letters in: 300 = tre___",["cento"],"Tre + cento = trecento."),
            text("e11","translation","Vertaal naar het Nederlands: novecento.",["negenhonderd","900"],"Nove + cento = negenhonderd.","Italiaans → Nederlands"),
            choice("e12","Welk getal is mille?",["100","1000","900","10"],1,"Mille betekent duizend."),
            order("e13","Zet de woorden op volgorde: Er zijn honderd mensen.",["persone","sono","Ci","cento"],["Ci sono cento persone"],"Ci sono + getal + persone."),
            text("e14","conjugation","Vul 'jij hebt' in: Quanti anni ___?",["hai"],"Hai betekent jij hebt."),
            choice("e15","Quanti anni hai?\nJe bent 28 jaar. Kies je antwoord.",["Hai ventotto anni.","Ho ventuno anni.","Ho ventotto anni.","Ci sono ventotto persone."],2,
                "Ho ventotto anni betekent ik ben 28 jaar oud.","dialogue"),
            text("e16","fill","Ik ben 21 jaar oud.\nHo ___ anni.\nSchrijf alleen het getal 21 voluit in het Italiaans.",["ventuno","ventun"],"Vul alleen ventuno of ventun in. De zin wordt dan Ho ventuno anni of Ho ventun anni.","Nederlands → Italiaans"),
            text("e17","translation","Schrijf 999 in het Italiaans.",["novecentonovantanove"],"900 + 99 = novecentonovantanove.","Nederlands → Italiaans")
        ]
    };
    // Voor de samenvatting ook de aanvaardbare varianten van les 1 behouden.
    lesson.translations[0].accepted = ["Ho ventuno anni.", "Io ho ventuno anni.", "Ho ventun anni.", "Io ho ventun anni."];
    lesson.translations[1].accepted = ["Er zijn honderd mensen.", "Er zijn 100 mensen."];
    lesson.translations[3].accepted = ["Tweehonderd.", "200."];
})();
