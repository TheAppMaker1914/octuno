/* OCTUNO — Engelse Basisrivier, eerste blok.
 * Eigen leerstof voor Nederlandse beginners. Britse uitspraakbenadering;
 * gangbare Amerikaanse schrijfwijzen en contracties worden waar relevant
 * als geldige varianten vermeld. De lesengine is dezelfde voor elke taal.
 */
(function(root){
    "use strict";
    const R=(text,pron,nl,alt=[],nlAlt=[])=>({text,pron,nl,alt,nlAlt});
    const number=(text,pron,nl,cijfer,alt=[])=>R(text,pron,nl,alt,[String(cijfer),...(nl==="één"?["een"]:[])]);
    const focus=(row,target,wrong,type="fill",typoReject=[],accepted=[])=>({...row,target,wrong,type,typoReject,accepted});
    const countWords=[
        number("zero","zie-ro","nul",0),number("one","wan","één",1),number("two","toe","twee",2),
        number("three","thrie","drie",3),number("four","foor","vier",4),number("five","faiv","vijf",5),
        number("six","siks","zes",6),number("seven","sev-vun","zeven",7),number("eight","eet","acht",8),
        number("nine","nain","negen",9),number("ten","ten","tien",10),number("eleven","ie-lev-vun","elf",11),
        number("twelve","twelv","twaalf",12),number("thirteen","thur-tien","dertien",13),number("fourteen","foor-tien","veertien",14),
        number("fifteen","fif-tien","vijftien",15),number("sixteen","siks-tien","zestien",16),
        number("seventeen","sev-vun-tien","zeventien",17),number("eighteen","ee-tien","achttien",18),
        number("nineteen","nain-tien","negentien",19),number("twenty","twen-tie","twintig",20),
        number("thirty","thur-tie","dertig",30),number("forty","foor-tie","veertig",40),
        number("fifty","fif-tie","vijftig",50),number("sixty","siks-tie","zestig",60),
        number("seventy","sev-vun-tie","zeventig",70),number("eighty","ee-tie","tachtig",80),
        number("ninety","nain-tie","negentig",90),number("one hundred","wan hun-drud","honderd",100,["a hundred"]),
        number("one thousand","wan thau-zund","duizend",1000,["a thousand"]),
        number("twenty-one","twen-tie wan","eenentwintig",21,["twenty one"]),
        number("thirty-five","thur-tie faiv","vijfendertig",35,["thirty five"]),
        number("forty-two","foor-tie toe","tweeënveertig",42,["forty two"]),
        number("ninety-nine","nain-tie nain","negenennegentig",99,["ninety nine"]),
        number("two hundred and fifty","toe hun-drud end fif-tie","tweehonderdvijftig",250,["two hundred fifty"]),
        number("three hundred","thrie hun-drud","driehonderd",300),
        number("four hundred and twenty","foor hun-drud end twen-tie","vierhonderdtwintig",420,["four hundred twenty"]),
        number("seven hundred","sev-vun hun-drud","zevenhonderd",700),
        number("nine hundred and ninety-nine","nain hun-drud end nain-tie nain","negenhonderdnegenennegentig",999,["nine hundred ninety-nine","nine hundred and ninety nine","nine hundred ninety nine"])
    ];
    const c=[
        R("I am twenty-one years old.","ai em twen-tie wan jierz oold","Ik ben eenentwintig jaar oud.",["I'm twenty-one years old.","I am twenty-one.","I'm twenty-one."],["Ik ben 21 jaar oud.","Ik ben eenentwintig.","Ik ben 21."]),
        R("I have three books.","ai hev thrie boeks","Ik heb drie boeken.",[],["Ik heb 3 boeken."]),
        R("There are twelve people.","dhèr aar twelv pie-pul","Er zijn twaalf mensen.",[],["Er zijn 12 mensen."]),
        R("It costs forty pounds.","it kosts foor-tie paundz","Het kost veertig pond.",[],["Het kost 40 pond."]),
        R("I am eighteen years old.","ai em ee-tien jierz oold","Ik ben achttien jaar oud.",["I'm eighteen years old.","I am eighteen.","I'm eighteen."],["Ik ben 18 jaar oud.","Ik ben achttien.","Ik ben 18."]),
        R("There are seven chairs.","dhèr aar sev-vun tsjèrz","Er zijn zeven stoelen.",[],["Er zijn 7 stoelen."]),
        R("I have fifteen tickets.","ai hev fif-tien tik-kits","Ik heb vijftien kaartjes.",[],["Ik heb 15 kaartjes."]),
        R("It costs fifty pounds.","it kosts fif-tie paundz","Het kost vijftig pond.",[],["Het kost 50 pond."]),
        R("How many books?","hau men-nie boeks","Hoeveel boeken?"),
        R("How old are you?","hau oold aar joe","Hoe oud ben je?",[],["Hoe oud ben jij?"]),
        R("I have two hundred pounds.","ai hev toe hun-drud paundz","Ik heb tweehonderd pond.",[],["Ik heb 200 pond."]),
        R("There are twenty people.","dhèr aar twen-tie pie-pul","Er zijn twintig mensen.",[],["Er zijn 20 mensen."]),
        R("It costs ninety pounds.","it kosts nain-tie paundz","Het kost negentig pond.",[],["Het kost 90 pond."]),
        R("I have six tickets.","ai hev siks tik-kits","Ik heb zes kaartjes.",[],["Ik heb 6 kaartjes."]),
        R("There are one hundred chairs.","dhèr aar wan hun-drud tsjèrz","Er zijn honderd stoelen.",["There are a hundred chairs."],["Er zijn 100 stoelen."]),
        R("I am thirty-five years old.","ai em thur-tie faiv jierz oold","Ik ben vijfendertig jaar oud.",["I'm thirty-five years old.","I am thirty-five.","I'm thirty-five."],["Ik ben 35 jaar oud.","Ik ben vijfendertig.","Ik ben 35."]),
        R("It costs one thousand pounds.","it kosts wan thau-zund paundz","Het kost duizend pond.",["It costs a thousand pounds."],["Het kost 1000 pond."]),
        R("There are eleven books.","dhèr aar ie-lev-vun boeks","Er zijn elf boeken.",[],["Er zijn 11 boeken."])
    ];
    const greetingsWords=[
        R("hello","he-loo","hallo",[],["hoi","dag"]),R("hi","hai","hoi",[],["hallo"]),
        R("good morning","goed moor-ning","goedemorgen",[],["goeiemorgen"]),
        R("good afternoon","goed af-tur-noen","goedemiddag",[],["goeiemiddag"]),
        R("good evening","goed iev-ning","goedenavond",[],["goeieavond"]),
        R("good night","goed nait","welterusten",[],["goedenacht"]),
        R("goodbye","goed-bai","tot ziens",["good bye"],["dag","doei"]),
        R("see you later","sie joe lee-tur","tot later",[],["tot straks","tot ziens"]),
        R("please","pliez","alsjeblieft",[],["alstublieft"]),
        R("thank you","thenk joe","bedankt",["thanks"],["dank je","dankjewel","dank u"]),
        R("you're welcome","joor wel-kum","graag gedaan",["you are welcome"]),
        R("sorry","sor-rie","sorry",[],["het spijt me"]),
        R("nice to meet you","nais toe miet joe","aangenaam",[],["leuk je te ontmoeten","aangenaam kennis te maken"]),
        R("my name","mai neem","mijn naam"),R("your name","joor neem","jouw naam",[],["je naam","uw naam"]),
        R("his name","his neem","zijn naam"),R("her name","hur neem","haar naam"),
        R("fine","fain","prima",[],["goed"]),R("from","from","uit",[],["van"]),
        R("the Netherlands","dhu nedh-ur-lundz","Nederland")
    ];
    const g=[
        R("My name is Emma.","mai neem iz em-ma","Ik heet Emma.",["I'm Emma.","I am Emma.","I am called Emma.","I'm called Emma."],["Mijn naam is Emma."]),
        R("What is your name?","wot iz joor neem","Hoe heet je?",["What's your name?","What is your name?"],["Hoe heet jij?","Wat is je naam?","Wat is jouw naam?"]),
        R("His name is David.","his neem iz dee-vid","Hij heet David.",["He is called David.","He's called David."],["Zijn naam is David."]),
        R("Her name is Anna.","hur neem iz an-na","Zij heet Anna.",["She is called Anna.","She's called Anna."],["Haar naam is Anna.","Ze heet Anna."]),
        R("Hello, I am Thomas.","he-loo ai em tom-us","Hallo, ik ben Thomas.",["Hello, I'm Thomas.","Hi, I am Thomas.","Hi, I'm Thomas."],["Hoi, ik ben Thomas."]),
        R("Nice to meet you, Sara.","nais toe miet joe saa-ra","Leuk je te ontmoeten, Sara.",["Pleased to meet you, Sara."],["Aangenaam, Sara."]),
        R("Where are you from?","wèr aar joe from","Waar kom je vandaan?",[],["Waar kom jij vandaan?"]),
        R("I am from the Netherlands.","ai em from dhu nedh-ur-lundz","Ik kom uit Nederland.",["I'm from the Netherlands."],["Ik ben afkomstig uit Nederland."]),
        R("He is from England.","hie iz from ing-glund","Hij komt uit Engeland.",["He's from England."]),
        R("She is from London.","sjie iz from lun-dun","Zij komt uit Londen.",["She's from London."],["Ze komt uit Londen."]),
        R("How are you?","hau aar joe","Hoe gaat het met je?",[],["Hoe gaat het?","Hoe gaat het met jou?","Hoe gaat het met u?"]),
        R("I am fine, thank you.","ai em fain thenk joe","Het gaat goed, bedankt.",["I'm fine, thank you.","I'm fine, thanks.","I am fine, thanks."],["Ik ben in orde, bedankt.","Het gaat prima, bedankt."]),
        R("Good morning, Mr Smith.","goed moor-ning mis-tur smith","Goedemorgen, meneer Smith.",[],["Goeiemorgen, meneer Smith.","Goedemorgen mijnheer Smith."]),
        R("Good evening, Mrs Jones.","goed iev-ning mis-iz dzjoonz","Goedenavond, mevrouw Jones."),
        R("See you tomorrow.","sie joe tu-mo-roo","Tot morgen.",["See you tomorrow!"]),
        R("Her name is Sophie.","hur neem iz soo-fie","Zij heet Sophie.",["She is called Sophie.","She's called Sophie."],["Haar naam is Sophie.","Ze heet Sophie."]),
        R("Thank you very much.","thenk joe ve-rie mutsj","Heel erg bedankt.",["Thanks very much.","Thank you so much."],["Hartelijk bedankt.","Heel erg dank je wel."]),
        R("We are from England.","wie aar from ing-glund","Wij komen uit Engeland.",["We're from England."],["We komen uit Engeland."])
    ];
    const beWords=[
        R("I am","ai em","ik ben",["I'm"]),R("you are","joe aar","jij bent",["you're"],["je bent","u bent","jullie zijn"]),
        R("he is","hie iz","hij is",["he's"]),R("she is","sjie iz","zij is",["she's"],["ze is"]),
        R("it is","it iz","het is",["it's"]),R("we are","wie aar","wij zijn",["we're"],["we zijn"]),
        R("they are","dhee aar","zij zijn",["they're"],["ze zijn"]),
        R("I am not","ai em not","ik ben niet",["I'm not"]),R("he is not","hie iz not","hij is niet",["he isn't","he's not"]),
        R("we are not","wie aar not","wij zijn niet",["we aren't","we're not"],["we zijn niet"]),
        R("happy","hep-pie","blij",[],["gelukkig"]),R("tired","tai-urd","moe",[],["vermoeid"]),
        R("ready","red-die","klaar",[],["gereed"]),R("at home","et hoom","thuis"),
        R("late","leet","laat",[],["te laat"]),R("here","hier","hier"),R("cold","koold","koud"),
        R("hungry","hun-grie","hongerig",[],["honger hebben"]),R("busy","biz-zie","druk")
    ];
    const b=[
        R("I am tired.","ai em tai-urd","Ik ben moe.",["I'm tired."],["Ik ben vermoeid."]),
        R("You are ready.","joe aar red-die","Jij bent klaar.",["You're ready."],["Je bent klaar."]),
        R("He is happy.","hie iz hep-pie","Hij is blij.",["He's happy."],["Hij is gelukkig."]),
        R("She is at home.","sjie iz et hoom","Zij is thuis.",["She's at home.","She is home.","She's home."],["Ze is thuis."]),
        R("It is cold.","it iz koold","Het is koud.",["It's cold."]),
        R("We are late.","wie aar leet","Wij zijn te laat.",["We're late."],["We zijn te laat.","Wij zijn laat."]),
        R("They are here.","dhee aar hier","Zij zijn hier.",["They're here."],["Ze zijn hier."]),
        R("I am not hungry.","ai em not hun-grie","Ik heb geen honger.",["I'm not hungry."],["Ik ben niet hongerig."]),
        R("She is not tired.","sjie iz not tai-urd","Zij is niet moe.",["She's not tired.","She isn't tired."],["Ze is niet moe."]),
        R("Are you happy?","aar joe hep-pie","Ben je blij?",[],["Ben jij blij?","Ben je gelukkig?","Ben jij gelukkig?"]),
        R("Is he ready?","iz hie red-die","Is hij klaar?",[],["Is hij gereed?"]),
        R("Are they at home?","aar dhee et hoom","Zijn zij thuis?",["Are they home?"],["Zijn ze thuis?"]),
        R("We are not busy.","wie aar not biz-zie","Wij hebben het niet druk.",["We're not busy.","We aren't busy."],["We hebben het niet druk.","Wij zijn niet druk."]),
        R("It is not cold.","it iz not koold","Het is niet koud.",["It's not cold.","It isn't cold."]),
        R("Am I late?","em ai leet","Ben ik te laat?",[],["Ben ik laat?"]),
        R("You are not alone.","joe aar not u-loon","Jij bent niet alleen.",["You're not alone.","You aren't alone."],["Je bent niet alleen."]),
        R("They are happy.","dhee aar hep-pie","Zij zijn blij.",["They're happy."],["Ze zijn blij.","Zij zijn gelukkig.","Ze zijn gelukkig."]),
        R("Is she here?","iz sjie hier","Is zij hier?",[],["Is ze hier?"])
    ];
    const nounWords=[
        R("a book","u boek","een boek"),R("an apple","un ep-pul","een appel"),R("the door","dhu door","de deur"),
        R("a cat","u ket","een kat"),R("an egg","un eg","een ei"),R("a car","u kaar","een auto",[],["een wagen"]),
        R("a house","u haus","een huis"),R("the table","dhu tee-bul","de tafel"),R("a chair","u tsjèr","een stoel"),
        R("books","boeks","boeken"),R("boxes","bok-siz","dozen"),R("cities","sit-tiez","steden"),
        R("children","tsjil-drun","kinderen"),R("people","pie-pul","mensen"),R("dogs","dogz","honden"),
        R("an orange","un o-rundzj","een sinaasappel"),R("a bag","u beg","een tas"),R("the room","dhu roem","de kamer"),
        R("a bus","u bus","een bus"),R("buses","bus-iz","bussen",["busses"]),R("the window","dhu win-doo","het raam"),
        R("an umbrella","un um-brel-lu","een paraplu")
    ];
    const n=[
        R("I have a book.","ai hev u boek","Ik heb een boek."),
        R("She has an apple.","sjie hez un ep-pul","Zij heeft een appel.",[],["Ze heeft een appel."]),
        R("The door is open.","dhu door iz oo-pun","De deur is open."),
        R("There are two boxes.","dhèr aar toe bok-siz","Er zijn twee dozen.",[],["Er zijn 2 dozen."]),
        R("A cat is small.","u ket iz smool","Een kat is klein."),
        R("The children are here.","dhu tsjil-drun aar hier","De kinderen zijn hier.",["The children are here."]),
        R("We have three chairs.","wie hev thrie tsjèrz","Wij hebben drie stoelen.",[],["We hebben drie stoelen.","Wij hebben 3 stoelen.","We hebben 3 stoelen."]),
        R("The window is closed.","dhu win-doo iz kloozd","Het raam is dicht.",[],["Het raam is gesloten."]),
        R("There are many people.","dhèr aar men-nie pie-pul","Er zijn veel mensen."),
        R("He has an orange.","hie hez un o-rundzj","Hij heeft een sinaasappel."),
        R("I see two dogs.","ai sie toe dogz","Ik zie twee honden.",[],["Ik zie 2 honden."]),
        R("We have a car.","wie hev u kaar","Wij hebben een auto.",[],["We hebben een auto.","Wij hebben een wagen."]),
        R("There are five cities.","dhèr aar faiv sit-tiez","Er zijn vijf steden.",[],["Er zijn 5 steden."]),
        R("It is an egg.","it iz un eg","Het is een ei.",["It's an egg."]),
        R("The table is big.","dhu tee-bul iz big","De tafel is groot.",[],["De tafel is groot."]),
        R("I have an umbrella.","ai hev un um-brel-lu","Ik heb een paraplu."),
        R("There are three buses.","dhèr aar thrie bus-iz","Er zijn drie bussen.",["There are three busses."],["Er zijn 3 bussen."]),
        R("She has two bags.","sjie hez toe begz","Zij heeft twee tassen.",[],["Ze heeft twee tassen.","Zij heeft 2 tassen.","Ze heeft 2 tassen."])
    ];
    const verbsWords=[
        R("work","wurk","werken"),R("live","liv","wonen",[],["leven"]),R("speak","spiek","spreken",[],["praten"]),
        R("eat","iet","eten"),R("drink","drink","drinken"),R("read","ried","lezen"),R("walk","wook","wandelen",[],["lopen"]),
        R("go","goo","gaan"),R("watch","wotsj","kijken"),R("play","plee","spelen"),R("study","stu-die","studeren",[],["leren"]),
        R("teach","tietsj","lesgeven"),R("have","hev","hebben"),R("every day","ev-rie dee","elke dag",[],["iedere dag","dagelijks"]),
        R("in the morning","in dhu moor-ning","in de ochtend",[],["'s ochtends","'s morgens"]),
        R("school","skoel","school"),R("water","woo-tur","water"),R("tea","tie","thee"),
        R("a shop","u sjop","een winkel",["a store"]),R("football","foet-bool","voetbal",["soccer"]),
        R("breakfast","brek-fust","ontbijt"),R("English","ing-glisj","Engels")
    ];
    const v=[
        R("I work in a shop.","ai wurk in u sjop","Ik werk in een winkel.",["I work at a shop.","I work in a store.","I work at a store."]),
        R("She works in London.","sjie wurks in lun-dun","Zij werkt in Londen.",[],["Ze werkt in Londen."]),
        R("We speak English.","wie spiek ing-glisj","Wij spreken Engels.",[],["We spreken Engels.","Wij praten Engels."]),
        R("He drinks tea.","hie drinks tie","Hij drinkt thee."),
        R("They live in England.","dhee liv in ing-glund","Zij wonen in Engeland.",[],["Ze wonen in Engeland."]),
        R("I read every day.","ai ried ev-rie dee","Ik lees elke dag.",["Every day I read."],["Ik lees iedere dag.","Ik lees dagelijks."]),
        R("She reads a book.","sjie riedz u boek","Zij leest een boek.",[],["Ze leest een boek."]),
        R("He goes to school.","hie gooz toe skoel","Hij gaat naar school."),
        R("You eat breakfast.","joe iet brek-fust","Jij eet ontbijt.",["You have breakfast."],["Je ontbijt.","Jij ontbijt.","Je eet ontbijt."]),
        R("Anna studies English.","an-na stu-diez ing-glisj","Anna studeert Engels.",[],["Anna leert Engels."]),
        R("We walk to school.","wie wook toe skoel","Wij lopen naar school.",[],["We lopen naar school.","Wij wandelen naar school."]),
        R("Tom watches television.","tom wot-sjiz te-lu-vi-zjun","Tom kijkt televisie.",["Tom watches TV."],["Tom kijkt tv."]),
        R("They play football.","dhee plee foet-bool","Zij voetballen.",["They play soccer."],["Ze voetballen.","Zij spelen voetbal.","Ze spelen voetbal."]),
        R("She teaches English.","sjie tiet-sjiz ing-glisj","Zij geeft Engelse les.",[],["Ze geeft Engelse les.","Zij geeft les in Engels.","Ze geeft les in Engels."]),
        R("I drink water in the morning.","ai drink woo-tur in dhu moor-ning","Ik drink water in de ochtend.",["In the morning I drink water."],["Ik drink 's ochtends water.","Ik drink 's morgens water."]),
        R("He has a car.","hie hez u kaar","Hij heeft een auto.",[],["Hij heeft een wagen."]),
        R("We study every day.","wie stu-die ev-rie dee","Wij studeren elke dag.",["Every day we study."],["We studeren elke dag.","Wij leren elke dag."]),
        R("My sister plays football.","mai sis-tur pleez foet-bool","Mijn zus voetbalt.",["My sister plays soccer."],["Mijn zus speelt voetbal."])
    ];
    const blocks=[
        {
            id:"en-001",title:"Tellen van 1 tot 1000",topic:"Getallen, aantallen en leeftijd",
            rule:"Engelse getallen hebben de volgorde tiental + eenheid: twenty-one is 21, niet one and twenty. 13–19 eindigt meestal op -teen; tientallen op -ty: thirteen (13) en thirty (30). Let op de spelling forty (40). Bij een precies aantal blijft hundred/thousand enkelvoud: two hundred. Britse spelling gebruikt vaak and na hundred; Amerikaans laat and vaak weg.",
            content:`<h3>Tellen in het Engels</h3><p>Leer eerst 0–12 uit je hoofd. Vanaf 13 t/m 19 herken je meestal <strong>-teen</strong>. Bij tientallen hoor je <strong>-ty</strong>. De volgorde is anders dan het Nederlands: Engels zet eerst het tiental en daarna het losse cijfer.</p>
            <div class="oe-theory-tip"><p><strong>Voorbeelden:</strong> 21 = twenty-one; 42 = forty-two; 99 = ninety-nine. Zet normaal een streepje tussen de tientallen en eenheden.</p><p><strong>100:</strong> one hundred / a hundred. <strong>250:</strong> two hundred and fifty (ook two hundred fifty). <strong>1000:</strong> one thousand / a thousand.</p></div>
            <p>Uitspraak: <strong>th</strong> maak je met je tongpunt licht tussen je tanden; <strong>dh</strong> is dezelfde klank met stem. Benader deze klanken met de Nederlandse uitspraakregels die naast de woorden staan. Let op het verschil tussen <em>thirteen</em> en <em>thirty</em>.</p><h3>Getallen gebruiken</h3><p>Leer deze vaste patronen: <strong>I have</strong> = ik heb; <strong>There are</strong> = er zijn; <strong>It costs</strong> = het kost; <strong>I am ... years old</strong> = ik ben ... jaar oud. <strong>How many?</strong> = hoeveel?</p><p>Books = boeken, people = mensen, chairs = stoelen, tickets = kaartjes, pounds = pond. Bij een vertaling van een getal naar het Nederlands mag je het getal ook als cijfer invoeren. Bij een vertaling naar het Engels schrijf je het getal uit.</p>`,
            words:countWords,examples:c,
            focus:[focus(c[1],"three","two"),focus(c[2],"twelve","twenty"),focus(c[3],"forty","fourteen"),focus(c[4],"eighteen","eighty"),focus(c[6],"fifteen","fifty"),focus(c[11],"twenty","twelve"),focus(c[12],"ninety","nineteen"),focus(c[13],"six","seven")]
        },
        {
            id:"en-002",title:"Begroeten en kennismaken",topic:"Namen, begroetingen en afkomst",
            rule:"My is mijn, your is jouw, his is zijn en her is haar. Met My name is ... zeg je hoe je heet. His/Her name is ... stelt iemand anders voor. Met Where are you from? vraag je waar iemand vandaan komt. Bij I am mag je I'm schrijven. Engels laat het onderwerp niet weg zoals Italiaans.",
            content:`<h3>Een gesprek beginnen</h3><p>Gebruik hello of hi als algemene begroeting. Good morning zeg je in de ochtend, good afternoon in de middag, good evening in de avond. Good night zeg je als je afscheid neemt voor de nacht; niet als je 's avonds binnenkomt.</p><h3>Jezelf en anderen voorstellen</h3><p><strong>My name is Emma</strong> = ik heet Emma. Je kunt ook <strong>I am Emma</strong> of <strong>I'm Emma</strong> zeggen. <strong>His name is David</strong> = hij heet David; <strong>Her name is Anna</strong> = zij heet Anna.</p><p>Mr (mister) = meneer; Mrs (missus) = mevrouw. Mr en Mrs gebruik je vóór een achternaam. <strong>Nice to meet you</strong> is een vriendelijke reactie. Gebruik thank you om te bedanken en you're welcome om graag gedaan te zeggen.</p><h3>Naam en afkomst vragen</h3><p><strong>What is your name?</strong> (ook What's your name?) betekent Hoe heet je? <strong>Where are you from?</strong> betekent Waar kom je vandaan? England = Engeland, London = Londen, the Netherlands = Nederland. Tomorrow = morgen. Very much = heel erg.</p>`,
            words:greetingsWords,examples:g,
            focus:[focus(g[0],"My","Your"),focus(g[1],"your","her"),focus(g[2],"His","Her"),focus(g[3],"Her","His"),focus(g[7],"from","in"),focus(g[10],"are","is","conjugation"),focus(g[14],"tomorrow","later"),focus(g[17],"are","is","conjugation")]
        },
        {
            id:"en-003",title:"Zijn: am, is en are",topic:"Persoonlijke voornaamwoorden, ontkenning en vragen",
            rule:"To be (zijn) heeft drie vormen: I am; he/she/it is; you/we/they are. You kan jij, u of jullie betekenen. Bij niet zet je not achter am/is/are. Bij een vraag staat am/is/are vóór het onderwerp: Are you ready? Onderwerpen blijven in het Engels normaal staan. I'm, you're, he's, she's, it's, we're en they're zijn korte vormen.",
            content:`<h3>De vormen van to be</h3><div class="word">I am (I'm) – ai em (aim) – ik ben</div><div class="word">you are (you're) – joe aar (joor) – jij bent / jullie zijn / u bent</div><div class="word">he is (he's) – hie iz (hiez) – hij is</div><div class="word">she is (she's) – sjie iz (sjiez) – zij is</div><div class="word">it is (it's) – it iz (its) – het is</div><div class="word">we are (we're) – wie aar (wier) – wij zijn</div><div class="word">they are (they're) – dhee aar (dhèr) – zij zijn</div><p>I schrijf je altijd met een hoofdletter. In deze app tellen hoofdletters bij de score niet mee, maar oefen de juiste spelling.</p><h3>Niet en vragen</h3><p>Positief: <strong>She is tired.</strong> Ontkennend: <strong>She is not tired.</strong> Ook <strong>She isn't tired</strong> of <strong>She's not tired</strong> is correct. I am not wordt I'm not; are not wordt aren't. Voor een vraag draai je onderwerp en werkwoord om: <strong>Is she tired?</strong></p><p>Hungry betekent hongerig; I am hungry vertaal je natuurlijker als ik heb honger. Alone betekent alleen.</p>`,
            words:beWords,examples:b,
            focus:[focus(b[0],"am","is","conjugation",["are"]),focus(b[2],"is","are","conjugation",["am"]),focus(b[5],"are","is","conjugation",["am"]),focus(b[8],"not","now"),focus(b[9],"Are","Is","conjugation",["am"]),focus(b[10],"Is","Are","conjugation",["am"]),focus(b[14],"Am","Are","conjugation",["is"]),focus(b[16],"are","is","conjugation",["am"])]
        },
        {
            id:"en-004",title:"Lidwoorden en meervoud",topic:"A, an, the en zelfstandige naamwoorden",
            rule:"A en an betekenen een. Kies a vóór een medeklinkerklank en an vóór een klinkerklank (an apple, a book). The betekent de of het en kan ook bij meervoud. Maak veel meervouden met -s, na bepaalde klanken -es (box → boxes, bus → buses) en na medeklinker + y: -ies (city → cities). Children en people zijn veelvoorkomende onregelmatige vormen.",
            content:`<h3>Een, de en het</h3><p>Engels heeft geen onderscheid tussen de en het: gebruik <strong>the</strong>. A/an gebruik je voor één telbaar ding dat nog niet specifiek is; the voor iets bekends of specifieks. Het gaat om de klank: <strong>a book</strong> (een boek), <strong>an apple</strong> (een appel), <strong>the book</strong> (het boek). A of an gebruik je niet vóór een meervoud.</p><h3>Meer dan één</h3><div class="word">book → books – boek → boeken</div><div class="word">box → boxes – doos → dozen</div><div class="word">city → cities – stad → steden</div><div class="word">child → children – kind → kinderen</div><div class="word">person → people – persoon → mensen</div><p>De letter -s klinkt soms als s, soms als z. In boxes hoor je ongeveer -iz. Many betekent veel. Open = open; closed = dicht; big = groot; small = klein. Leer <strong>I have</strong> (ik heb), <strong>she/he has</strong> (zij/hij heeft) en <strong>I see</strong> (ik zie) als vaste vormen.</p>`,
            words:nounWords,examples:n,
            focus:[focus(n[0],"a","an"),focus(n[1],"an","a"),focus(n[3],"boxes","box"),focus(n[5],"children","child", "fill",["childs","childrens"]),focus(n[8],"people","person"),focus(n[12],"cities","city", "fill",["citys"]),focus(n[13],"an","a"),focus(n[17],"bags","bag")]
        },
        {
            id:"en-005",title:"Dagelijkse werkwoorden",topic:"De gewone tegenwoordige tijd (present simple)",
            rule:"Bij een gewoonte of feit gebruik je de present simple. Bij I, you, we, they gebruik je meestal het hele werkwoord zonder to: I work. Bij he, she, it of één naam voeg je meestal -s toe: she works. Na bepaalde uitgangen wordt het -es (go → goes, watch → watches). Medeklinker + y wordt -ies (study → studies); klinker + y krijgt gewoon -s (play → plays). Have wordt has.",
            content:`<h3>Een vaste gewoonte vertellen</h3><p><strong>I work</strong> = ik werk. <strong>We work</strong> = wij werken. Maar <strong>He works</strong> = hij werkt. Engels zet bij he, she, it of één persoon meestal een extra -s. Ook een naam zoals Anna of Tom is enkelvoud.</p><h3>De spelling van de derde persoon</h3><div class="word">work → works – werken</div><div class="word">go → goes – gaan</div><div class="word">watch → watches – kijken</div><div class="word">study → studies – studeren</div><div class="word">play → plays – spelen</div><div class="word">have → has – hebben</div><p>Every day betekent elke dag; in the morning betekent in de ochtend. Deze les oefent alleen de bevestigende zin. Vragen en ontkenningen met do/does komen later.</p><p>Television (ook TV) = televisie. Sister = zus. To school = naar school. English = Engels. A shop (Brits) of a store (Amerikaans) is een winkel; football (Brits) of soccer (Amerikaans) is voetbal.</p>`,
            words:verbsWords,examples:v,
            focus:[focus(v[1],"works","work","conjugation"),focus(v[2],"speak","speaks","conjugation"),focus(v[3],"drinks","drink","conjugation"),focus(v[7],"goes","go","conjugation",["gos"]),focus(v[9],"studies","study","conjugation",["studys"]),focus(v[11],"watches","watch","conjugation",["watchs"]),focus(v[13],"teaches","teach","conjugation",["teachs"]),focus(v[15],"has","have","conjugation"),focus(v[17],"plays","play","conjugation",["plaies"])]
        }
    ];
    root.OctunoEnglishLessons=blocks.map((plan,index)=>{
        const lesson={id:plan.id,order:index+1,category:"basic",language:"en",languageName:"Engels",title:plan.title,topic:plan.topic,content:plan.content};
        root.OctunoLessons.buildFromPlan(lesson,plan,{words:[],examples:[],focus:[]});
        return lesson;
    });
})(window);
