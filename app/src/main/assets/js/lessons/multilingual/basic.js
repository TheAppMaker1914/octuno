(function(){
const {manual:M}=window.OctunoMultilingual;
// Elke regel: Nederlands | Duits | Frans | Spaans (Spanje) | Portugees
// (Portugal) | Zweeds. Een tilde geeft een expliciet gelijkwaardig antwoord;
// [juist>fout] markeert de vorm waarop de grammaticaopdracht is gericht.
const unit=[
"nul|null|zéro|cero|zero|noll",
"een|eins|un|uno|um|ett",
"twee|zwei|deux|dos|dois|två",
"drie|drei|trois|tres|três|tre",
"vier|vier|quatre|cuatro|quatro|fyra",
"vijf|fünf|cinq|cinco|cinco|fem",
"zes|sechs|six|seis|seis|sex",
"zeven|sieben|sept|siete|sete|sju",
"acht|acht|huit|ocho|oito|åtta",
"negen|neun|neuf|nueve|nove|nio",
"tien|zehn|dix|diez|dez|tio",
"elf|elf|onze|once|onze|elva",
"twaalf|zwölf|douze|doce|doze|tolv",
"dertien|dreizehn|treize|trece|treze|tretton",
"veertien|vierzehn|quatorze|catorce|catorze~quatorze|fjorton",
"vijftien|fünfzehn|quinze|quince|quinze|femton",
"zestien|sechzehn|seize|dieciséis|dezasseis|sexton",
"zeventien|siebzehn|dix-sept|diecisiete|dezassete|sjutton",
"achttien|achtzehn|dix-huit|dieciocho|dezoito|arton",
"negentien|neunzehn|dix-neuf|diecinueve|dezanove|nitton",
"twintig|zwanzig|vingt|veinte|vinte|tjugo"
];
M(1,"Tellen van 1 tot 1000","Getallen herkennen en uitschrijven",
"Leer 0–20 uit het hoofd en daarna de tientallen. Vanaf 21 noem je eerst de eenheid en dan het tiental met und: einundzwanzig (21), zweiunddreißig (32). Honderd is hundert/einhundert en duizend tausend/eintausend. Samengestelde getallen schrijf je aan elkaar; eins verandert in ein in samenstellingen. |Leer 0–20, daarna trente (30), quarante (40), cinquante (50), soixante (60). 70 is soixante-dix, 80 quatre-vingts, 90 quatre-vingt-dix. 21 is vingt et un; 81 quatre-vingt-un, zonder et. Cent = 100, mille = 1000. Quatre-vingts en deux cents verliezen hun s als er een getal achter volgt. |Leer 0–20. 21–29 worden aaneengeschreven: veintiuno, veintidós, veintitrés. Vanaf 31 verbind je tiental en eenheid met y: treinta y uno. 100 is cien, 101 ciento uno. 200 doscientos, 500 quinientos en 1000 mil. |Leer 0–20. Daarna verbind je tientallen en eenheden met e: vinte e um (21), trinta e dois (32). 100 is cem, 101 cento e um; 200 duzentos, 500 quinhentos, 1000 mil. In Portugal schrijf je dezasseis, dezassete en dezanove. Um/uma en dois/duas verschillen met het geslacht van het naamwoord. |Leer 0–20. Daarna vorm je tientallen aaneengeschreven met de eenheid: tjugoett (21), trettiotvå (32). 100 hundra/etthundra, 1000 tusen/ettusen. En en ett hangen bij zelfstandig naamwoorden af van het woordgeslacht; bij tellen gebruik je ett.",
unit.concat([
"eenentwintig|einundzwanzig|vingt-et-un~vingt et un|veintiuno|vinte e um|tjugoett",
"dertig|dreißig~dreissig|trente|treinta|trinta|trettio",
"veertig|vierzig|quarante|cuarenta|quarenta|fyrtio",
"vijftig|fünfzig|cinquante|cincuenta|cinquenta|femtio",
"zestig|sechzig|soixante|sesenta|sessenta|sextio",
"zeventig|siebzig|soixante-dix|setenta|setenta|sjuttio",
"tachtig|achtzig|quatre-vingts|ochenta|oitenta|åttio",
"negentig|neunzig|quatre-vingt-dix|noventa|noventa|nittio",
"honderd|hundert~einhundert|cent|cien|cem|hundra~etthundra",
"tweehonderd|zweihundert|deux cents~deux-cents|doscientos|duzentos|tvåhundra",
"vijfhonderd|fünfhundert|cinq cents~cinq-cents|quinientos|quinhentos|femhundra",
"duizend|tausend~eintausend|mille|mil|mil|tusen~ett tusen",
"tweeëndertig|zweiunddreißig~zweiunddreissig|trente-deux|treinta y dos|trinta e dois|trettiotvå",
"eenentachtig|einundachtzig|quatre-vingt-un|ochenta y uno|oitenta e um|åttioett"
]).join("\n"),`
Ik tel tot vijf.|Ich zähle bis [fünf>vier].|Je compte jusqu'à [cinq>quatre].|Cuento hasta [cinco>cuatro].|Conto até [cinco>quatro].|Jag räknar till [fem>fyra].
Het nummer is acht.~Het nummer is 8.|Die Nummer ist [acht>neun].|Le numéro est [huit>neuf].|El número es [ocho>nueve].|O número é [oito>nove].|Numret är [åtta>nio].
We zijn met drie.|Wir sind zu [dritt>viert].|Nous sommes [trois>quatre].|Somos [tres>cuatro].|Somos [três>quatro].|Vi är [tre>fyra].
Ik heb twee euro.~Ik heb 2 euro.|Ich habe [zwei>drei] Euro.|J'ai [deux>trois] euros.|Tengo [dos>tres] euros.|Tenho [dois>três] euros.|Jag har [två>tre] euro.
Hij heeft tien boeken.~Hij heeft 10 boeken.|Er hat [zehn>neun] Bücher.|Il a [dix>neuf] livres.|Tiene [diez>nueve] libros.|Tem [dez>nove] livros.|Han har [tio>nio] böcker.
Dat kost twintig euro.|Das kostet zwanzig Euro.|Cela coûte vingt euros.|Eso cuesta veinte euros.|Isso custa vinte euros.|Det kostar tjugo euro.
Ik ben dertig jaar oud.|Ich bin dreißig Jahre alt.|J'ai trente ans.|Tengo treinta años.|Tenho trinta anos.|Jag är trettio år.
Zij telt tot honderd.|Sie zählt bis hundert.|Elle compte jusqu'à cent.|Ella cuenta hasta cien.|Ela conta até cem.|Hon räknar till hundra.
De bus heeft veertig zitplaatsen.|Der Bus hat vierzig Sitzplätze.|Le bus a quarante places.|El autobús tiene cuarenta plazas.|O autocarro tem quarenta lugares.|Bussen har fyrtio sittplatser.
Het kost vijftig euro.|Es kostet fünfzig Euro.|Cela coûte cinquante euros.|Cuesta cincuenta euros.|Custa cinquenta euros.|Det kostar femtio euro.
Er zijn twaalf kinderen.|Es gibt zwölf Kinder.|Il y a douze enfants.|Hay doce niños.|Há doze crianças.|Det finns tolv barn.
Het nummer is duizend.|Die Nummer ist tausend.|Le numéro est mille.|El número es mil.|O número é mil.|Numret är tusen.
`);
M(2,"Begroeten en jezelf voorstellen","Begroeten, namen en herkomst",
"Begroet iemand met Guten Morgen of Hallo. Ich heiße betekent ik heet, du heißt = jij heet, er/sie heißt = hij/zij heet. Hoe heet jij? Wie heißt du? Beleefd: Wie heißen Sie? Uit een land komen: aus den Niederlanden, aus Deutschland. |Bonjour is goedemorgen/goedendag, bonsoir goedenavond. Je m’appelle = ik heet, tu t’appelles, il/elle s’appelle. Tu is informeel; vous formeel/meervoud. Herkomst: je viens des Pays-Bas, de France. |Buenos días is goedemorgen, buenas tardes goedemiddag, buenas noches goedenavond/goedenacht. Me llamo, te llamas, se llama betekenen ik/jij/hij of zij heet. ¿Cómo te llamas? Gebruik usted/se voor beleefd. Soy de… drukt herkomst uit. |Bom dia, boa tarde, boa noite zijn tijdsgebonden begroetingen. In Portugal: chamo-me, chamas-te, chama-se. Vragen: Como te chamas? (informeel), Como se chama? (beleefd). Sou de… voor herkomst. |Hej kan bij iedereen. God morgon, god kväll, hej då. Jag heter, du heter, han/hon heter: het werkwoord verandert niet per persoon. Een vraag: Vad heter du? Jag kommer från… = ik kom uit…",
`
hallo|Hallo|Salut~Bonjour|Hola|Olá|Hej
goedemorgen|Guten Morgen|Bonjour|Buenos días|Bom dia|God morgon
goedenavond|Guten Abend|Bonsoir|Buenas noches|Boa noite|God kväll
tot ziens|Auf Wiedersehen|Au revoir|Hasta luego~Adiós|Até logo~Adeus|Hej då
bedankt|Danke|Merci|Gracias|Obrigado~Obrigada|Tack
alsjeblieft|Bitte|S'il te plaît|Por favor|Por favor|Snälla
aangenaam|Freut mich|Enchanté~Enchantée|Encantado~Encantada|Prazer|Trevligt att träffas
mijn naam|mein Name|mon nom|mi nombre|o meu nome|mitt namn
jouw naam|dein Name|ton nom|tu nombre|o teu nome|ditt namn
Nederland|die Niederlande|les Pays-Bas|los Países Bajos|os Países Baixos|Nederländerna
morgen|morgen|demain|mañana|amanhã|i morgon~imorgon
sorry|Entschuldigung|Pardon~Désolé~Désolée|Perdón|Desculpa~Desculpe|Förlåt
`,`
Ik heet Emma.|Ich [heiße>heißt] Emma.|Je [m'appelle>t'appelles] Emma.|Me [llamo>llamas] Emma.|Chamo-me Emma.|Jag [heter>heta] Emma.
Hoe heet je?|Wie [heißt>heiße] du?|Comment tu [t'appelles>s'appelle]?|¿Cómo te [llamas>llamo]?|Como te [chamas>chama]?|Vad [heter>heta] du?
Hij heet Daniel.|Er [heißt>heiße] Daniel.|Il [s'appelle>m'appelle] Daniel.|Se [llama>llamo] Daniel.|Ele [chama-se>chamo-me] Daniel.|Han [heter>heta] Daniel.
Zij heet Sofia.|Sie [heißt>heißen] Sofia.|Elle [s'appelle>t'appelles] Sofia.|Ella [se>me] llama Sofía.|Ela [chama-se>chamas-te] Sofia.|Hon [heter>heta] Sofia.
Hoe gaat het met je?|Wie [geht>gehen] es dir?|Comment [vas-tu>va-tu]?~Ça va?|¿Cómo [estás>está]?|Como [estás>está]?|Hur [mår>må] du?
Het gaat goed, bedankt.|Mir geht es gut, danke.|Ça va bien, merci.|Estoy bien, gracias.|Estou bem, obrigado.~Estou bem, obrigada.|Jag mår bra, tack.
Ik kom uit Nederland.|Ich komme aus den Niederlanden.|Je viens des Pays-Bas.|Soy de los Países Bajos.|Sou dos Países Baixos.|Jag kommer från Nederländerna.
Waar kom je vandaan?|Woher kommst du?|D'où viens-tu?|¿De dónde eres?|De onde és?|Varifrån kommer du?
Goedemorgen, Anna.|Guten Morgen, Anna.|Bonjour, Anna.|Buenos días, Ana.|Bom dia, Ana.|God morgon, Anna.
Tot morgen!|Bis morgen!|À demain!|¡Hasta mañana!|Até amanhã!|Vi ses i morgon!
Bedankt voor de hulp.|Danke für die Hilfe.|Merci pour l'aide.|Gracias por la ayuda.|Obrigado pela ajuda.~Obrigada pela ajuda.|Tack för hjälpen.
Leuk je te ontmoeten.|Schön, dich kennenzulernen.|Ravi de te rencontrer.~Ravie de te rencontrer.|Encantado de conocerte.~Encantada de conocerte.|Prazer em conhecer-te.|Trevligt att träffas.
`);
M(3,"Zijn en gevoelens","Zijn, toestand en eigenschappen",
"Sein: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind. Het werkwoord verandert per persoon; nicht ontkent een toestand. |Être: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont. Je zegt ne…pas rond de persoonsvorm. Let op mannelijke en vrouwelijke bijvoeglijke vormen (fatigué/fatiguée). |Ser voor identiteit/eigenschap (soy, eres, es, somos, sois, son), estar voor plaats of tijdelijke toestand (estoy, estás, está, estamos, estáis, están). No vóór de persoonsvorm. Bij man/vrouw pas je vaak -o/-a aan. |Ser voor identiteit of algemene eigenschap (sou, és, é, somos, são), estar voor plaats/toestand (estou, estás, está, estamos, estão). Não staat vóór de werkwoordsvorm, eigenschappen hebben vaak -o/-a. |Vara = zijn; in de tegenwoordige tijd voor iedereen är. Handig: jag är, du är, han är, hon är, vi är, de är. Inte na är in een hoofdzin. Bij en-woorden: trött, bij ett-woorden en sommige adjectieven -t, in het meervoud -a.",
`
ik ben|ich bin|je suis|yo soy|eu sou|jag är
jij bent|du bist|tu es|tú eres|tu és|du är
hij is|er ist|il est|él es|ele é|han är
zij is|sie ist|elle est|ella es|ela é|hon är
wij zijn|wir sind|nous sommes|somos|somos|vi är
zij zijn|sie sind|ils sont~elles sont|son|são|de är
blij|froh~glücklich|content~contente|contento~contenta|contente|glad
moe|müde|fatigué~fatiguée|cansado~cansada|cansado~cansada|trött
klaar|bereit|prêt~prête|listo~lista|pronto~pronta|redo
thuis|zu Hause|à la maison|en casa|em casa|hemma
hier|hier|ici|aquí|aqui|här
koud|kalt|froid~froide|frío~fría|frio~fria|kall
`,`
Ik ben moe.|Ich [bin>bist] müde.|Je [suis>es] fatigué.~Je suis fatiguée.|[Estoy>Está] cansado.~Estoy cansada.|[Estou>Está] cansado.~Estou cansada.|Jag [är>var] trött.
Hij is blij.|Er [ist>sind] froh.|Il [est>sont] content.|Él [está>estoy] contento.|Ele [está>estou] contente.|Han [är>var] glad.
Wij zijn klaar.|Wir [sind>seid] bereit.|Nous [sommes>êtes] prêts.~Nous sommes prêtes.|[Estamos>Están] listos.~Estamos listas.|[Estamos>Estão] prontos.~Estamos prontas.|Vi [är>var] redo.
Zij is thuis.|Sie [ist>bin] zu Hause.|Elle [est>es] à la maison.|Ella [está>estás] en casa.|Ela [está>estás] em casa.|Hon [är>var] hemma.
Ben je klaar?|[Bist>Ist] du bereit?|Tu [es>est] prêt?~Tu es prête?|¿[Estás>Está] listo?~¿Estás lista?|[Estás>Está] pronto?~Estás pronta?|[Är>Var] du redo?
Hij is niet moe.|Er ist nicht müde.|Il n'est pas fatigué.|No está cansado.|Ele não está cansado.|Han är inte trött.
Het is koud.|Es ist kalt.|Il fait froid.|Hace frío.|Está frio.|Det är kallt.
Wij zijn niet thuis.|Wir sind nicht zu Hause.|Nous ne sommes pas à la maison.|No estamos en casa.|Não estamos em casa.|Vi är inte hemma.
Zij zijn hier.|Sie sind hier.|Ils sont ici.~Elles sont ici.|Están aquí.|Estão aqui.|De är här.
Anna is lerares.|Anna ist Lehrerin.|Anna est professeure.|Ana es profesora.|Ana é professora.|Anna är lärare.
Ik ben student.|Ich bin Student.~Ich bin Studentin.|Je suis étudiant.~Je suis étudiante.|Soy estudiante.|Sou estudante.|Jag är student.
Daniel is niet alleen.|Daniel ist nicht allein.|Daniel n'est pas seul.|Daniel no está solo.|Daniel não está sozinho.|Daniel är inte ensam.
`);
M(4,"Lidwoorden en meervoud","Het woordgeslacht, een en de",
"Duits heeft der (mannelijk), die (vrouwelijk), das (onzijdig), die (meervoud). Een: ein/eine/ein. Het meervoud moet je bij het woord leren, bijvoorbeeld Buch → Bücher, Tisch → Tische. Deze les oefent nominatief (onderwerp). |Frans: le/la/l’ bij enkelvoud, les in meervoud. Onbepaald: un, une, des. Meervoud vaak -s, meestal niet hoorbaar; un livre → des livres. L’ vóór klinker of stomme h. |Spaans: el/la, los/las en un/una, unos/unas. Meervoud: klinker + s, medeklinker + es; la ciudad → las ciudades. Leer het lidwoord mee, niet alle woorden op -a zijn vrouwelijk. |Portugees: o/a, os/as en um/uma, uns/umas. Vaak -s in meervoud; pluralen op -ão kunnen variëren, bijvoorbeeld pão → pães. Leer woordgeslacht met lidwoord. |Zweeds heeft en- en ett-woorden. Bepaald lidwoord achter het woord: en stol → stolen, ett hus → huset. Meervoud kent verschillende uitgangen: stolar, böcker, hus. Bepaald meervoud: stolarna, böckerna, husen.",
`
een boek|ein Buch|un livre|un libro|um livro|en bok
het boek|das Buch|le livre|el libro|o livro|boken
een tafel|ein Tisch|une table|una mesa|uma mesa|ett bord
de deur|die Tür|la porte|la puerta|a porta|dörren
een appel|ein Apfel|une pomme|una manzana|uma maçã|ett äpple
een huis|ein Haus|une maison|una casa|uma casa|ett hus
boeken|Bücher|des livres|libros|livros|böcker
stoelen|Stühle|des chaises|sillas|cadeiras|stolar
kinderen|Kinder|des enfants|niños|crianças|barn
steden|Städte|des villes|ciudades|cidades|städer
de ramen|die Fenster|les fenêtres|las ventanas|as janelas|fönstren
de tas|die Tasche|le sac|el bolso|a mala|väskan
`,`
Het boek is nieuw.|[Das>Der] Buch ist neu.|[Le>La] livre est neuf.|[El>La] libro es nuevo.|[O>A] livro é novo.|[Boken>Bok] är ny.
Een tafel staat hier.|[Ein>Eine] Tisch steht hier.|[Une>Un] table est ici.|[Una>Un] mesa está aquí.|[Uma>Um] mesa está aqui.|[Ett>En] bord står här.
De deur is open.|[Die>Das] Tür ist offen.|[La>Le] porte est ouverte.|[La>El] puerta está abierta.|[A>O] porta está aberta.|[Dörren>Dörr] är öppen.
De ramen zijn dicht.|[Die>Das] Fenster sind geschlossen.|[Les>Le] fenêtres sont fermées.|[Las>La] ventanas están cerradas.|[As>A] janelas estão fechadas.|[Fönstren>Fönstret] är stängda.
Een huis is groot.|[Ein>Eine] Haus ist groß.|[Une>Un] maison est grande.|[Una>Un] casa es grande.|[Uma>Um] casa é grande.|[Ett>En] hus är stort.
De kinderen zijn hier.|Die Kinder sind hier.|Les enfants sont ici.|Los niños están aquí.|As crianças estão aqui.|Barnen är här.
Er zijn twee appels.|Es gibt zwei Äpfel.|Il y a deux pommes.|Hay dos manzanas.|Há duas maçãs.|Det finns två äpplen.
De stoel is klein.|Der Stuhl ist klein.|La chaise est petite.|La silla es pequeña.|A cadeira é pequena.|Stolen är liten.
Een boek is duur.|Ein Buch ist teuer.|Un livre est cher.|Un libro es caro.|Um livro é caro.|En bok är dyr.
Drie steden liggen hier.|Drei Städte liegen hier.|Trois villes se trouvent ici.|Tres ciudades están aquí.|Três cidades ficam aqui.|Tre städer ligger här.
De tas is rood.|Die Tasche ist rot.|Le sac est rouge.|El bolso es rojo.|A mala é vermelha.|Väskan är röd.
De boeken zijn oud.|Die Bücher sind alt.|Les livres sont vieux.|Los libros son antiguos.|Os livros são antigos.|Böckerna är gamla.
`);
M(5,"Dagelijkse werkwoorden","Tegenwoordige tijd en gewoontes",
"Duitse regelmatige werkwoorden: machen → ich mache, du machst, er macht, wir machen, ihr macht, sie machen. Stam + e/st/t/en/t/en. Bij lesen: du liest, er liest, dus leer afwijkende vormen. |Regelmatige -er werkwoorden: parler → parle, parles, parle, parlons, parlez, parlent. Bij veel vormen is het verschil niet hoorbaar. Andere groepen en onregelmatige vormen leer je ook als woordgroepen. |Regelmatige -ar: hablo, hablas, habla, hablamos, habláis, hablan. -er: como, comes, come, comemos, coméis, comen. -ir: vivo, vives, vive, vivimos, vivís, viven. Onderwerp vaak weggelaten. |Regelmatige -ar: falo, falas, fala, falamos, falam; -er: como, comes, come, comemos, comem; -ir: vivo, vives, vive, vivemos, vivem. Vós-vormen zijn in dagelijks Europees Portugees zeldzaam. |Een werkwoord heeft één persoonsvorm voor alle personen: läsa → läser, tala → talar, arbeta → arbetar. Veel regelmatige werkwoorden eindigen op -ar of -er in de tegenwoordige tijd.",
`
werken|arbeiten|travailler|trabajar|trabalhar|arbeta
wonen|wohnen|habiter|vivir|morar~viver|bo
spreken|sprechen|parler|hablar|falar|tala~prata
eten|essen|manger|comer|comer|äta
drinken|trinken|boire|beber|beber|dricka
lezen|lesen|lire|leer|ler|läsa
wandelen|spazieren gehen|se promener|pasear|passear|promenera
leren|lernen|apprendre|aprender|aprender|lära sig
spelen|spielen|jouer|jugar|jogar|spela
koken|kochen|cuisiner|cocinar|cozinhar|laga mat
elke dag|jeden Tag|chaque jour~tous les jours|cada día~todos los días|todos os dias|varje dag
's ochtends|morgens|le matin|por la mañana|de manhã|på morgonen
`,`
Ik werk in de stad.|Ich [arbeite>arbeitet] in der Stadt.|Je [travaille>travailles] en ville.|[Trabajo>Trabajas] en la ciudad.|[Trabalho>Trabalhas] na cidade.|Jag [arbetar>arbeta] i staden.
Hij spreekt Duits.|Er [spricht>sprechen] Deutsch.|Il [parle>parles] allemand.|Él [habla>hablas] alemán.|Ele [fala>falas] alemão.|Han [talar>tala] tyska.
Wij drinken water.|Wir [trinken>trinkt] Wasser.|Nous [buvons>buvez] de l'eau.|[Bebemos>Bebéis] agua.|[Bebemos>Bebem] água.|Vi [dricker>dricka] vatten.
Zij leest een boek.|Sie [liest>lesen] ein Buch.|Elle [lit>lis] un livre.|Ella [lee>lees] un libro.|Ela [lê>lês] um livro.|Hon [läser>läsa] en bok.
Jij woont hier.|Du [wohnst>wohnt] hier.|Tu [habites>habite] ici.|[Vives>Vive] aquí.|[Moras>Mora] aqui.~Vives aqui.|Du [bor>bo] här.
Wij koken elke dag.|Wir kochen jeden Tag.|Nous cuisinons chaque jour.~Nous cuisinons tous les jours.|Cocinamos todos los días.|Cozinhamos todos os dias.|Vi lagar mat varje dag.
De kinderen spelen.|Die Kinder spielen.|Les enfants jouent.|Los niños juegan.|As crianças jogam.~As crianças brincam.|Barnen spelar.~Barnen leker.
Anna leert Zweeds.|Anna lernt Schwedisch.|Anna apprend le suédois.|Ana aprende sueco.|Ana aprende sueco.|Anna lär sig svenska.
Ik wandel in het park.|Ich gehe im Park spazieren.|Je me promène dans le parc.|Paseo por el parque.|Passeio no parque.|Jag promenerar i parken.
Hij eet brood.|Er isst Brot.|Il mange du pain.|Come pan.|Come pão.|Han äter bröd.
Zij drinken koffie.|Sie trinken Kaffee.|Ils boivent du café.~Elles boivent du café.|Beben café.|Bebem café.|De dricker kaffe.
Wij lezen 's ochtends.|Wir lesen morgens.|Nous lisons le matin.|Leemos por la mañana.|Lemos de manhã.|Vi läser på morgonen.
`);
M(6,"Vragen en ontkennen","Ja/nee-vragen en ontkenningen",
"In een ja/nee-vraag komt de persoonsvorm voor het onderwerp: Arbeitest du? Nicht ontkent werkwoorden, eigenschappen en bepaalde dingen. Kein vervangt ein of een ontbrekend lidwoord: kein Auto, keine Zeit. |Vraag met intonatie (Tu parles?), est-ce que of inversie (Parles-tu?). Ontkennen: ne/n’ + persoonsvorm + pas. Na ontkenning van een onbepaalde hoeveelheid vaak de: Je n’ai pas de café. |Bij een ja/nee-vraag blijft de woordvolgorde vaak gelijk; vraagtekens ¿…? No komt direct vóór de persoonsvorm. Nadie = niemand, nada = niets. |Een ja/nee-vraag krijgt vooral vraagintonatie. Não staat vóór de persoonsvorm. Nada = niets, ninguém = niemand. Sim/não zijn korte antwoorden. |Ja/nee-vraag: verplaats de persoonsvorm naar voren (Talar du?). Inte volgt de persoonsvorm in een mededelende hoofdzin. Bij een vraag staat inte doorgaans na het onderwerp.",
`
ja|ja|oui|sí|sim|ja
nee|nein|non|no|não|nej
geen|kein~keine|aucun~aucune|ningún~ninguna|nenhum~nenhuma|ingen~inget
vragen|fragen|demander|preguntar|perguntar|fråga
antwoorden|antworten|répondre|responder|responder|svara
begrijpen|verstehen|comprendre|entender~comprender|compreender|förstå
weten|wissen|savoir|saber|saber|veta
willen|wollen|vouloir|querer|querer|vilja
nodig hebben|brauchen|avoir besoin de|necesitar|precisar de|behöva
helpen|helfen|aider|ayudar|ajudar|hjälpa
`,`
Begrijp je het?|[Verstehst>Versteht] du es?|Est-ce que tu [comprends>comprend]?|¿[Entiendes>Entiende]?|[Compreendes>Compreende]?|[Förstår>Förstå] du det?
Hij werkt niet.|Er arbeitet [nicht>kein].|Il ne travaille [pas>plus].|[No>Sí] trabaja.|Ele [não>sim] trabalha.|Han arbetar [inte>alltid].
Spreekt zij Frans?|[Spricht>Sprechen] sie Französisch?|Est-ce qu'elle [parle>parles] français?|¿Ella [habla>hablas] francés?|Ela [fala>falas] francês?|[Talar>Tala] hon franska?
Ik weet het niet.|Ich [weiß>weißt] es nicht.|Je ne [sais>sait] pas.|No lo [sé>sabes].|Não [sei>sabes].|Jag [vet>veta] inte.
Wij hebben geen tijd.|Wir haben [keine>kein] Zeit.|Nous n'avons pas [de>du] temps.|No [tenemos>tienen] tiempo.|Não [temos>têm] tempo.|Vi har [ingen>inget] tid.
Wil je koffie?|Willst du Kaffee?|Est-ce que tu veux du café?|¿Quieres café?|Queres café?|Vill du ha kaffe?
Ik wil geen brood.|Ich möchte kein Brot.|Je ne veux pas de pain.|No quiero pan.|Não quero pão.|Jag vill inte ha bröd.
Heeft Anna hulp nodig?|Braucht Anna Hilfe?|Est-ce qu'Anna a besoin d'aide?|¿Ana necesita ayuda?|A Ana precisa de ajuda?|Behöver Anna hjälp?
Wij begrijpen het.|Wir verstehen es.|Nous comprenons.|Lo entendemos.|Compreendemos.|Vi förstår det.
Heeft hij een auto?|Hat er ein Auto?|Est-ce qu'il a une voiture?|¿Tiene un coche?|Tem um carro?|Har han en bil?
`);
M(7,"Hebben en bezitten","Bezit en behoeften",
"Haben: ich habe, du hast, er hat, wir haben, ihr habt, sie haben. Na haben staat het lijdend voorwerp: einen Hund, eine Tasche, ein Buch. |Avoir: j’ai, tu as, il/elle a, nous avons, vous avez, ils ont. Voor honger/dorst gebruik je avoir faim/soif. |Tener: tengo, tienes, tiene, tenemos, tenéis, tienen. Tener hambre/sed = honger/dorst hebben. Tener que + infinitief = moeten. |Ter: tenho, tens, tem, temos, têm. Ter fome/sede = honger/dorst hebben. Ter de + infinitief = moeten. |Att ha → har bij alle personen. Ha en hund, ett hus. Voor honger/dorst: vara hungrig/törstig (letterlijk hongerig/dorstig zijn).",
`
een sleutel|einen Schlüssel|une clé|una llave|uma chave|en nyckel
een pen|einen Stift|un stylo|un bolígrafo|uma caneta|en penna
een fiets|ein Fahrrad|un vélo|una bicicleta|uma bicicleta|en cykel
een telefoon|ein Telefon|un téléphone|un teléfono|um telefone|en telefon
een hond|einen Hund|un chien|un perro|um cão|en hund
geld|Geld|de l'argent|dinero|dinheiro|pengar
tijd|Zeit|du temps|tiempo|tempo|tid
honger|Hunger|faim|hambre|fome|hunger
dorst|Durst|soif|sed|sede|törst
een tuin|einen Garten|un jardin|un jardín|um jardim|en trädgård
`,`
Ik heb een sleutel.|Ich [habe>hat] einen Schlüssel.|[J'ai>J'as] une clé.|[Tengo>Tienes] una llave.|[Tenho>Tens] uma chave.|Jag [har>ha] en nyckel.
Hij heeft een hond.|Er [hat>haben] einen Hund.|Il [a>ont] un chien.|Él [tiene>tienes] un perro.|Ele [tem>tens] um cão.|Han [har>ha] en hund.
Heb je een fiets?|[Hast>Hat] du ein Fahrrad?|Est-ce que tu [as>a] un vélo?|¿[Tienes>Tiene] una bicicleta?|[Tens>Tem] uma bicicleta?|[Har>Ha] du en cykel?
Wij hebben geld.|Wir [haben>habt] Geld.|Nous [avons>avez] de l'argent.|[Tenemos>Tienen] dinero.|[Temos>Têm] dinheiro.|Vi [har>ha] pengar.
Zij heeft honger.|Sie [hat>hast] Hunger.|Elle [a>as] faim.|Ella [tiene>tienes] hambre.|Ela [tem>tens] fome.|Hon [är>har] hungrig.
Ik heb dorst.|Ich habe Durst.|J'ai soif.|Tengo sed.|Tenho sede.|Jag är törstig.
Hebben zij een tuin?|Haben sie einen Garten?|Est-ce qu'ils ont un jardin?~Est-ce qu'elles ont un jardin?|¿Tienen un jardín?|Têm um jardim?|Har de en trädgård?
Ik heb geen pen.|Ich habe keinen Stift.|Je n'ai pas de stylo.|No tengo bolígrafo.|Não tenho caneta.|Jag har ingen penna.
Wij hebben genoeg tijd.|Wir haben genug Zeit.|Nous avons assez de temps.|Tenemos suficiente tiempo.|Temos tempo suficiente.|Vi har tillräckligt med tid.
Anna heeft een telefoon.|Anna hat ein Telefon.|Anna a un téléphone.|Ana tiene un teléfono.|Ana tem um telefone.|Anna har en telefon.
`);
M(8,"Familie en bezit","Bezittelijke woorden",
"Mein, dein, sein (zijn), ihr (haar), unser, euer, ihr (hun). De uitgang past bij het geslacht en de naamval: mein Bruder, meine Schwester, meinen Bruder. |Mon/ma/mes, ton/ta/tes, son/sa/ses. Pas de vorm aan het bezit aan, niet de eigenaar: son frère kan zijn of haar broer zijn. Notre/nos, votre/vos, leur/leurs. |Mi/mis, tu/tus, su/sus, nuestro/nuestra/nuestras/nuestros. Su kan zijn, haar, hun of uw betekenen; verduidelijk eventueel met de + naam. |O meu/a minha, o teu/a tua, o seu/a sua, o nosso/a nossa. Lidwoord is in Europees Portugees meestal aanwezig. De vorm past bij het bezit, niet de eigenaar. Dele/dela verduidelijkt zijn/haar. |Min/mitt/mina, din/ditt/dina, hans, hennes, vår/vårt/våra, deras. Mijn broer: min bror; mijn kind: mitt barn; mijn ouders: mina föräldrar. Na een bezittelijk woord gebruik je de onbepaalde vorm.",
`
moeder|Mutter|mère|madre|mãe|mamma~mor
vader|Vater|père|padre|pai|pappa~far
ouders|Eltern|parents|padres|pais|föräldrar
broer|Bruder|frère|hermano|irmão|bror
zus|Schwester|sœur|hermana|irmã|syster
dochter|Tochter|fille|hija|filha|dotter
zoon|Sohn|fils|hijo|filho|son
oom|Onkel|oncle|tío|tio|morbror~farbror
tante|Tante|tante|tía|tia|moster~faster
familie|Familie|famille|familia|família|familj
`,`
Mijn broer woont hier.|[Mein>Meine] Bruder wohnt hier.|[Mon>Ma] frère habite ici.|[Mi>Mis] hermano vive aquí.|O [meu>minha] irmão mora aqui.|[Min>Mitt] bror bor här.
Haar zus is lerares.|[Ihre>Ihr] Schwester ist Lehrerin.|Sa sœur [est>sont] professeure.|Su hermana [es>son] profesora.|A irmã [dela>dele] é professora.|[Hennes>Hans] syster är lärare.
Zijn vader werkt.|[Sein>Seine] Vater arbeitet.|Son père [travaille>travailles].|Su padre [trabaja>trabajas].|O pai [dele>dela] trabalha.|[Hans>Hennes] pappa arbetar.
Onze moeder leest.|[Unsere>Unser] Mutter liest.|[Notre>Nos] mère lit.|[Nuestra>Nuestro] madre lee.|A [nossa>nosso] mãe lê.|[Vår>Vårt] mamma läser.
Jouw ouders zijn thuis.|[Deine>Dein] Eltern sind zu Hause.|[Tes>Ton] parents sont à la maison.|[Tus>Tu] padres están en casa.|Os [teus>teu] pais estão em casa.|[Dina>Din] föräldrar är hemma.
Mijn dochter is hier.|Meine Tochter ist hier.|Ma fille est ici.|Mi hija está aquí.|A minha filha está aqui.|Min dotter är här.
Mijn zoon leest.|Mein Sohn liest.|Mon fils lit.|Mi hijo lee.|O meu filho lê.|Min son läser.
Hun familie is groot.|Ihre Familie ist groß.|Leur famille est grande.|Su familia es grande.|A família deles é grande.|Deras familj är stor.
Ik bezoek mijn tante.|Ich besuche meine Tante.|Je rends visite à ma tante.|Visito a mi tía.|Visito a minha tia.|Jag besöker min moster.~Jag besöker min faster.
Zijn oom woont hier.|Sein Onkel wohnt hier.|Son oncle habite ici.|Su tío vive aquí.|O tio dele mora aqui.|Hans morbror bor här.~Hans farbror bor här.
`);
M(9,"Klokkijken","Uren, halve uren en afspraken",
"Wie spät ist es? Es ist drei Uhr. Halb drei = half drie (2:30). Viertel nach drei = kwart over drie, Viertel vor vier = kwart voor vier. Um + tijdstip. |Quelle heure est-il? Il est une heure, deux heures. Et demie = half uur na het genoemde uur, trois heures et demie = half vier. Moins le quart = kwart voor. À + tijdstip. |¿Qué hora es? Es la una, son las dos. Y media = half uur na het genoemde uur, menos cuarto = kwart voor. A la una/a las dos voor afspraken. |Que horas são? É uma hora, são duas horas. E meia = half uur na het genoemde uur. Um quarto para as quatro = kwart voor vier. À uma/às duas bij tijdstippen. |Vad är klockan? Klockan är tre. Halv tre = half drie, kvart över tre = kwart over drie, kvart i fyra = kwart voor vier. Bij afspraak: klockan sju.",
`
een uur|eine Stunde|une heure|una hora|uma hora|en timme
minuut|Minute|minute|minuto|minuto|minut
kwart over|Viertel nach|et quart|y cuarto|e um quarto|kvart över
kwart voor|Viertel vor|moins le quart|menos cuarto|um quarto para|kvart i
half drie|halb drei|deux heures et demie|dos y media|duas e meia|halv tre
middag om twaalf uur|Mittag|midi|mediodía|meio-dia|mitt på dagen
middernacht|Mitternacht|minuit|medianoche|meia-noite|midnatt
vroeg|früh|tôt|temprano|cedo|tidigt
laat|spät|tard|tarde|tarde|sent
op tijd|pünktlich|à l'heure|a tiempo|a horas|i tid
`,`
Het is drie uur.|Es [ist>sind] drei Uhr.|Il [est>sont] trois heures.|[Son>Es] las tres.|[São>É] três horas.|Klockan [är>var] tre.
Het is half drie.|Es ist [halb>Viertel] drei.|Il est deux heures et [demie>demi].|Son las dos y [media>medio].|São duas e [meia>meio].|Klockan är [halv>kvart] tre.
Het is kwart over zes.|Es ist Viertel [nach>vor] sechs.|Il est six heures et [quart>quarts].|Son las seis y [cuarto>cuarta].|São seis e um [quarto>quarta].|Klockan är kvart [över>i] sex.
Het is kwart voor vier.|Es ist Viertel [vor>nach] vier.|Il est quatre heures [moins>plus] le quart.|Son las cuatro [menos>y] cuarto.|É um quarto [para>de] as quatro.|Klockan är kvart [i>över] fyra.
Wij spreken om zeven uur af.|Wir treffen uns [um>am] sieben Uhr.|Nous nous retrouvons [à>de] sept heures.|Quedamos [a>de] las siete.|Encontramo-nos [às>as] sete.|Vi [träffas>träffar] klockan sju.
Hoe laat is het?|Wie spät ist es?~Wie viel Uhr ist es?|Quelle heure est-il?|¿Qué hora es?|Que horas são?|Vad är klockan?
De trein vertrekt om negen uur.|Der Zug fährt um neun Uhr ab.|Le train part à neuf heures.|El tren sale a las nueve.|O comboio parte às nove.|Tåget går klockan nio.
Het is middernacht.|Es ist Mitternacht.|Il est minuit.|Es medianoche.|É meia-noite.|Det är midnatt.
Hij komt vroeg aan.|Er kommt früh an.|Il arrive tôt.|Él llega temprano.|Ele chega cedo.|Han kommer tidigt.
We hebben een uur.|Wir haben eine Stunde.|Nous avons une heure.|Tenemos una hora.|Temos uma hora.|Vi har en timme.
`);
M(10,"Dagen, maanden en datums","Kalender en tijdsbepalingen",
"Dagen en maanden hebben een hoofdletter. Am Montag, im Mai; heute, morgen, gestern zonder voorzetsel. Data: am fünften Mai; der fünfte Mai. |Dagen en maanden krijgen normaal geen hoofdletter. Le lundi voor elke maandag; lundi voor komende maandag. En mai, le 5 mai. Voor de eerste: le premier mai. |Dagen en maanden kleine letters. El lunes, en mayo, el cinco de mayo. El lunes kan komende maandag betekenen, los lunes iedere maandag. Mañana/ayer zonder voorzetsel. |Dagen van de week: segunda-feira t/m sexta-feira, sábado, domingo. Na segunda-feira, em maio, no dia cinco de maio. Maanden en dagen krijgen kleine letters. |Dagen en maanden kleine letters. På måndag (komende maandag), på måndagar (iedere maandag), i maj (in mei), den femte maj. I dag, i morgon, i går zijn tijdsaanduidingen.",
`
maandag|Montag|lundi|lunes|segunda-feira|måndag
dinsdag|Dienstag|mardi|martes|terça-feira|tisdag
woensdag|Mittwoch|mercredi|miércoles|quarta-feira|onsdag
donderdag|Donnerstag|jeudi|jueves|quinta-feira|torsdag
vrijdag|Freitag|vendredi|viernes|sexta-feira|fredag
zaterdag|Samstag~Sonnabend|samedi|sábado|sábado|lördag
zondag|Sonntag|dimanche|domingo|domingo|söndag
mei|Mai|mai|mayo|maio|maj
januari|Januar|janvier|enero|janeiro|januari
december|Dezember|décembre|diciembre|dezembro|december
gisteren|gestern|hier|ayer|ontem|i går~igår
vandaag|heute|aujourd'hui|hoy|hoje|i dag~idag
`,`
Ik werk op maandag.|Ich arbeite [am>im] Montag.|Je travaille lundi.|Trabajo [el>la] lunes.|Trabalho [na>no] segunda-feira.|Jag arbetar [på>i] måndag.
Wij spreken in mei af.|Wir treffen uns [im>am] Mai.|Nous nous retrouvons [en>à] mai.|Quedamos [en>el] mayo.|Encontramo-nos [em>no] maio.|Vi träffas [i>på] maj.
Vandaag is het dinsdag.|Heute [ist>sind] Dienstag.|Aujourd'hui, c'est [mardi>jeudi].|Hoy es [martes>jueves].|Hoje é [terça-feira>quinta-feira].|I dag är det [tisdag>torsdag].
Het is vijf mei.|Es ist der [fünfte>fünf] Mai.|Nous sommes le [cinq>six] mai.|Es el cinco [de>en] mayo.|É dia cinco de [maio>março].|Det är den [femte>fem] maj.
Morgen is het vrijdag.|Morgen ist [Freitag>Montag].|Demain, c'est [vendredi>lundi].|Mañana es [viernes>lunes].|Amanhã é [sexta-feira>segunda-feira].|I morgon är det [fredag>måndag].
De winkel is zondag gesloten.|Das Geschäft ist am Sonntag geschlossen.|Le magasin est fermé dimanche.|La tienda está cerrada el domingo.|A loja está fechada no domingo.|Butiken är stängd på söndag.
Januari is een koude maand.|Januar ist ein kalter Monat.|Janvier est un mois froid.|Enero es un mes frío.|Janeiro é um mês frio.|Januari är en kall månad.
Gisteren was het woensdag.|Gestern war Mittwoch.|Hier, c'était mercredi.|Ayer era miércoles.|Ontem era quarta-feira.|I går var det onsdag.
Wij vertrekken zaterdag.|Wir fahren am Samstag ab.|Nous partons samedi.|Salimos el sábado.|Partimos no sábado.|Vi åker på lördag.
Tot volgende week.|Bis nächste Woche.|À la semaine prochaine.|Hasta la semana que viene.|Até à próxima semana.|Vi ses nästa vecka.
`);
M(11,"Plaatsen in de stad","Er is / er zijn en voorzieningen",
"Es gibt + accusatief, voor zowel enkelvoud als meervoud: Es gibt einen Bahnhof. Zijn iets en locatie bekend? Der Bahnhof ist hier. |Il y a is onveranderlijk: il y a un musée/des musées. Vraag: Est-ce qu’il y a…? Il n’y a pas de… ontkent bestaan. |Hay is onveranderlijk en introduceert iets: hay un banco, hay dos parques. Estar voor de plaats van een bekend iets: el banco está allí. |Há is onveranderlijk: há um banco, há dois parques. Onde há…? vraagt naar een voorziening; onde fica…? naar de locatie van een bekende plek. |Det finns + voorziening (er is/zijn). Bij een vraag: Finns det…? Er is geen: det finns ingen (en-woord) of inget (ett-woord).",
`
station|einen Bahnhof|une gare|una estación|uma estação|en station
bibliotheek|eine Bibliothek|une bibliothèque|una biblioteca|uma biblioteca|ett bibliotek
school|eine Schule|une école|una escuela|uma escola|en skola
ziekenhuis|ein Krankenhaus|un hôpital|un hospital|um hospital|ett sjukhus
supermarkt|einen Supermarkt|un supermarché|un supermercado|um supermercado|en mataffär
bank|eine Bank|une banque|un banco|um banco|en bank
brug|eine Brücke|un pont|un puente|uma ponte|en bro
park|einen Park|un parc|un parque|um parque|en park
museum|ein Museum|un musée|un museo|um museu|ett museum
apotheek|eine Apotheke|une pharmacie|una farmacia|uma farmácia|ett apotek
`,`
Er is een station.|Es [gibt>geben] einen Bahnhof.|Il y [a>ont] une gare.|[Hay>Está] una estación.|[Há>Hão] uma estação.|Det [finns>finnas] en station.
Er zijn twee parken.|Es gibt zwei [Parks>Park].|Il y a deux [parcs>parc].|Hay dos [parques>parque].|Há dois [parques>parque].|Det finns två [parker>park].
Is er een ziekenhuis?|[Gibt>Geben] es ein Krankenhaus?|Est-ce [qu'il>qu'ils] y a un hôpital?|¿[Hay>Han] un hospital?|[Há>Hão] um hospital?|[Finns>Finnas] det ett sjukhus?
Er is geen museum.|Es gibt [kein>keine] Museum.|Il n'y a pas [de>du] musée.|[No>Sí] hay museo.|[Não>Sim] há museu.|Det finns [inget>ingen] museum.
Waar is de bank?|Wo [ist>sind] die Bank?|Où est [la>le] banque?|¿Dónde [está>están] el banco?|Onde [fica>ficam] o banco?|Var [ligger>ligga] banken?
De apotheek is open.|Die Apotheke ist geöffnet.|La pharmacie est ouverte.|La farmacia está abierta.|A farmácia está aberta.|Apoteket är öppet.
Er is een brug.|Es gibt eine Brücke.|Il y a un pont.|Hay un puente.|Há uma ponte.|Det finns en bro.
De school is hier.|Die Schule ist hier.|L'école est ici.|La escuela está aquí.|A escola fica aqui.|Skolan ligger här.
Waar is de supermarkt?|Wo ist der Supermarkt?|Où est le supermarché?|¿Dónde está el supermercado?|Onde fica o supermercado?|Var ligger mataffären?
De bibliotheek is dicht.|Die Bibliothek ist geschlossen.|La bibliothèque est fermée.|La biblioteca está cerrada.|A biblioteca está fechada.|Biblioteket är stängt.
`);
M(12,"Waar is het?","Plaats, richting en voorzetsels",
"Bij wisselvoorzetsels in, auf, unter, neben, zwischen: plaats waar? + datief (auf dem Tisch), richting waarheen? + accusatief (auf den Tisch). Vor, hinter en über werken ook zo. |Sur = op, sous = onder, dans = in, à côté de = naast, devant = voor, derrière = achter, entre = tussen. De + le = du, de + les = des. |En = in/op, sobre/encima de = op/boven, debajo de = onder, al lado de = naast, delante de = voor, detrás de = achter, entre = tussen. De + el = del. |Em = in/op, sobre/em cima de = op, debaixo de = onder, ao lado de = naast, à frente de = voor, atrás de = achter, entre = tussen. Em + o/a = no/na; de + o = do. |På = op, i = in, under = onder, bredvid = naast, mellan = tussen, bakom = achter, framför = voor. Naar een bestemming gebruik je till.",
`
op|auf|sur|sobre~encima de|em cima de~sobre|på
in|in|dans|en|em|i
onder|unter|sous|debajo de|debaixo de|under
boven|über|au-dessus de|encima de|acima de|ovanför
naast|neben|à côté de|al lado de|ao lado de|bredvid
achter|hinter|derrière|detrás de|atrás de|bakom
voor|vor|devant|delante de|à frente de|framför
tussen|zwischen|entre|entre|entre|mellan
hier|hier|ici|aquí|aqui|här
daar|dort|là-bas~là|allí|ali|där
`,`
Het boek ligt op de tafel.|Das Buch liegt auf [dem>den] Tisch.|Le livre est [sur>sous] la table.|El libro está [sobre>bajo] la mesa.|O livro está em [cima>baixo] da mesa.|Boken ligger [på>under] bordet.
De kat zit onder de stoel.|Die Katze sitzt [unter>über] dem Stuhl.|Le chat est [sous>sur] la chaise.|El gato está [debajo>encima] de la silla.|O gato está [debaixo>acima] da cadeira.|Katten sitter [under>på] stolen.
Hij is in de kamer.|Er ist in [dem>den] Zimmer.~Er ist im Zimmer.|Il est [dans>sur] la chambre.|Está [en>de] la habitación.|Está [no>na] quarto.|Han är [i>på] rummet.
Het park ligt achter de school.|Der Park liegt [hinter>vor] der Schule.|Le parc est [derrière>devant] l'école.|El parque está [detrás>delante] de la escuela.|O parque fica [atrás>perto] da escola.|Parken ligger [bakom>framför] skolan.
De winkel ligt tussen twee huizen.|Das Geschäft liegt [zwischen>neben] zwei Häusern.|Le magasin est [entre>derrière] deux maisons.|La tienda está [entre>detrás] dos casas.|A loja fica [entre>atrás] duas casas.|Butiken ligger [mellan>bakom] två hus.
De bank is naast het museum.|Die Bank ist neben dem Museum.|La banque est à côté du musée.|El banco está al lado del museo.|O banco fica ao lado do museu.|Banken ligger bredvid museet.
De lamp hangt boven het bed.|Die Lampe hängt über dem Bett.|La lampe est au-dessus du lit.|La lámpara está encima de la cama.|O candeeiro está acima da cama.|Lampan hänger ovanför sängen.
De auto staat voor het huis.|Das Auto steht vor dem Haus.|La voiture est devant la maison.|El coche está delante de la casa.|O carro está à frente da casa.|Bilen står framför huset.
Ik ga naar het station.|Ich gehe zum Bahnhof.|Je vais à la gare.|Voy a la estación.|Vou à estação.|Jag går till stationen.
Wij wachten hier.|Wir warten hier.|Nous attendons ici.|Esperamos aquí.|Esperamos aqui.|Vi väntar här.
`);
M(13,"Kleuren en beschrijven","Adjectieven: vorm en plaats",
"Na sein blijft het adjectief onverbogen: Das Auto ist rot. Vóór een zelfstandig naamwoord krijgt het een uitgang (ein rotes Auto, eine rote Tasche). Sehr = erg; zu = te. |Adjectieven komen vaak na het naamwoord: une voiture rouge. Sommige veelgebruikte adjectieven ervoor (un petit livre). Pas geslacht en getal aan: grand/grande/grands/grandes. |Adjectieven meestal na het zelfstandig naamwoord. Pas geslacht en getal aan: rojo/roja/rojos/rojas. Muy = erg, demasiado = te. |Adjectieven meestal na het naamwoord: uma mala vermelha. Pas geslacht en getal aan (novo/nova/novos/novas). Muito = erg, demasiado = te. |En-woord: en röd bil, ett-woord: ett rött hus, meervoud: röda bilar. Na är hetzelfde verschil: bilen är röd, huset är rött. Mycket/väldigt = erg, för = te.",
`
rood|rot|rouge|rojo~roja|vermelho~vermelha|röd
blauw|blau|bleu~bleue|azul|azul|blå
groen|grün|vert~verte|verde|verde|grön
wit|weiß~weiss|blanc~blanche|blanco~blanca|branco~branca|vit
zwart|schwarz|noir~noire|negro~negra|preto~preta|svart
groot|groß~gross|grand~grande|grande|grande|stor
klein|klein|petit~petite|pequeño~pequeña|pequeno~pequena|liten
nieuw|neu|neuf~neuve|nuevo~nueva|novo~nova|ny
duur|teuer|cher~chère|caro~cara|caro~cara|dyr
mooi|schön|beau~belle|bonito~bonita|bonito~bonita|fin~vacker
`,`
De auto is rood.|Das Auto ist [rot>rote].|La voiture est [rouge>rouges].|El coche es [rojo>roja].|O carro é [vermelho>vermelha].|Bilen är [röd>rött].
Het huis is groot.|Das Haus ist [groß>große].|La maison est [grande>grand].|La casa es [grande>grandes].|A casa é [grande>grandes].|Huset är [stort>stor].
De tas is blauw.|Die Tasche ist blau.|Le sac est [bleu>bleue].|El bolso es [azul>azules].|A mala é [azul>azuis].|Väskan är [blå>blått].
Een klein boek.|Ein [kleines>kleine] Buch.|Un [petit>petite] livre.|Un libro [pequeño>pequeña].|Um livro [pequeno>pequena].|En [liten>litet] bok.
De stoelen zijn groen.|Die Stühle sind [grün>grüne].|Les chaises sont [vertes>verte].|Las sillas son [verdes>verde].|As cadeiras são [verdes>verde].|Stolarna är [gröna>grön].
De hond is zwart.|Der Hund ist schwarz.|Le chien est noir.|El perro es negro.|O cão é preto.|Hunden är svart.
De deur is wit.|Die Tür ist weiß.|La porte est blanche.|La puerta es blanca.|A porta é branca.|Dörren är vit.
Het boek is nieuw.|Das Buch ist neu.|Le livre est neuf.|El libro es nuevo.|O livro é novo.|Boken är ny.
Het hotel is erg duur.|Das Hotel ist sehr teuer.|L'hôtel est très cher.|El hotel es muy caro.|O hotel é muito caro.|Hotellet är väldigt dyrt.
De tuin is mooi.|Der Garten ist schön.|Le jardin est beau.|El jardín es bonito.|O jardim é bonito.|Trädgården är fin.
`);
M(14,"Kunnen en mogen","Mogelijkheid, toestemming en verplichting",
"Können: ich kann, du kannst, er kann, wir können. Dürfen: ich darf, du darfst; toestemming. Müssen = moeten. Het tweede werkwoord staat achteraan in de infinitief. |Pouvoir: je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent; zowel kunnen als mogen. Devoir = moeten. Infinitief direct na deze werkwoorden. |Poder: puedo, puedes, puede, podemos, podéis, pueden. Zowel kunnen als mogen. Deber / tener que = moeten. Tweede werkwoord als infinitief. |Poder: posso, podes, pode, podemos, podem. Kunnen/mogen. Ter de = moeten. Tweede werkwoord als infinitief. |Kunna → kan, vilja → vill, måste = moeten, få → får = mogen. Tweede werkwoord zonder att in infinitief. De persoonsvorm is voor ieder onderwerp gelijk.",
`
kunnen|können|pouvoir|poder|poder|kunna
mogen|dürfen|avoir le droit de|tener permiso para|ter autorização para|få
moeten|müssen|devoir|tener que|ter de|måste
willen|wollen|vouloir|querer|querer|vilja
zwemmen|schwimmen|nager|nadar|nadar|simma
rijden|fahren|conduire|conducir|conduzir|köra
wachten|warten|attendre|esperar|esperar|vänta
komen|kommen|venir|venir|vir|komma
beginnen|anfangen|commencer|empezar|começar|börja
stoppen|aufhören|arrêter|parar|parar|sluta
`,`
Ik kan zwemmen.|Ich [kann>können] schwimmen.|Je [peux>peut] nager.|[Puedo>Puede] nadar.|[Posso>Pode] nadar.|Jag [kan>kunna] simma.
Hij moet werken.|Er [muss>müssen] arbeiten.|Il [doit>dois] travailler.|Él [tiene>tienes] que trabajar.|Ele [tem>tens] de trabalhar.|Han [måste>kan] arbeta.
Mag ik hier wachten?|[Darf>Dürfen] ich hier warten?|[Puis-je>Peut-je] attendre ici?|¿[Puedo>Puede] esperar aquí?|[Posso>Pode] esperar aqui?|[Får>Få] jag vänta här?
Kun jij rijden?|[Kannst>Kann] du fahren?|Est-ce que tu [peux>peut] conduire?|¿[Puedes>Puede] conducir?|[Podes>Pode] conduzir?|[Kan>Kunna] du köra?
Wij willen beginnen.|Wir [wollen>will] anfangen.|Nous [voulons>voulez] commencer.|[Queremos>Quieren] empezar.|[Queremos>Querem] começar.|Vi [vill>vilja] börja.
Anna kan morgen komen.|Anna kann morgen kommen.|Anna peut venir demain.|Ana puede venir mañana.|Ana pode vir amanhã.|Anna kan komma i morgon.
Ik moet nu stoppen.|Ich muss jetzt aufhören.|Je dois arrêter maintenant.|Tengo que parar ahora.|Tenho de parar agora.|Jag måste sluta nu.
Wij mogen hier zwemmen.|Wir dürfen hier schwimmen.|Nous avons le droit de nager ici.|Tenemos permiso para nadar aquí.|Temos autorização para nadar aqui.|Vi får simma här.
Hij wil een boek lezen.|Er will ein Buch lesen.|Il veut lire un livre.|Él quiere leer un libro.|Ele quer ler um livro.|Han vill läsa en bok.
Zij kunnen helpen.|Sie können helfen.|Ils peuvent aider.~Elles peuvent aider.|Pueden ayudar.|Podem ajudar.|De kan hjälpa.
`);
M(15,"Vraagwoorden","Wie, wat, waar, wanneer en waarom",
"Vraagwoord gevolgd door persoonsvorm en onderwerp: Wo wohnst du? Wer = wie, was = wat, wann = wanneer, warum = waarom, wie = hoe, wie viel = hoeveel. Woher = waarvandaan, wohin = waarheen. |Qui, que/qu'est-ce que, où, quand, pourquoi, comment, combien. Est-ce que kan na het vraagwoord: Où est-ce que tu habites? Inversie komt ook voor: Où habites-tu? |Quién, qué, dónde, cuándo, por qué, cómo, cuánto. Gebruik accenten in directe en indirecte vragen. Por qué is een vraag, porque het antwoord: omdat. |Quem, o que, onde, quando, porquê/porque (waarom), como, quanto. É que kan een vraag inleiden: Onde é que moras? Waarheen: aonde (ook para onde). |Vem, vad, var, när, varför, hur, hur mycket/hur många. Bij vraagwoord volgt vaak persoonsvorm + onderwerp: Var bor du? Vart vraagt naar een richting, var naar een plaats.",
`
wie|wer|qui|quién|quem|vem
wat|was|quoi~que|qué|o quê~o que|vad
waar|wo|où|dónde|onde|var
wanneer|wann|quand|cuándo|quando|när
waarom|warum|pourquoi|por qué|porquê~porque|varför
hoe|wie|comment|cómo|como|hur
hoeveel (hoeveelheid)|wie viel|combien|cuánto~cuánta|quanto~quanta|hur mycket
hoeveel (aantal)|wie viele|combien de personnes|cuántos~cuántas|quantos~quantas|hur många
waarvandaan|woher|d'où|de dónde|de onde|varifrån
waarheen|wohin|vers où|adónde~a dónde|para onde|vart
`,`
Waar woon je?|[Wo>Wann] wohnst du?|[Où>Quand] est-ce que tu habites?|¿[Dónde>Cuándo] vives?|[Onde>Quando] moras?|[Var>När] bor du?
Wie is dat?|[Wer>Was] ist das?|C'est [qui>quoi]?|¿[Quién>Qué] es?|[Quem>Quando] é?|[Vem>Vad] är det?
Wanneer vertrek je?|[Wann>Wo] fährst du ab?|[Quand>Où] est-ce que tu pars?|¿[Cuándo>Dónde] sales?|[Quando>Onde] partes?|[När>Var] åker du?
Waarom lach je?|[Warum>Wie] lachst du?|[Pourquoi>Comment] est-ce que tu ris?|¿Por [qué>que] te ríes?|[Porque>Como] ris?|[Varför>Hur] skrattar du?
Hoe gaat het?|[Wie>Wann] geht es?|[Comment>Quand] ça va?|¿[Cómo>Cuándo] estás?|[Como>Quando] estás?|[Hur>När] går det?
Hoeveel kost het?|Wie viel kostet es?|Combien ça coûte?|¿Cuánto cuesta?|Quanto custa?|Hur mycket kostar det?
Wat lees je?|Was liest du?|Qu'est-ce que tu lis?|¿Qué lees?|O que lês?|Vad läser du?
Waarheen gaan we?|Wohin gehen wir?|Où allons-nous?|¿Adónde vamos?|Para onde vamos?|Vart går vi?
Waar kom je vandaan?|Woher kommst du?|D'où viens-tu?|¿De dónde eres?|De onde és?|Varifrån kommer du?
Hoeveel kinderen zijn er?|Wie viele Kinder gibt es?|Combien d'enfants y a-t-il?|¿Cuántos niños hay?|Quantas crianças há?|Hur många barn finns det?
`);
M(16,"Wat ben je aan het doen?","Acties die nu plaatsvinden",
"Duits gebruikt meestal de gewone tegenwoordige tijd voor iets wat nu gebeurt: Ich lese gerade. Gerade = op dit moment. Het losse werkwoord verandert met onderwerp: ich lese, er liest. |Frans gebruikt vaak de présent met maintenant/en ce moment. Extra nadruk: être en train de + infinitief (je suis en train de lire). |Estar + gerundio: estoy leyendo, estás hablando, está comiendo. -ar → -ando, -er/-ir → -iendo, leer → leyendo. Gebruik dit voor iets dat daadwerkelijk bezig is. |In Europees Portugees: estar a + infinitief, estou a ler, estás a falar, está a comer. In Brazilië hoor je vaker estou lendo; deze cursus gebruikt de Portugese vorm. |Gebruik de tegenwoordige tijd + nu of håller på att + infinitief: Jag läser nu/Jag håller på att läsa. Sitter/står/ligger och + persoonsvorm kan een voortdurende handeling uitdrukken.",
`
nu|jetzt|maintenant|ahora|agora|nu
op dit moment|gerade|en ce moment|en este momento|neste momento|just nu
schrijven|schreiben|écrire|escribir|escrever|skriva
lezen|lesen|lire|leer|ler|läsa
eten|essen|manger|comer|comer|äta
slapen|schlafen|dormir|dormir|dormir|sova
leren|lernen|apprendre|aprender|aprender|lära sig
luisteren|zuhören|écouter|escuchar|ouvir|lyssna
dansen|tanzen|danser|bailar|dançar|dansa
werken|arbeiten|travailler|trabajar|trabalhar|arbeta
`,`
Ik ben aan het lezen.|Ich [lese>liest] gerade.|Je [suis>es] en train de lire.~Je lis en ce moment.|[Estoy>Estás] leyendo.|[Estou>Estás] a ler.|Jag [håller>hålla] på att läsa.~Jag läser just nu.
Hij is aan het eten.|Er [isst>essen] gerade.|Il [est>sont] en train de manger.|Él [está>estoy] comiendo.|Ele [está>estou] a comer.|Han [håller>hålla] på att äta.
Wij zijn aan het schrijven.|Wir [schreiben>schreibt] gerade.|Nous [sommes>êtes] en train d'écrire.|[Estamos>Están] escribiendo.|[Estamos>Estão] a escrever.|Vi [håller>hålla] på att skriva.
Ben je aan het werken?|[Arbeitest>Arbeitet] du gerade?|Est-ce que tu [es>est] en train de travailler?|¿[Estás>Está] trabajando?|[Estás>Está] a trabalhar?|[Håller>Hålla] du på att arbeta?
Zij is aan het slapen.|Sie [schläft>schlafen] gerade.|Elle [est>es] en train de dormir.|Ella [está>estás] durmiendo.|Ela [está>estás] a dormir.|Hon [håller>hålla] på att sova.
De kinderen zijn aan het dansen.|Die Kinder tanzen gerade.|Les enfants sont en train de danser.|Los niños están bailando.|As crianças estão a dançar.|Barnen dansar just nu.
Ik luister naar muziek.|Ich höre Musik.|J'écoute de la musique.|Escucho música.|Ouço música.|Jag lyssnar på musik.
Wij leren nu.|Wir lernen jetzt.|Nous apprenons maintenant.|Estamos aprendiendo ahora.|Estamos a aprender agora.|Vi lär oss nu.
Anna is aan het koken.|Anna kocht gerade.|Anna est en train de cuisiner.|Ana está cocinando.|Ana está a cozinhar.|Anna håller på att laga mat.
Wat ben je aan het doen?|Was machst du gerade?|Qu'est-ce que tu fais en ce moment?|¿Qué estás haciendo?|O que estás a fazer?|Vad håller du på med?
`);
M(17,"Zijn in het verleden","Vroegere plaatsen en toestanden",
"Sein in de Präteritum: ich war, du warst, er war, wir waren, ihr wart, sie waren. Gebruikt bij een vroegere toestand of locatie. |Imparfait van être: j’étais, tu étais, il était, nous étions, vous étiez, ils étaient. Gebruik voor achtergrond, vroegere situatie of gewoonte. |Imperfecto: ser → era, eras, era, éramos, erais, eran; estar → estaba, estabas, estaba, estábamos, estabais, estaban. Gebruik bij achtergrond of toestand. |Imperfeito: ser → era, eras, era, éramos, eram; estar → estava, estavas, estava, estávamos, estavam. Gebruik voor vroegere omstandigheden en gewoonten. |Vara in het verleden: var voor alle personen. Hade = had. I går var jag… (na tijdsbepaling komt de persoonsvorm vóór het onderwerp).",
`
ik was|ich war|j'étais|yo era~yo estaba|eu era~eu estava|jag var
jij was|du warst|tu étais|tú eras~tú estabas|tu eras~tu estavas|du var
hij was|er war|il était|él era~él estaba|ele era~ele estava|han var
zij was|sie war|elle était|ella era~ella estaba|ela era~ela estava|hon var
wij waren|wir waren|nous étions|éramos~estábamos|éramos~estávamos|vi var
vorige week|letzte Woche|la semaine dernière|la semana pasada|na semana passada|förra veckan
vorig jaar|letztes Jahr|l'année dernière|el año pasado|no ano passado|förra året
vroeger|früher|autrefois|antes|antigamente|förr
gisteren|gestern|hier|ayer|ontem|i går~igår
ziek|krank|malade|enfermo~enferma|doente|sjuk
`,`
Ik was gisteren moe.|Ich [war>warst] gestern müde.|[J'étais>J'était] fatigué hier.~J'étais fatiguée hier.|Ayer [estaba>estabas] cansado.~Ayer estaba cansada.|Ontem [estava>estavas] cansado.~Ontem estava cansada.|Jag [var>är] trött i går.
Hij was ziek.|Er [war>waren] krank.|Il [était>étais] malade.|Él [estaba>estabas] enfermo.|Ele [estava>estavas] doente.|Han [var>är] sjuk.
Wij waren vorige week thuis.|Wir [waren>wart] letzte Woche zu Hause.|Nous [étions>étiez] à la maison la semaine dernière.|[Estábamos>Estaban] en casa la semana pasada.|[Estávamos>Estavam] em casa na semana passada.|Vi [var>är] hemma förra veckan.
Was je hier?|[Warst>War] du hier?|Est-ce que tu [étais>était] ici?|¿[Estabas>Estaba] aquí?|[Estavas>Estava] aqui?|[Var>Är] du här?
Vroeger was Anna lerares.|Früher [war>waren] Anna Lehrerin.|Autrefois, Anna [était>étaient] professeure.|Antes Ana [era>eran] profesora.|Antigamente a Ana [era>eram] professora.|Förr [var>är] Anna lärare.
Het was koud.|Es war kalt.|Il faisait froid.|Hacía frío.|Estava frio.|Det var kallt.
De winkels waren gesloten.|Die Geschäfte waren geschlossen.|Les magasins étaient fermés.|Las tiendas estaban cerradas.|As lojas estavam fechadas.|Butikerna var stängda.
Zij was blij.|Sie war froh.|Elle était contente.|Ella estaba contenta.|Ela estava contente.|Hon var glad.
Wij waren niet alleen.|Wir waren nicht allein.|Nous n'étions pas seuls.~Nous n'étions pas seules.|No estábamos solos.~No estábamos solas.|Não estávamos sozinhos.~Não estávamos sozinhas.|Vi var inte ensamma.
Het huis was groot.|Das Haus war groß.|La maison était grande.|La casa era grande.|A casa era grande.|Huset var stort.
`);
M(18,"Vertellen over gisteren","Afgesloten gebeurtenissen in het verleden",
"Bij het Perfekt: haben/sein + voltooid deelwoord. Regelmatig: machen → gemacht; lernen → gelernt. Voltooid deelwoord achteraan. Reisen/gehen met sein wanneer je naar een andere plek gaat. |Passé composé: avoir (j’ai, tu as, il a, nous avons…) + participe passé. Regelmatige -er → -é: parlé, travaillé. Sommige bewegingswerkwoorden gebruiken être, met aanpassing aan onderwerp. |Pretérito indefinido voor afgesloten tijd: -ar → é, aste, ó, amos, asteis, aron. -er/-ir → í, iste, ió, imos, isteis, ieron. Ayer of la semana pasada vormen afgesloten perioden. |Pretérito perfeito simples voor afgeronde actie: -ar → ei, aste, ou, ámos, aram (in Portugal vaak ámos); -er → i, este, eu, emos, eram; -ir → i, iste, iu, imos, iram. |Preteritum bij afgesloten tijd: talar → talade, arbetar → arbetade; köper → köpte, läser → läste. Persoonsvorm verandert niet per persoon.",
`
gisteren gewerkt|gestern gearbeitet|travaillé hier|trabajado ayer|trabalhado ontem|arbetat i går
gesproken|gesprochen|parlé|hablado|falado|talat
gekocht|gekauft|acheté|comprado|comprado|köpt
bezocht|besucht|visité|visitado|visitado|besökt
gekookt|gekocht|cuisiné|cocinado|cozinhado|lagat mat
geleerd|gelernt|appris|aprendido|aprendido|lärt sig
gewoond|gewohnt|habité|vivido|vivido|bott
gewandeld|spazieren gegangen|promené|paseado|passeado|promenerat
gespeeld|gespielt|joué|jugado|jogado|spelat
vorige maand|letzten Monat|le mois dernier|el mes pasado|no mês passado|förra månaden
`,`
Ik heb gisteren gewerkt.|Ich [habe>hat] gestern gearbeitet.|[J'ai>J'a] travaillé hier.|Ayer [trabajé>trabajó].|Ontem [trabalhei>trabalhou].|Jag [arbetade>arbetar] i går.
Hij heeft een boek gekocht.|Er [hat>haben] ein Buch gekauft.|Il [a>ont] acheté un livre.|[Compró>Compré] un libro.|[Comprou>Comprei] um livro.|Han [köpte>köper] en bok.
Wij hebben het museum bezocht.|Wir [haben>hat] das Museum besucht.|Nous [avons>avez] visité le musée.|[Visitamos>Visitaron] el museo.|[Visitámos>Visitaram] o museu.~Visitamos o museu.|Vi [besökte>besöker] museet.
Zij heeft gisteren gekookt.|Sie [hat>haben] gestern gekocht.|Elle [a>as] cuisiné hier.|Ella [cocinó>cociné] ayer.|Ela [cozinhou>cozinhei] ontem.|Hon [lagade>lagar] mat i går.
Heb je Duits geleerd?|[Hast>Hat] du Deutsch gelernt?|Est-ce que tu [as>a] appris l'allemand?|¿[Aprendiste>Aprendió] alemán?|[Aprendeste>Aprendeu] alemão?|[Lärde>Lär] du dig tyska?
Ik heb daar gewoond.|Ich habe dort gewohnt.|J'ai habité là-bas.|Viví allí.|Vivi ali.|Jag bodde där.
Het kind heeft gespeeld.|Das Kind hat gespielt.|L'enfant a joué.|El niño jugó.|A criança brincou.|Barnet lekte.
Anna heeft met mij gesproken.|Anna hat mit mir gesprochen.|Anna a parlé avec moi.|Ana habló conmigo.|Ana falou comigo.|Anna talade med mig.
Wij hebben in het park gewandeld.|Wir sind im Park spazieren gegangen.|Nous nous sommes promenés dans le parc.~Nous nous sommes promenées dans le parc.|Paseamos por el parque.|Passeámos no parque.|Vi promenerade i parken.
Ik heb vorige maand gewerkt.|Ich habe letzten Monat gearbeitet.|J'ai travaillé le mois dernier.|Trabajé el mes pasado.|Trabalhei no mês passado.|Jag arbetade förra månaden.
`);
M(19,"Onregelmatige verleden tijd","Veelgebruikte onregelmatige vormen",
"Onregelmatige participia leer je als combinatie: gehen → ist gegangen, sehen → hat gesehen, essen → hat gegessen, trinken → hat getrunken, fahren → ist gefahren. |Onregelmatige participia: faire → fait, prendre → pris, voir → vu, boire → bu, lire → lu. Aller → allé en venir → venu gebruiken être. Let op man/vrouw/meervoud. |Onregelmatige indefinido-vormen: ir/ser → fui, fuiste, fue, fuimos, fuisteis, fueron; tener → tuve, tuvo, tuvimos; hacer → hice, hizo; ver → vi, vio; venir → vine, vino. |Onregelmatige pretérito perfeito: ir/ser → fui, foste, foi, fomos, foram; ter → tive, teve, tivemos; fazer → fiz, fez; vir → vim, veio; ver → vi, viu. |Onregelmatige preteritumvormen: gå → gick, se → såg, äta → åt, dricka → drack, åka → åkte, göra → gjorde, komma → kom. De vorm is gelijk voor alle personen.",
`
gaan|gehen|aller|ir|ir|gå
zien|sehen|voir|ver|ver|se
eten|essen|manger|comer|comer|äta
drinken|trinken|boire|beber|beber|dricka
nemen|nehmen|prendre|tomar|tomar|ta
maken|machen|faire|hacer|fazer|göra
komen|kommen|venir|venir|vir|komma
rijden|fahren|conduire|conducir|conduzir|köra
brengen|bringen|apporter|traer|trazer|ta med
schrijven|schreiben|écrire|escribir|escrever|skriva
`,`
Ik ben naar huis gegaan.|Ich bin nach Hause [gegangen>gehen].|Je suis [allé>aller] à la maison.~Je suis allée à la maison.|[Fui>Fue] a casa.|[Fui>Foi] para casa.|Jag [gick>går] hem.
Hij heeft een film gezien.|Er hat einen Film [gesehen>sehen].|Il a [vu>voir] un film.|Él [vio>vi] una película.|Ele [viu>vi] um filme.|Han [såg>ser] en film.
Wij hebben brood gegeten.|Wir haben Brot [gegessen>essen].|Nous avons [mangé>manger] du pain.|[Comimos>Comieron] pan.|[Comemos>Comeram] pão.|Vi [åt>äter] bröd.
Zij heeft koffie gedronken.|Sie hat Kaffee [getrunken>trinken].|Elle a [bu>boire] du café.|Ella [bebió>bebí] café.|Ela [bebeu>bebi] café.|Hon [drack>dricker] kaffe.
Jij bent vroeg gekomen.|Du bist früh [gekommen>kommen].|Tu es [venu>venir] tôt.~Tu es venue tôt.|[Viniste>Vino] temprano.|[Vieste>Veio] cedo.|Du [kom>kommer] tidigt.
Ik heb de bus genomen.|Ich habe den Bus genommen.|J'ai pris le bus.|Tomé el autobús.|Apanhei o autocarro.|Jag tog bussen.
Wij hebben de taart gemaakt.|Wir haben den Kuchen gemacht.|Nous avons fait le gâteau.|Hicimos la tarta.|Fizemos o bolo.|Vi gjorde tårtan.
Anna heeft een brief geschreven.|Anna hat einen Brief geschrieben.|Anna a écrit une lettre.|Ana escribió una carta.|Ana escreveu uma carta.|Anna skrev ett brev.
Hij is naar de stad gereden.|Er ist in die Stadt gefahren.|Il est allé en ville en voiture.|Fue en coche a la ciudad.|Foi de carro para a cidade.|Han körde till staden.
Zij hebben de tas gebracht.|Sie haben die Tasche gebracht.|Ils ont apporté le sac.~Elles ont apporté le sac.|Trajeron el bolso.|Trouxeram a mala.|De tog med väskan.
`);
M(20,"Plannen voor morgen","Toekomst, afspraken en wensen",
"Voor een concreet plan gebruik je vaak Präsens + morgen/nächste Woche. Toekomst: werden (werde, wirst, wird, werden) + infinitief achteraan. Wens: möchte. |Futur proche: aller in de tegenwoordige tijd + infinitief (je vais partir, nous allons partir). Je peux en je voudrais uit eerdere lessen helpen bij afspraken en wensen. |Ir a + infinitief: voy a, vas a, va a, vamos a, vais a, van a. Voor plannen dichtbij; met een tijdsaanduiding kan ook de gewone tegenwoordige tijd. |Ir + infinitief: vou, vais, vai, vamos, vão. Geen a tussen ir en infinitief in de gewone Portugese constructie. Gebruik ook amanhã, para a semana, no próximo mês. |Ska + infinitief voor een voorgenomen plan; kommer att kan een verwachting uitdrukken. Tijdsbepaling vooraan: I morgon ska jag… (V2).",
`
morgen|morgen|demain|mañana|amanhã|i morgon~imorgon
volgende week|nächste Woche|la semaine prochaine|la semana que viene~la próxima semana|na próxima semana|nästa vecka
volgende maand|nächsten Monat|le mois prochain|el mes que viene|no próximo mês|nästa månad
een afspraak|einen Termin|un rendez-vous|una cita|uma marcação|ett möte
een reis|eine Reise|un voyage|un viaje|uma viagem|en resa
plannen|planen|prévoir|planear|planear|planera
vertrekken|abfahren|partir|salir|partir|åka
ontmoeten|treffen|rencontrer|encontrar|encontrar|träffa
boeken|buchen|réserver|reservar|reservar|boka
later|später|plus tard|más tarde|mais tarde|senare
`,`
Morgen ga ik werken.|Morgen [werde>wird] ich arbeiten.|Demain, je [vais>va] travailler.|Mañana [voy>va] a trabajar.|Amanhã [vou>vai] trabalhar.|I morgon [ska>skulle] jag arbeta.
Wij gaan een reis boeken.|Wir [werden>wird] eine Reise buchen.|Nous [allons>allez] réserver un voyage.|[Vamos>Van] a reservar un viaje.|[Vamos>Vão] reservar uma viagem.|Vi [ska>skulle] boka en resa.
Hij gaat later vertrekken.|Er [wird>werde] später abfahren.|Il [va>vais] partir plus tard.|Él [va>vas] a salir más tarde.|Ele [vai>vais] partir mais tarde.|Han [ska>skulle] åka senare.
Ga je morgen koken?|[Wirst>Wird] du morgen kochen?|Est-ce que tu [vas>va] cuisiner demain?|¿[Vas>Va] a cocinar mañana?|[Vais>Vai] cozinhar amanhã?|[Ska>Skulle] du laga mat i morgon?
Zij gaat Anna ontmoeten.|Sie [wird>werde] Anna treffen.|Elle [va>vais] rencontrer Anna.|Ella [va>vas] a encontrarse con Ana.|Ela [vai>vais] encontrar-se com Ana.|Hon [ska>skulle] träffa Anna.
Volgende week gaan wij naar Parijs.|Nächste Woche fahren wir nach Paris.|La semaine prochaine, nous allons à Paris.|La semana que viene vamos a París.|Na próxima semana vamos a Paris.|Nästa vecka åker vi till Paris.
Ik heb morgen een afspraak.|Ich habe morgen einen Termin.|J'ai un rendez-vous demain.|Tengo una cita mañana.|Tenho uma marcação amanhã.|Jag har ett möte i morgon.
Wij plannen onze vakantie.|Wir planen unseren Urlaub.|Nous préparons nos vacances.|Planeamos nuestras vacaciones.|Planeamos as nossas férias.|Vi planerar vår semester.
Het gaat morgen regenen.|Morgen wird es regnen.|Il va pleuvoir demain.|Va a llover mañana.|Vai chover amanhã.|Det kommer att regna i morgon.
Ik ga later bellen.|Ich werde später anrufen.|Je vais appeler plus tard.|Voy a llamar más tarde.|Vou telefonar mais tarde.|Jag ska ringa senare.
`);
})();
