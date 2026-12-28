/* Vijf cursussen, met expliciete vertaalparen en taalgebonden zinsbouw.
 * Alle lesplannen zijn lokaal. De bestaande engine maakt er gevarieerde
 * oefen- en toetsvragen van; alleen de gekozen cursus wordt opgebouwd.
 */
(function(root){
"use strict";
const E=root.OctunoLessons, N=E.normalize;
const langs=["de","fr","es","pt","sv"];
const names={de:"Duits",fr:"Frans",es:"Spaans",pt:"Portugees",sv:"Zweeds"};
const plans=[];
const contexts=new Map();
const context=(river,n,source)=>contexts.set(river+":"+n,table(source));
const esc=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
function table(source) {
    return source.trim().split(/\n+/).map(line=>{
        const cells=line.trim().split("|").map(x=>x.trim());
        if(cells.length!==6||cells.some(x=>!x))throw Error("Onvolledige meertalige lesregel: "+line);
        return cells;
    });
}
const key=(river,n,lang)=>lang+(river==="basic"?"-"+String(n).padStart(3,"0"):"-"+river+"-"+String(n).padStart(2,"0"));
function pronunciation(text,lang){
    // Uitspraaksteun, geen fonetisch woordenboek: de vaste klinker- en
    // medeklinkerpatronen worden in Nederlandse klanken weergegeven.
    const numberPron={
        de:["noel","ains","tsvai","drai","fier","fuunf","zeks","zie-ben","acht","noin","tseen","elf","tsveulf","drai-tseen","fier-tseen","fuunf-tseen","zech-tseen","ziep-tseen","acht-tseen","noin-tseen","tsvan-tsich"],
        fr:["zee-ro","un (neusklank)","deu","trwaa","ka-tr","sènk","sies","set","wiet","neuf","dies","onz","doez","trèz","ka-torz","kènz","sèz","dies-set","die-z-wiet","dies-neuf","vèn"],
        es:["thee-ro","oe-no","dos","tres","kwa-tro","thin-ko","seis","sjee-te","o-tsjo","nwee-be","djee-th","on-the","do-the","tre-the","ka-tor-the","kin-the","dje-thie-seis","dje-thie-sjee-te","dje-thie-o-tsjo","dje-thie-nwee-be","bein-te"],
        pt:["zee-roe","oem (neusklank)","doisj","treesj","kwa-troe","sien-koe","seisj","sè-te","oi-toe","nò-ve","desj","on-ze","do-ze","tre-ze","ka-tor-ze","kien-ze","de-za-seisj","de-za-sè-te","de-zoi-toe","de-za-nò-ve","vien-te"],
        sv:["noll","et","tvoo","tree","fuu-ra","fem","seks","sjuu","ot-ta","nie-oe","tie-oe","el-va","tolv","tret-ton","fjor-ton","fem-ton","seks-ton","sjut-ton","ar-ton","nit-ton","tsjuu-go"]
    };
    const numberSpell={
        de:"null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn zwanzig",
        fr:"zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf vingt",
        es:"cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte",
        pt:"zero um dois três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezasseis dezassete dezoito dezanove vinte",
        sv:"noll ett två tre fyra fem sex sju åtta nio tio elva tolv tretton fjorton femton sexton sjutton arton nitton tjugo"
    };
    const numberIndex=numberSpell[lang].split(" ").indexOf(text.toLowerCase());
    if(numberIndex>=0)return numberPron[lang][numberIndex];
    const dictionaries={
        de:{ich:"ich",auch:"auch",nicht:"nicht",und:"oent",sind:"zint",ist:"ist",wir:"wier",sie:"zie",wie:"wie",viel:"fiel",viele:"fie-le",was:"vas",wer:"veer",von:"fon",vor:"foor",wo:"voo",wird:"viert",ein:"ain",eine:"ai-ne",einen:"ai-nen",einem:"ai-nem",der:"deer",die:"die",das:"das",den:"deen",dem:"deem",sehr:"zeer",gut:"goet",guten:"goe-ten",haben:"haa-ben",hat:"hat",heute:"hoi-te",morgen:"mor-gen",deutsch:"doitsj",für:"fuur",bitte:"bit-te",tschüss:"tsjuus"},
        fr:{s:"s",m:"m",t:"t",n:"n",c:"s",l:"l",d:"d",qu:"k",je:"zje",j:"zj",tu:"tuu",il:"iel",elle:"el",nous:"noe",vous:"voe",ils:"iel",elles:"el",suis:"swie",es:"è",est:"è",sommes:"som",êtes:"èt",sont:"son",ai:"è",as:"a",a:"a",avons:"aa-von",avez:"aa-vee",ont:"on",un:"un (neusklank)",une:"uun",le:"le",la:"la",les:"lee",des:"dee",du:"duu",de:"de",et:"ee",ou:"oe",où:"oe",oui:"wie",non:"non (neusklank)",pas:"pa",plus:"pluu",très:"trè",bien:"bjèn",merci:"mer-sie",bonjour:"bon-zjoer",monsieur:"meu-sjeu",madame:"ma-dam",œuf:"uf",eau:"oo",heure:"eur",deux:"deu",trois:"trwaa",six:"sies",dix:"dies",huit:"wiet",sept:"set",quatre:"ka-tr",cinq:"sènk",veux:"veu",peux:"peu",peut:"peu",faut:"foo",vais:"vè",fait:"fè",fais:"fè","s'il":"siel",plaît:"plè",ici:"ie-sie"},
        es:{yo:"jo",llamo:"jaa-mo",llamas:"jaa-mas",llama:"jaa-ma",hoy:"oi",hay:"ai",muy:"moei",que:"ke",qué:"ke",quien:"kien",quién:"kien",hola:"oo-la",gracias:"gra-thias",es:"es",soy:"soi",eres:"ee-res",ser:"ser",estoy:"es-toi",está:"es-ta",tú:"toe",tu:"toe",él:"el",ella:"e-ja",y:"ie",o:"o",gusta:"goes-ta",bien:"bjen",buenos:"bwe-nos",buenas:"bwe-nas"},
        pt:{eu:"eu",tu:"toe",ele:"ee-le",ela:"è-la",nós:"nos",eles:"ee-les",elas:"è-las",sou:"soo",és:"ès",é:"è",somos:"soo-moes",são:"sãw",estou:"es-too",está:"es-ta",estamos:"es-ta-moes",estão:"es-tãw",não:"nãw",sim:"siem",um:"oem (neusklank)",uma:"oe-ma",dois:"doisj",três:"treesj",de:"de",do:"doe",da:"da",o:"oe",os:"oesj",a:"a",as:"asj",e:"ie",que:"ke",quê:"kee",com:"kom",hoje:"oo-zje",muito:"moein-toe",obrigado:"o-bri-ga-doe",obrigada:"o-bri-ga-da",olá:"o-la",por:"poer",favor:"fa-voor",bom:"bom",boa:"bo-a",dia:"dii-a"},
        sv:{jag:"jaag",du:"duu",han:"han",hon:"hoen",vi:"vie",ni:"nie",de:"dom",dem:"dom",det:"dee",den:"den",är:"èr",var:"vaar",och:"ok",att:"at",ett:"et",en:"en",inte:"in-te",har:"haar",ha:"haa",ska:"ska",kan:"kan",vill:"vil",måste:"mos-te",hej:"hej",tack:"tak",hur:"huur",vad:"vaa",varför:"vaar-feur",varsågod:"vaar-sjoo-good",gör:"jeur",går:"goor",bra:"braa",mycket:"muuk-et",själv:"sjèlv",sju:"sjuu",tjugo:"tsjuu-go",hundra:"hun-dra",tusen:"tuu-sen"}
    };
    function word(raw){
        let s=raw.toLowerCase();
        if(dictionaries[lang][s])return dictionaries[lang][s];
        if(lang==="de")return s.replace(/sch/g,"§").replace(/tsch/g,"tsj").replace(/ch/g,"ch").replace(/ei|ai/g,"ai").replace(/ie/g,"ie").replace(/eu|äu/g,"oi").replace(/ä/g,"è").replace(/ö/g,"eu").replace(/ü/g,"uu").replace(/ß/g,"ss").replace(/(^|-)sp/g,"$1sjp").replace(/(^|-)st/g,"$1sjt").replace(/w/g,"¤").replace(/z/g,"ts").replace(/j/g,"j").replace(/§/g,"sj").replace(/v(?=[aeiou])/g,"f").replace(/¤/g,"v");
        if(lang==="fr")return s.replace(/eaux?|au/g,"§").replace(/ou/g,"¤").replace(/oi/g,"wà").replace(/ph/g,"f").replace(/ch/g,"§§").replace(/gn/g,"ñ").replace(/qu/g,"k").replace(/ç/g,"s").replace(/c([eiéèêy])/g,"s$1").replace(/j/g,"ž").replace(/g([eiéèêy])/g,"ž$1").replace(/ž/g,"zj").replace(/§§/g,"sj").replace(/ñ/g,"nj").replace(/(?:ain|ein|in|im)(?=$|[^aeiouynm])/g,"èn").replace(/(?:an|en|am|em)(?=$|[^aeiouynm])/g,"an").replace(/(?:on|om)(?=$|[^aeiouynm])/g,"on").replace(/[éèê]/g,"è").replace(/er$|ez$/g,"ee").replace(/ent$/g,"").replace(/es?$|[tdsxz]$/g,"").replace(/u/g,"uu").replace(/¤/g,"oe").replace(/§/g,"oo").replace(/\bh/g,"");
        if(lang==="es")return s.replace(/ch/g,"§").replace(/ll/g,"¤").replace(/ñ/g,"ñ").replace(/qu([eiéí])/g,"k$1").replace(/gu([eiéí])/g,"g$1").replace(/g([eiéí])/g,"ğ$1").replace(/j/g,"ğ").replace(/c([eiéí])/g,"th$1").replace(/z/g,"th").replace(/c/g,"k").replace(/h/g,"").replace(/§/g,"tsj").replace(/ğ/g,"ch").replace(/¤/g,"j").replace(/ñ/g,"nj").replace(/v/g,"b").replace(/u/g,"oe").replace(/á/g,"aa").replace(/é/g,"ee").replace(/í/g,"ie").replace(/ó/g,"oo").replace(/ú/g,"oe");
        if(lang==="pt")return s.replace(/nh/g,"§").replace(/lh/g,"¤").replace(/ch/g,"sj").replace(/ão/g,"ãw").replace(/ões/g,"õisj").replace(/ç/g,"s").replace(/qu([eiéí])/g,"k$1").replace(/gu([eiéí])/g,"g$1").replace(/j/g,"ž").replace(/g([eiéí])/g,"ž$1").replace(/ž/g,"zj").replace(/c([eiéí])/g,"s$1").replace(/s$/g,"sj").replace(/o$/g,"oe").replace(/u/g,"oe").replace(/e$/g,"e").replace(/§/g,"nj").replace(/¤/g,"lj");
        return s.replace(/sj|skj|stj/g,"§").replace(/tj|kj/g,"tsj").replace(/sk([eiyäö])/g,"§$1").replace(/k([eiyäö])/g,"tsj$1").replace(/g([eiyäö])/g,"j$1").replace(/å/g,"oo").replace(/ä/g,"è").replace(/ö/g,"eu").replace(/u/g,"uu").replace(/y/g,"uu").replace(/§/g,"sj");
    }
    return text.split(/(\s+|[-'’.,!?;:])/).map(wordPart=>/\p{L}/u.test(wordPart)?word(wordPart):wordPart).join("");
}
function parseCell(cell){
    const focus=cell.match(/\[([^\[\]>]+)>([^\[\]>]+)\]/);
    const variants=cell.split("~");
    const text=variants.shift().replace(/\[([^\[\]>]+)>([^\[\]>]+)\]/g,"$1");
    return {text,alt:variants, ...(focus?{target:focus[1],wrong:focus[2],type:"conjugation"}:{})};
}
function row(cells,lang){
    const nl=parseCell(cells[0]),r=parseCell(cells[langs.indexOf(lang)+1]);
    // Expliciete varianten en gebruikelijke weglating/toevoeging van het
    // onderwerp bij Spaans en Europees Portugees, nooit bij vragen die
    // een vaste aanspreekvorm vergen.
    if(["es","pt"].includes(lang)){
        const subject=r.text.match(/^(Yo|Tú|Él|Ella|Nosotros|Nosotras|Ellos|Ellas|Eu|Tu|Ele|Ela|Nós|Eles|Elas)\s+(.+)/i);
        if(subject)r.alt.push(subject[2].replace(/^./,c=>c.toUpperCase()));
        else if(!/^[¿¡]|\?$/.test(r.text)&&/[.!]$/.test(r.text)){
            const map=lang==="es"?{ik:"Yo",jij:"Tú",je:"Tú",hij:"Él",zij:"",ze:"",wij:"Nosotros",we:"Nosotros"}:{ik:"Eu",jij:"Tu",je:"Tu",hij:"Ele",zij:"",ze:"",wij:"Nós",we:"Nós"};
            const first=map[N(nl.text).split(" ")[0]];
            if(first&&!/^no\b|^não\b/i.test(r.text))r.alt.push(first+" "+r.text[0].toLowerCase()+r.text.slice(1));
        }
    }
    return {...r,nl:nl.text,nlAlt:nl.alt,pron:pronunciation(r.text,lang)};
}
function manual(n,title,topic,rules,words,sentences){
    plans.push({river:"basic",n,title,topic,rules:rules.split("|"),words:table(words),sentences:table(sentences)});
}
function thematic(river,n,title,topic,note,words){
    const rows=table(words);
    if(rows.length!==12)throw Error(title+": verwacht 12 woordgroepen, kreeg "+rows.length);
    plans.push({river,n,title,topic,note,words:rows,theme:true});
}
const frameTable=source=>table(source);
const nounFrames=frameTable(`
Ik zoek @.|Ich [suche>suchen] @.|Je [cherche>cherches] @.|[Busco>Buscas] @.|[Procuro>Procuras] @.|Jag [letar>leta] efter @.
We hebben @ nodig.|Wir [brauchen>braucht] @.|Nous [avons>avez] besoin de @.|[Necesitamos>Necesitan] @.|[Precisamos>Precisam] de @.|Vi [behöver>behöva] @.
Heb je @?|[Hast>Hat] du @?|[As-tu>A-tu] @?|¿[Tienes>Tiene] @?|[Tens>Tem] @?|[Har>Ha] du @?
Hij vindt @.|Er [findet>finden] @.|Il [trouve>trouves] @.|[Encuentra>Encuentran] @.|[Encontra>Encontram] @.|Han [hittar>hitta] @.
Kunt u @ laten zien?|[Können>Kann] Sie @ zeigen?|[Pouvez-vous>Peux-vous] me montrer @?|¿[Puede>Puedes] mostrarme @?|[Pode>Podes] mostrar-me @?|[Kan>Kunna] ni visa @?
Ik zie @.|Ich [sehe>sehen] @.|Je [vois>voit] @.|[Veo>Ves] @.|[Vejo>Vês] @.|Jag [ser>se] @.
Waar vind ik @?|Wo [finde>findet] ich @?|Où est-ce que je [trouve>trouves] @?|¿Dónde [encuentro>encuentras] @?|Onde [encontro>encontras] @?|Var [hittar>hitta] jag @?
Zij heeft @ gevonden.|Sie [hat>haben] @ gefunden.|Elle [a>ont] trouvé @.|Ella [ha>han] encontrado @.|Ela [encontrou>encontraram] @.|Hon [har>ha] hittat @.
Bekijk @ eens.|[Sieh>Sehe] dir @ an.|[Regarde>Regardes] @.|[Mira>Miras] @.|[Vê>Vês] @.|[Titta>Tittar] på @.
Ik kan @ niet vinden.|Ich [kann>können] @ nicht finden.|Je ne [peux>peut] pas trouver @.|No [puedo>puede] encontrar @.|Não [consigo>consegues] encontrar @.|Jag [kan>kunna] inte hitta @.
We bekijken @.|Wir [sehen>seht] uns @ an.|Nous [regardons>regardez] @.|[Miramos>Miran] @.|[Vemos>Veem] @.|Vi [tittar>titta] på @.
We kennen @.|Wir [kennen>kennt] @.|Nous [connaissons>connaissez] @.|[Conocemos>Conocen] @.|[Conhecemos>Conhecem] @.|Vi [känner>känna] till @.
`);
const actionFrames=frameTable(`
Ik wil @.|Ich [möchte>möchten] @.|Je [veux>veut] @.|[Quiero>Quiere] @.|[Quero>Quer] @.|Jag [vill>vilja] @.
Hij kan @.|Er [kann>können] @.|Il [peut>peux] @.|Él [puede>puedes] @.|Ele [pode>podes] @.|Han [kan>kunna] @.
Moeten we @?|[Müssen>Muss] wir @?|Est-ce que nous [devons>devez] @?|¿[Tenemos>Tienen] que @?|[Temos>Têm] de @?|[Måste>Måst] vi @?
Zij wil graag @.|Sie [möchte>möchtest] @.|Elle [a>ont] envie de @.|Ella [quiere>quieres] @.|Ela [gostaria>gostariam] de @.|Hon [vill>vilja] gärna @.
Ik ga morgen @.|Ich [werde>wird] morgen @.|Demain, je [vais>va] @.|Mañana [voy>va] a @.|Amanhã [vou>vai] @.|I morgon [ska>skulle] jag @.
Kun je @?|[Kannst>Kann] du @?|Est-ce que tu [peux>peut] @?|¿[Puedes>Puede] @?|[Podes>Pode] @?|[Kan>Kunna] du @?
We proberen te @.|Wir [versuchen>versucht], @.|Nous [essayons>essayez] de @.|[Intentamos>Intentan] @.|[Tentamos>Tentam] @.|Vi [försöker>försöka] @.
Ik moet @.|Ich [muss>müssen] @.|Je [dois>doit] @.|[Tengo>Tiene] que @.|[Tenho>Tem] de @.|Jag [måste>måst] @.
Zij zijn van plan om te @.|Sie [haben>hat] vor, @.|Ils [prévoient>prévoit] de @.|[Piensan>Piensa] @.|[Tencionam>Tenciona] @.|De [planerar>planera] att @.
Ik kon @.|Ich [konnte>konnten] @.|Je [pouvais>pouvait] @.|[Podía>Podías] @.|[Podia>Podias] @.|Jag [kunde>kunna] @.
Hij wilde @.|Er [wollte>wolltest] @.|Il [voulait>voulais] @.|Él [quería>querías] @.|Ele [queria>querias] @.|Han [ville>vilja] @.
We gaan @.|Wir [werden>wird] @.|Nous [allons>allez] @.|[Vamos>Van] a @.|[Vamos>Vão] @.|Vi [ska>skulle] @.
`);
// German infinitive-before-comma constructions "versuchen/vorhaben" demand zu;
// use only frames with bare infinitive for DE; other languages can use them.
const nounSafe=[0,2,3,4,5,6,7,8,9,10]; // "besoin de" would contract with some articles
const actionSafe=[0,1,2,3,4,5,7,9,10,11];
const persons=["i","he","we","she","i","you","we","i","they","i","he","we"];
function inflection(chunk,j,frame){
    const who=persons[frame];
    if(j===1){const pro={i:"mich",you:"dich",he:"sich",she:"sich",we:"uns",they:"sich"}[who];
        // Reflexive pronoun's case: dative in sich etwas anhören.
        return chunk.replace(/\bsich\b/g,chunk.includes("anhören")?({i:"mir",you:"dir",he:"sich",she:"sich",we:"uns",they:"sich"}[who]):pro);
    }
    if(j===2){const pro={i:"me",you:"te",he:"se",she:"se",we:"nous",they:"se"}[who];
        return chunk.replace(/^s'(.*)/,(_,rest)=>["me","te","se"].includes(pro)?pro[0]+"'"+rest:pro+" "+rest).replace(/^se /,pro+" ");
    }
    if(j===3||j===4){const pro={i:"me",you:"te",he:"se",she:"se",we:"nos",they:"se"}[who];
        return j===3?chunk.replace(/^(\S+?)(?:se)(?= |$)/,(m,stem)=>/(?:ar|er|ir)$/.test(stem)?stem+pro:m):chunk.replace(/-se(?= |$)/g,"-"+pro);
    }
    if(j===5){const pro={i:"mig",you:"dig",he:"sig",she:"sig",we:"oss",they:"sig"}[who];
        return chunk.replace(/\bsig\b/g,pro).replace(/\bsin tur\b/g,who==="i"?"min tur":who==="you"?"din tur":who==="we"?"vår tur":"sin tur");
    }
    return chunk;
}
const rules={
de:{noun:"In een gewone Duitse zin staat de vervoegde persoonsvorm op de tweede zinsplaats: Ich suche …, Wo finde ich …? Bij een directe vraag staat hij vooraan: Hast du …? De zelfstandige naamwoorden hieronder zijn woordgroepen in de accusatief (lijdend voorwerp), bijvoorbeeld den/einen bij mannelijke woorden; vrouwelijke, onzijdige en meervoudsvormen behouden hun lidwoord.",action:"Na een modaal werkwoord (ich möchte, du kannst, er muss, wir müssen) staat de infinitief achteraan. Bij een vraag staat de vervoegde vorm vooraan. Met werden + infinitief maak je een toekomstzin. In de verleden tijd: konnte en wollte, gevolgd door de infinitief.",pron:"ch klinkt na i/e zachter dan de Nederlandse ch; sch = sj, z = ts, ei = ai, eu = oi, ö/ü verschillen van o/u. Hoofdletters bij zelfstandige naamwoorden blijven belangrijk."},
fr:{noun:"In Franse zinnen staat het onderwerp meestal vóór het werkwoord (je cherche, il trouve, nous regardons). In een beleefde vraag kun je inversie gebruiken: Pouvez-vous…? De lidwoorden le, la, l’ en les horen bij het woord; leer het geslacht tegelijk mee. In de ontkenning omsluiten ne … pas het vervoegde werkwoord.",action:"Na je veux, il peut, je dois en nous devons volgt de infinitief. Bij aller + infinitief gaat het om een plan: je vais… . De verleden vormen pouvais en voulait verwijzen naar een mogelijkheid of wens in het verleden, zonder te zeggen dat die is uitgevoerd.",pron:"Veel laatste medeklinkers zijn stil; ou = oe en u = uu. De neusklanken an/en, on en in hebben geen los uitgesproken n; liaison en klemtoon hangen af van de woordgroep."},
es:{noun:"In het Spaans bepaalt de vervoegde vorm wie iets doet: busco (ik zoek), buscas (jij zoekt), encuentra (hij/zij vindt). Een onderwerp mag vaak weg. El/la zijn enkelvoudige lidwoorden, los/las meervoud. Bij vragen staan ¿ en ? om de vraag. De ontkenning no staat vóór het werkwoord.",action:"Na querer, poder en tener que staat de infinitief: quiero…, puede…, tengo que… . Een plan maak je met ir a + infinitief: voy a… . Podía en quería zijn vormen van de imperfecto, voor een vroegere mogelijkheid of wens. Het onderwerp is in de vervoeging vaak al duidelijk.",pron:"In Spanje klinkt z en c vóór e/i ongeveer als Engelse th; j en g vóór e/i als een stevige ch. H is stil. Ll klinkt hier ongeveer als j; de regionale uitspraak kan verschillen."},
pt:{noun:"In Europees Portugees staat de werkwoordsvorm bij het onderwerp: procuro (ik zoek), procuras (jij zoekt), encontra (hij/zij vindt). Het onderwerp kan vaak weg. O/a/os/as zijn de bepaalde lidwoorden. Não staat vóór de persoonsvorm. Gebruik pode voor een beleefde vraag; tu-vorm: podes.",action:"Na quero, posso en tenho de volgt de infinitief: quero…, pode…, tenho de… . Ir + infinitief drukt een plan uit: vou… . Podia en queria verwijzen naar een vroegere mogelijkheid of wens. In Portugal gebruik je tu informeel en een derdepersoonsvorm beleefd.",pron:"In Europees Portugees worden onbeklemtoonde klinkers vaak sterk verkort; eind-o klinkt ongeveer als oe. Nh = nj, lh = lj. Ão en õe zijn neusklanken; de s aan het woordeinde klinkt vaak als sj."},
sv:{noun:"In een Zweedse hoofdzin staat de persoonsvorm op de tweede zinsplaats; bij een ja/nee-vraag vooraan: Har du…? De vorm is gelijk voor alle personen: jag hittar, han hittar. Een onbepaald woord krijgt en of ett, bepaald vaak een uitgang: en bok → boken. Inte staat doorgaans na de persoonsvorm.",action:"Na vill, kan, ska en måste volgt de infinitief zonder att: jag vill…, han kan…, vi måste… . De vorm verandert niet met de persoon. Kunde en ville zijn verleden vormen. In I morgon ska jag… staat ska direct na de tijdsbepaling (V2).",pron:"Å klinkt ongeveer als oo, ä als è, ö als eu. Sj/skj en zachte sk hebben een eigen Zweedse klank; tj en zachte k klinken ongeveer als tsj. Klemtoon, klinkerlengte en toonaccent zijn niet volledig in Nederlandse letters weer te geven."}
};
const humanNouns=new Set(["de monteur","de verpleegkundige","de leraar","de chauffeur","de winkelmedewerker","de collega","de leidinggevende","de klant","de leverancier","de gids","de vriend","de vriendin","de trainer","de winnaar"]);
function spanishPersonal(cell,item){
    if(!humanNouns.has(item[0].split("~")[0]))return cell;
    return cell.replace(/^el /,"al ").replace(/^(la |los |las |un |una )/,"a $1");
}
function getWord(x,lang){
    const w=row(x,lang);
    if(lang==="de"&&/^(den|einen) /i.test(w.text)){
        let [article,...rest]=w.text.split(" ");
        const weak={Kollegen:"Kollege",Kunden:"Kunde",Namen:"Name",Vorgesetzten:"Vorgesetzte",Lieferanten:"Lieferant"};
        rest[rest.length-1]=weak[rest[rest.length-1]]||rest[rest.length-1];
        if(rest.length>1&&/^[a-zäöüß].*en$/.test(rest[0]))
            rest[0]=rest[0].replace(/en$/,article.toLowerCase()==="den"?"e":"er");
        w.alt.push((article.toLowerCase()==="den"?"der":"ein")+" "+rest.join(" "));
    }
    return w;
}
function makeTheme(p,lang){
    const nouns=p.words.slice(0,6),actions=p.words.slice(6);
    // Verschillende frames per thema; steeds zes concrete objecten en zes
    // handelingen. De voorbeelden hebben een eigen leerdoel en context.
    const rotation=(p.n*3+["holiday","work","leisure"].indexOf(p.river)*2);
    const make=(bank,safe,items,offset)=>items.map((item,i)=>{
        const id=safe[(rotation+i+offset)%safe.length];
        return bank[id].map((cell,j)=>{
            const chunks=item[j].split("~");
            const use=chunk=>bank===actionFrames?inflection(chunk,j,id):j===3?spanishPersonal(chunk,item):chunk;
            const main=cell.replace("@",use(chunks[0]));
            const extra=chunks.slice(1).map(chunk=>cell.replace("@",use(chunk)).replace(/\[([^\[\]>]+)>[^\[\]>]+\]/g,"$1"));
            return [main,...extra].join("~");
        });
    });
    let samples=[...make(nounFrames,nounSafe,nouns,0),...make(actionFrames,actionSafe,actions,2)];
    // Extra, andere zinnen voor toets en herhaling.
    samples.push(...make(actionFrames,actionSafe,[actions[1],actions[4]],7));
    const contextual=contexts.get(p.river+":"+p.n);
    if(!contextual||contextual.length<2)throw Error("Geen praktijksituatie: "+p.title);
    samples.push(...contextual);
    return {words:p.words.map(x=>getWord(x,lang)),examples:samples.map(x=>row(x,lang)),
        rule:(p.n%3===0?rules[lang].action+" "+rules[lang].noun:rules[lang].noun+" "+rules[lang].action)+" In dit onderwerp: "+row(contextual[0],lang).text+" = "+row(contextual[0],lang).nl+" "+row(contextual[1],lang).text+" = "+row(contextual[1],lang).nl,tip:p.note+" "+rules[lang].pron};
}
function build(lang){
    const list=[];
    for(const p of plans){
        const id=key(p.river,p.n,lang);
        const plan=p.theme?makeTheme(p,lang):{words:p.words.map(x=>getWord(x,lang)),examples:p.sentences.map(x=>row(x,lang)),rule:p.rules[langs.indexOf(lang)],tip:rules[lang].pron};
        if(p.river==="basic"&&p.n===1){
            const values=[...Array.from({length:21},(_,i)=>i),21,30,40,50,60,70,80,90,100,200,500,1000,32,81];
            if(values.length!==plan.words.length)throw Error("Getallenlijst onvolledig");
            plan.words.forEach((r,i)=>{r.number=values[i];r.nlAlt.push(String(values[i]));});
        }
        const focus=plan.examples.filter(r=>r.target);
        for(const f of focus){
            if(!f.text.split(/\s+/).some(t=>N(t)===N(f.target)))throw Error(id+": niet gevonden invulwoord "+f.target+" in "+f.text);
            if(N(f.target)===N(f.wrong))throw Error(id+": identieke grammatica-afleider "+f.target);
        }
        if(plan.words.length<10||plan.examples.length<10||focus.length<4||!plan.rule)throw Error(id+": te weinig lesstof ("+plan.words.length+", "+plan.examples.length+", "+focus.length+")");
        const item={id,order:p.n,category:p.river,language:lang,languageName:names[lang],title:p.title,topic:p.topic,
            content:"<h3>"+esc(p.title)+"</h3><p>"+esc(plan.rule)+"</p><h3>In de praktijk</h3><p>"+esc(plan.tip)+"</p>"};
        E.buildFromPlan(item,{words:plan.words,examples:plan.examples,focus,rule:plan.rule},{words:[],examples:[],focus:[]});
        list.push(item);
    }
    return list;
}
root.OctunoMultilingual={manual,thematic,context,build,plans,key,pronunciation,langs,names};
})(window);
