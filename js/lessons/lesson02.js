// Les 02
window.lessons.push(
{
id: "it-002",
category: "basic",
order: 2,
title: "Jezelf voorstellen",
topic: "Begroeten, essere (zijn) en chiamarsi (heten)",
content: `
<h3>Jezelf én anderen voorstellen</h3>
<p>Met <strong>essere</strong> (zijn) vertel je wie iemand is of waar iemand vandaan komt. Met <strong>chiamarsi</strong> (heten) vertel je hoe iemand heet. Je gebruikt verschillende vormen voor ik, jij, hij, zij, wij en jullie.</p>
<h3>Essere – zijn</h3>
<div class="word">io sono – ie-o so-no – ik ben</div>
<div class="word">tu sei – toe sèj – jij bent</div>
<div class="word">lui è – loe-ie è – hij is</div>
<div class="word">lei è – lèj è – zij is</div>
<div class="word">noi siamo – noj sjà-mo – wij zijn</div>
<div class="word">voi siete – voj sjè-te – jullie zijn</div>
<div class="word">loro sono – lo-ro so-no – zij zijn</div>
<p><strong>Let op:</strong> è (is) krijgt een accent. E zonder accent betekent en. Sono betekent ik ben of zij zijn; het onderwerp en de rest van de zin vertellen welke betekenis bedoeld wordt.</p>
<h3>Chiamarsi – heten</h3>
<div class="word">io mi chiamo – ie-o mie kjà-mo – ik heet</div>
<div class="word">tu ti chiami – toe tie kjà-mie – jij heet</div>
<div class="word">lui si chiama – loe-ie sie kjà-ma – hij heet</div>
<div class="word">lei si chiama – lèj sie kjà-ma – zij heet</div>
<div class="word">noi ci chiamiamo – noj tsjie kja-mjà-mo – wij heten</div>
<div class="word">voi vi chiamate – voj vie kja-mà-te – jullie heten</div>
<div class="word">loro si chiamano – lo-ro sie kjà-ma-no – zij heten</div>
<p>Het korte woord vóór chiamarsi verandert mee: mi, ti, si, ci, vi, si. Laat het niet weg. Het persoonlijke voornaamwoord (io, tu, lui, lei, noi, voi, loro) kan vaak wel worden weggelaten, als duidelijk is wie bedoeld wordt.</p>
<h3>Afkomst en aanspreken</h3>
<p>Italiano betekent Italiaans (man), italiana Italiaans (vrouw), italiani Italiaans (mannen of gemengde groep) en italiane Italiaans (vrouwen). Olandese is Nederlands in het enkelvoud (man of vrouw); olandesi in het meervoud. Signore betekent meneer, signora mevrouw.</p>

<h3>Handige woorden</h3>
<div class="word">ciao – tsjau – hoi of dag</div>
<div class="word">buongiorno – bwoon-djor-no – goedemorgen</div>
<div class="word">buonasera – bwo-na-sè-ra – goedenavond</div>
<div class="word">arrivederci – ar-rie-ve-der-tsjie – tot ziens</div>
<div class="word">piacere – pja-tsjee-re – aangenaam</div>

<h3>Voorbeeldzinnen</h3>
<div class="word">
<b>Mi chiamo Marco.</b>
<div class="ipa">mie kjà-mo mar-ko</div>
<div class="translation">Ik heet Marco.</div>
</div>
<div class="word">
<b>Sono olandese.</b>
<div class="ipa">so-no o-lan-dee-ze</div>
<div class="translation">Ik ben Nederlands.</div>
</div>
<div class="word">
<b>Piacere di conoscerti.</b>
<div class="ipa">pja-tsjee-re die ko-no-sjer-tie</div>
<div class="translation">Leuk je te ontmoeten.</div>
</div>

<p>Vraag iemand naar zijn of haar naam met <strong>Come ti chiami?</strong> (Hoe heet je?). Met <strong>Lui si chiama Andrea</strong> stel je iemand anders voor. Je kunt ook een begroeting voor de vraag zetten: <strong>Ciao, come ti chiami?</strong> (Hoi, hoe heet je?).</p>
`,
questions: [
["Wat betekent sono?",["Ik ben","Jij bent","Hij is","Wij zijn"],0,"Sono betekent ik ben of zij zijn."],
["Wat betekent ciao?",["Dank je","Hoi of dag","Alsjeblieft","Tot morgen"],1,"Ciao is een informele begroeting."],
["Hoe zeg je 'jij bent'?",["io sono","tu sei","lei è","noi siamo"],1,"Tu sei betekent jij bent."],
["Wat betekent buongiorno?",["Goedenavond","Goedemorgen","Tot ziens","Aangenaam"],1,"Buongiorno betekent goedemorgen."],
["Hoe zeg je 'wij zijn'?",["voi siete","loro sono","noi siamo","tu sei"],2,"Noi siamo betekent wij zijn."],
["Wat betekent mi chiamo?",["Ik woon","Ik heet","Ik ben","Ik kom"],1,"Mi chiamo betekent ik heet."],
["Wat betekent piacere?",["Sorry","Dank je","Aangenaam","Dag"],2,"Piacere gebruik je bij een kennismaking."],
["Hoe zeg je 'hij is'?",["lui è","lei è","tu sei","io sono"],0,"Lui è betekent hij is."],
["Wat betekent arrivederci?",["Hallo","Tot ziens","Goedemorgen","Welkom"],1,"Arrivederci betekent tot ziens."],
["Hoe zeg je 'Ik ben Nederlands'?",["Sono italiano","Sono olandese","Mi chiamo","Tu sei olandese"],1,"Sono olandese betekent ik ben Nederlands."]
],
translations: [
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Ik heet Marco.",answer:"Mi chiamo Marco."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Sono olandese.",answer:"Ik ben Nederlands."},
{direction:"Nederlands → Italiaans",prompt:"Vertaal: Goedemorgen.",answer:"Buongiorno."},
{direction:"Italiaans → Nederlands",prompt:"Vertaal: Arrivederci.",answer:"Tot ziens."}
]
}
);
