// Lesplannen: woordenschat, voorbeeldzinnen en gerichte grammatica.
window.OctunoLessonPlans = window.OctunoLessonPlans || {};
Object.assign(window.OctunoLessonPlans, {
  "it-002": {
    rule: "Essere (zijn): sono, sei, è, siamo, siete, sono. Chiamarsi (heten): mi chiamo, ti chiami, si chiama, ci chiamiamo, vi chiamate, si chiamano. Het onderwerp mag meestal weg als de context duidelijk is, maar het korte woord bij chiamarsi blijft staan. È (is) heeft een accent; e is en. Je kunt dus jezelf én anderen voorstellen.",
    words: [
      {"it": "io sono", "pron": "ie-o so-no", "nl": "ik ben"},
      {"it": "tu sei", "pron": "toe sèj", "nl": "jij bent"},
      {"it": "noi siamo", "pron": "noj sjà-mo", "nl": "wij zijn"},
      {"it": "voi siete", "pron": "voj sjè-te", "nl": "jullie zijn"},
      {"it": "ciao", "pron": "tsjau", "nl": "hoi of dag", "nlAlt": ["hoi", "dag", "hallo", "doei"]},
      {"it": "buongiorno", "pron": "bwoon-djor-no", "nl": "goedemorgen", "nlAlt": ["goedendag", "goeiemorgen"]},
      {"it": "buonasera", "pron": "bwo-na-sè-ra", "nl": "goedenavond"},
      {"it": "arrivederci", "pron": "ar-rie-ve-der-tsjie", "nl": "tot ziens", "nlAlt": ["tot later", "tot ziens"]},
      {"it": "piacere", "pron": "pja-tsjee-re", "nl": "aangenaam", "nlAlt": ["aangenaam kennis te maken"]},
      {"it": "lei è", "pron": "lèj è", "nl": "zij is"},
      {"it": "loro sono", "pron": "lo-ro so-no", "nl": "zij zijn"}
    ],
    examples: [
      {"it": "Mi chiamo Marco.", "pron": "mie kjà-mo mar-ko", "nl": "Ik heet Marco."},
      {"it": "Sono olandese.", "pron": "so-no o-lan-dee-ze", "nl": "Ik ben Nederlands.", "itAlt": ["io sono olandese"], "nlAlt": ["ik ben nederlander", "ik ben nederlands"]},
      {"it": "Piacere di conoscerti.", "pron": "pja-tsjee-re die ko-no-sjer-tie", "nl": "Leuk je te ontmoeten."},
      {"it": "Noi siamo italiani.", "pron": "noj sja-mo ie-ta-lja-nie", "nl": "Wij zijn Italianen.", "additional": true}
    ],
    focus: [
      {"it": "Noi siamo italiani.", "nl": "Wij zijn Italianen.", "target": "siamo", "wrong": "siete", "type": "conjugation"}
    ]
  },
  "it-003": {
    rule: "Avere is onregelmatig. De h van ho, hai, ha en hanno hoor je niet. Gebruik avere ook bij honger (fame), dorst (sete) en leeftijd (anni). Alleen het vervoegde werkwoord verandert met de persoon.",
    words: [
      {"it": "io ho", "pron": "ie-o oo", "nl": "ik heb"},
      {"it": "tu hai", "pron": "toe ai", "nl": "jij hebt"},
      {"it": "noi abbiamo", "pron": "noj ab-bja-mo", "nl": "wij hebben"},
      {"it": "voi avete", "pron": "voj a-vee-te", "nl": "jullie hebben"},
      {"it": "loro hanno", "pron": "lo-ro an-no", "nl": "zij hebben"},
      {"it": "Ho fame", "pron": "oo faa-me", "nl": "Ik heb honger.", "itAlt": ["io ho fame"], "nlAlt": ["ik heb trek", "ik heb honger"]},
      {"it": "Ho sete", "pron": "oo see-te", "nl": "Ik heb dorst.", "itAlt": ["io ho sete"], "nlAlt": ["ik heb dorst"]},
      {"it": "Hai tempo?", "pron": "ai tem-po", "nl": "Heb je tijd?"},
      {"it": "Ho una macchina", "pron": "oo oe-na mak-kie-na", "nl": "Ik heb een auto.", "itAlt": ["io ho una macchina"], "nlAlt": ["ik heb een wagen"]}
    ],
    examples: [
      {"it": "Ho venti anni.", "pron": "oo ven-tie an-nie", "nl": "Ik ben twintig jaar oud."},
      {"it": "Quanti anni hai?", "pron": "kwan-tie an-nie ai", "nl": "Hoe oud ben je?", "nlAlt": ["hoe oud ben jij"]},
      {"it": "Ho fame", "pron": "oo faa-me", "nl": "Ik heb honger.", "itAlt": ["io ho fame"], "nlAlt": ["ik heb trek", "ik heb honger"]},
      {"it": "Ho sete", "pron": "oo see-te", "nl": "Ik heb dorst.", "itAlt": ["io ho sete"], "nlAlt": ["ik heb dorst"]},
      {"it": "Ho una macchina", "pron": "oo oe-na mak-kie-na", "nl": "Ik heb een auto.", "itAlt": ["io ho una macchina"], "nlAlt": ["ik heb een wagen"]},
      {"it": "Hai tempo?", "pron": "ai tem-po", "nl": "Heb je tijd?"},
      {"it": "Io ho sete.", "pron": "ie-o oo sè-te", "nl": "Ik heb dorst.", "additional": true},
      {"it": "Noi abbiamo fame.", "pron": "noj ab-bja-mo faa-me", "nl": "Wij hebben honger.", "additional": true}
    ],
    focus: [
      {"it": "Io ho sete.", "nl": "Ik heb dorst.", "target": "ho", "wrong": "hai", "type": "conjugation"},
      {"it": "Noi abbiamo fame.", "nl": "Wij hebben honger.", "target": "abbiamo", "wrong": "avete", "type": "conjugation"}
    ]
  },
  "it-004": {
    rule: "Haal bij een regelmatig werkwoord de uitgang -are, -ere of -ire weg. Parlo/parli/parla, leggo/leggi/legge en dormo/dormi/dorme laten zien dat de ik-vorm vaak -o heeft, de jij-vorm -i en de hij/zij-vorm -a (are) of -e (ere/ire). Er bestaan ook andere -ire-patronen, die later aan bod komen.",
    words: [
      {"it": "io parlo", "pron": "par-lo", "nl": "ik spreek"},
      {"it": "tu parli", "pron": "par-lie", "nl": "jij spreekt"},
      {"it": "lui parla", "pron": "par-la", "nl": "hij spreekt"},
      {"it": "noi parliamo", "pron": "par-lja-mo", "nl": "wij spreken"},
      {"it": "voi parlate", "pron": "par-la-te", "nl": "jullie spreken"},
      {"it": "loro parlano", "pron": "par-la-no", "nl": "zij spreken"},
      {"it": "mangiare", "pron": "man-dja-re", "nl": "eten"},
      {"it": "dormire", "pron": "dor-mie-re", "nl": "slapen"},
      {"it": "vivere", "pron": "vie-ve-re", "nl": "leven"},
      {"it": "leggere", "pron": "led-dje-re", "nl": "lezen"},
      {"it": "scrivere", "pron": "skrie-ve-re", "nl": "schrijven"}
    ],
    examples: [
      {"it": "Parlo italiano.", "pron": "par-lo ie-ta-lja-no", "nl": "Ik spreek Italiaans."},
      {"it": "Maria mangia una pizza.", "pron": "ma-rie-a man-dja oe-na piet-tsa", "nl": "Maria eet een pizza."},
      {"it": "Noi dormiamo.", "pron": "noj dor-mja-mo", "nl": "Wij slapen."},
      {"it": "Tu parli italiano.", "pron": "toe par-lie ie-ta-lja-no", "nl": "Jij spreekt Italiaans.", "additional": true},
      {"it": "Noi dormiamo bene.", "pron": "noj dor-mja-mo bè-ne", "nl": "Wij slapen goed.", "additional": true}
    ],
    focus: [
      {"it": "Tu parli italiano.", "nl": "Jij spreekt Italiaans.", "target": "parli", "wrong": "parlo", "type": "conjugation"},
      {"it": "Noi dormiamo bene.", "nl": "Wij slapen goed.", "target": "dormiamo", "wrong": "dormite", "type": "conjugation"}
    ]
  },
  "it-005": {
    rule: "Gebruik il/un bij veel mannelijke woorden die met een medeklinker beginnen, lo/uno onder andere bij s + medeklinker, la/una bij vrouwelijke woorden. Voor een klinker is l' bepaald, un (mannelijk) of un' (vrouwelijk) onbepaald. Ho betekent ik heb; spreek ho zonder h uit.",
    words: [
      {"it": "il libro", "pron": "il lie-bro", "nl": "het boek"},
      {"it": "la casa", "pron": "la kaa-za", "nl": "het huis"},
      {"it": "lo studente", "pron": "loe stoe-den-te", "nl": "de student"},
      {"it": "l'amico", "pron": "la-mie-ko", "nl": "de vriend"},
      {"it": "l'amica", "pron": "la-mie-ka", "nl": "de vriendin"},
      {"it": "un libro", "pron": "oen lie-bro", "nl": "een boek"},
      {"it": "una casa", "pron": "oe-na kaa-za", "nl": "een huis"},
      {"it": "uno studente", "pron": "oe-no stoe-den-te", "nl": "een student"},
      {"it": "un'amica", "pron": "oe-na-mie-ka", "nl": "een vriendin"}
    ],
    examples: [
      {"it": "Il libro è nuovo.", "pron": "iel lie-bro è nwo-vo", "nl": "Het boek is nieuw.", "additional": true},
      {"it": "La casa è grande.", "pron": "la ka-za è gran-de", "nl": "Het huis is groot.", "additional": true},
      {"it": "Ho un'amica.", "pron": "oo oe-na-mie-ka", "nl": "Ik heb een vriendin.", "additional": true},
      {"it": "Conosco uno studente.", "pron": "ko-nos-ko oe-no stoe-den-te", "nl": "Ik ken een student.", "additional": true},
      {"it": "Ho un libro.", "pron": "oo oen lie-bro", "nl": "Ik heb een boek.", "additional": true},
      {"it": "Ho una casa.", "pron": "oo oe-na ka-za", "nl": "Ik heb een huis.", "additional": true}
    ],
    focus: [
      {"it": "Ho un libro.", "nl": "Ik heb een boek.", "target": "un", "wrong": "una", "type": "fill"},
      {"it": "Ho una casa.", "nl": "Ik heb een huis.", "target": "una", "wrong": "un", "type": "fill"}
    ]
  },
  "it-006": {
    rule: "Veel woorden op -o worden -i, op -a worden -e en op -e worden -i. Ook de lidwoorden veranderen: il libro → i libri, la casa → le case. Bij een getal groter dan één gebruik je de meervoudsvorm. Grandi is het meervoud van grande.",
    words: [
      {"it": "libro", "pron": "lie-bro", "nl": "boek", "additional": true},
      {"it": "libri", "pron": "lie-brie", "nl": "boeken", "additional": true},
      {"it": "casa", "pron": "kaa-za", "nl": "huis", "additional": true},
      {"it": "case", "pron": "kaa-ze", "nl": "huizen", "additional": true},
      {"it": "ragazzo", "pron": "ra-gat-tso", "nl": "jongen", "additional": true},
      {"it": "ragazzi", "pron": "ra-gat-tsie", "nl": "jongens", "additional": true},
      {"it": "ragazza", "pron": "ra-gat-tsa", "nl": "meisje", "additional": true},
      {"it": "ragazze", "pron": "ra-gat-tse", "nl": "meisjes", "additional": true},
      {"it": "fiore", "pron": "fjo-re", "nl": "bloem", "additional": true},
      {"it": "fiori", "pron": "fjo-rie", "nl": "bloemen", "additional": true},
      {"it": "notte", "pron": "not-te", "nl": "nacht", "additional": true},
      {"it": "notti", "pron": "not-tie", "nl": "nachten", "additional": true}
    ],
    examples: [
      {"it": "Ho due libri.", "pron": "oo doe-ee lie-brie", "nl": "Ik heb twee boeken."},
      {"it": "Le case sono grandi.", "pron": "le ka-ze so-no gran-die", "nl": "De huizen zijn groot."},
      {"it": "I ragazzi sono qui.", "pron": "ie ra-gat-tsie so-no kwie", "nl": "De jongens zijn hier.", "additional": true},
      {"it": "Le ragazze sono qui.", "pron": "le ra-gat-tse so-no kwie", "nl": "De meisjes zijn hier.", "additional": true},
      {"it": "Ho due fiori.", "pron": "oo doe-ee fjo-rie", "nl": "Ik heb twee bloemen.", "additional": true},
      {"it": "Ho tre libri.", "pron": "oo tree lie-brie", "nl": "Ik heb drie boeken.", "additional": true}
    ],
    focus: [
      {"it": "Ho tre libri.", "nl": "Ik heb drie boeken.", "target": "libri", "wrong": "libro", "type": "fill"},
      {"it": "Le case sono grandi.", "nl": "De huizen zijn groot.", "target": "case", "wrong": "casa", "type": "fill"}
    ]
  },
  "it-007": {
    rule: "Een bijvoeglijk naamwoord op -o verandert vaak naar -a bij vrouwelijk enkelvoud, bijvoorbeeld rosso/rossa. Grande en verde eindigen op -e en hebben dezelfde vorm voor mannelijk en vrouwelijk enkelvoud. Blu verandert niet. Het bijvoeglijk naamwoord komt vaak na het zelfstandig naamwoord of na è (is).",
    words: [
      {"it": "grande", "pron": "gran-de", "nl": "groot"},
      {"it": "piccolo", "pron": "pik-ko-lo", "nl": "klein"},
      {"it": "bello", "pron": "bel-lo", "nl": "mooi"},
      {"it": "nuovo", "pron": "nwo-vo", "nl": "nieuw"},
      {"it": "vecchio", "pron": "vek-kjo", "nl": "oud"},
      {"it": "buono", "pron": "bwo-no", "nl": "goed of lekker", "nlAlt": ["goed", "lekker"]},
      {"it": "rosso", "pron": "ros-so", "nl": "rood"},
      {"it": "blu", "pron": "bloe", "nl": "blauw"},
      {"it": "verde", "pron": "ver-de", "nl": "groen"},
      {"it": "giallo", "pron": "djal-lo", "nl": "geel"},
      {"it": "nero", "pron": "nee-ro", "nl": "zwart"},
      {"it": "bianco", "pron": "bjan-ko", "nl": "wit"}
    ],
    examples: [
      {"it": "La macchina è rossa.", "pron": "la mak-kie-na è ros-sa", "nl": "De auto is rood."},
      {"it": "Il cane è piccolo.", "pron": "il kaa-ne è pik-ko-lo", "nl": "De hond is klein."},
      {"it": "La casa è grande.", "pron": "la ka-za è gran-de", "nl": "Het huis is groot.", "additional": true},
      {"it": "La casa è bianca.", "pron": "la ka-za è bjan-ka", "nl": "Het huis is wit.", "additional": true},
      {"it": "Il libro è nuovo.", "pron": "iel lie-bro è nwo-vo", "nl": "Het boek is nieuw.", "additional": true}
    ],
    focus: [
      {"it": "La casa è bianca.", "nl": "Het huis is wit.", "target": "bianca", "wrong": "bianco", "type": "fill"},
      {"it": "Il libro è nuovo.", "nl": "Het boek is nieuw.", "target": "nuovo", "wrong": "nuova", "type": "fill"}
    ]
  },
  "it-008": {
    rule: "Een ja/nee-vraag kan dezelfde woordvolgorde hebben als een mededeling; vraagtoon en vraagteken geven de vraag aan. Bij een vraagwoord staat dat meestal vooraan. Non staat direct vóór het vervoegde werkwoord: non ho, non parlo.",
    words: [
      {"it": "chi", "pron": "kie", "nl": "wie"},
      {"it": "che cosa", "pron": "kee ko-za", "nl": "wat"},
      {"it": "dove", "pron": "do-ve", "nl": "waar"},
      {"it": "quando", "pron": "kwan-do", "nl": "wanneer"},
      {"it": "perché", "pron": "per-kee", "nl": "waarom"},
      {"it": "come", "pron": "ko-me", "nl": "hoe"},
      {"it": "quanto", "pron": "kwan-to", "nl": "hoeveel"},
      {"it": "Non ho fame.", "pron": "non oo faa-me", "nl": "Ik heb geen honger."}
    ],
    examples: [
      {"it": "Come stai?", "pron": "ko-me stai", "nl": "Hoe gaat het?", "nlAlt": ["hoe is het met je", "hoe gaat het met je"]},
      {"it": "Dove abiti?", "pron": "do-ve aa-bie-tie", "nl": "Waar woon je?", "nlAlt": ["waar woon jij"]},
      {"it": "Che cosa fai?", "pron": "kee ko-za fai", "nl": "Wat doe je?", "nlAlt": ["wat doe jij"]},
      {"it": "Non parlo italiano.", "pron": "non par-lo ie-ta-lja-no", "nl": "Ik spreek geen Italiaans."},
      {"it": "Non ho fame.", "pron": "non oo faa-me", "nl": "Ik heb geen honger."},
      {"it": "Quanto costa?", "pron": "kwan-to kos-ta", "nl": "Hoeveel kost het?", "nlAlt": ["hoeveel kost dit", "wat kost het", "wat kost dit"]},
      {"it": "Perché sei qui?", "pron": "per-kee sèj kwie", "nl": "Waarom ben je hier?"},
      {"it": "Dove vai?", "pron": "do-ve vaj", "nl": "Waar ga je heen?", "additional": true}
    ],
    focus: [
      {"it": "Dove vai?", "nl": "Waar ga je heen?", "target": "Dove", "wrong": "Quando", "type": "fill"},
      {"it": "Non ho fame.", "nl": "Ik heb geen honger.", "target": "Non", "wrong": "Come", "type": "fill"}
    ]
  },
  "it-009": {
    rule: "Dagen en maanden schrijf je in het Italiaans gewoonlijk met een kleine letter. Gebruik è om te zeggen welke dag het is. Voor maanden gebruik je vaak a, bijvoorbeeld a maggio. Oggi, domani en ieri geven vandaag, morgen en gisteren aan. Ieri era ... betekent gisteren was het ...; leer era hier alleen als vaste vorm.",
    words: [
      {"it": "lunedì", "pron": "loe-ne-die", "nl": "maandag"},
      {"it": "martedì", "pron": "mar-te-die", "nl": "dinsdag"},
      {"it": "mercoledì", "pron": "mer-ko-le-die", "nl": "woensdag"},
      {"it": "giovedì", "pron": "djo-ve-die", "nl": "donderdag"},
      {"it": "venerdì", "pron": "ve-ner-die", "nl": "vrijdag"},
      {"it": "sabato", "pron": "saa-ba-to", "nl": "zaterdag"},
      {"it": "domenica", "pron": "do-me-nie-ka", "nl": "zondag"},
      {"it": "gennaio", "pron": "djen-na-jo", "nl": "januari"},
      {"it": "marzo", "pron": "mar-tso", "nl": "maart"},
      {"it": "maggio", "pron": "mad-djo", "nl": "mei"},
      {"it": "luglio", "pron": "loel-jo", "nl": "juli"},
      {"it": "settembre", "pron": "set-tem-bre", "nl": "september"},
      {"it": "dicembre", "pron": "die-tsjem-bre", "nl": "december"},
      {"it": "oggi", "pron": "od-djie", "nl": "vandaag"},
      {"it": "domani", "pron": "do-maa-nie", "nl": "morgen"},
      {"it": "ieri", "pron": "je-rie", "nl": "gisteren"},
      {"it": "settimana", "pron": "set-tie-maa-na", "nl": "week"},
      {"it": "mese", "pron": "mee-ze", "nl": "maand"},
      {"it": "anno", "pron": "an-no", "nl": "jaar"}
    ],
    examples: [
      {"it": "Oggi è lunedì.", "pron": "od-djie è loe-ne-die", "nl": "Vandaag is het maandag."},
      {"it": "Il mio compleanno è a maggio.", "pron": "iel mie-o kom-ple-an-no è a mad-djo", "nl": "Mijn verjaardag is in mei."},
      {"it": "Domani è martedì.", "pron": "do-ma-nie è mar-te-die", "nl": "Morgen is het dinsdag.", "additional": true},
      {"it": "Il mese è dicembre.", "pron": "iel mè-ze è die-tsjem-bre", "nl": "De maand is december.", "additional": true}
    ],
    focus: [
      {"it": "Domani è martedì.", "nl": "Morgen is het dinsdag.", "target": "Domani", "wrong": "Oggi", "type": "fill"},
      {"it": "Il mio compleanno è a maggio.", "nl": "Mijn verjaardag is in mei.", "target": "maggio", "wrong": "giugno", "type": "fill"}
    ]
  },
  "it-014": {
    rule: "Bij één uur zeg je è l'una, bij meer uren sono le ... . Als je zegt om hoe laat iets gebeurt, gebruik je all'una of alle + getal. Mi sveglio is letterlijk ik maak mezelf wakker; het kleine woord mi hoort bij het werkwoord.",
    words: [
      {"it": "Che ora è?", "pron": "kee o-ra è", "nl": "Hoe laat is het?"},
      {"it": "È l'una", "pron": "è loe-na", "nl": "Het is één uur"},
      {"it": "Sono le due", "pron": "so-no le doe-e", "nl": "Het is twee uur"},
      {"it": "Sono le tre", "pron": "so-no le tre", "nl": "Het is drie uur"},
      {"it": "Sono le quattro", "pron": "so-no le kwat-tro", "nl": "Het is vier uur"},
      {"it": "È mezzogiorno", "pron": "è med-dzo-djor-no", "nl": "Het is twaalf uur 's middags"},
      {"it": "È mezzanotte", "pron": "è med-dza-not-te", "nl": "Het is middernacht"},
      {"it": "svegliarsi", "pron": "zve-ljaar-sie", "nl": "wakker worden"},
      {"it": "alzarsi", "pron": "al-tsaar-sie", "nl": "opstaan"},
      {"it": "fare colazione", "pron": "faa-re ko-la-tsjo-ne", "nl": "ontbijten"},
      {"it": "lavorare", "pron": "la-vo-raa-re", "nl": "werken"},
      {"it": "pranzare", "pron": "pran-tsaa-re", "nl": "lunchen"},
      {"it": "tornare a casa", "pron": "tor-na-re aa kaa-za", "nl": "naar huis teruggaan"},
      {"it": "cenare", "pron": "tsje-naa-re", "nl": "avondeten"},
      {"it": "dormire", "pron": "dor-mie-re", "nl": "slapen"}
    ],
    examples: [
      {"it": "Che ora è?", "pron": "kee o-ra è", "nl": "Hoe laat is het?"},
      {"it": "È l'una", "pron": "è loe-na", "nl": "Het is één uur"},
      {"it": "Sono le due.", "pron": "so-no le doe-ee", "nl": "Het is twee uur."},
      {"it": "Sono le tre", "pron": "so-no le tre", "nl": "Het is drie uur"},
      {"it": "Sono le quattro", "pron": "so-no le kwat-tro", "nl": "Het is vier uur"},
      {"it": "È mezzogiorno", "pron": "è med-dzo-djor-no", "nl": "Het is twaalf uur 's middags"},
      {"it": "È mezzanotte", "pron": "è med-dza-not-te", "nl": "Het is middernacht"},
      {"it": "Mi sveglio alle sette.", "pron": "mie zve-ljo al-le set-te", "nl": "Ik word om zeven uur wakker."},
      {"it": "Faccio colazione alle otto.", "pron": "fat-tsjo ko-la-tsjo-ne al-le ot-to", "nl": "Ik ontbijt om acht uur."},
      {"it": "Vado a dormire alle undici.", "pron": "vaa-do aa dor-mie-re al-le oen-die-tsjie", "nl": "Ik ga om elf uur slapen."},
      {"it": "Mi alzo alle sette.", "pron": "mie al-tso al-le set-te", "nl": "Ik sta om zeven uur op.", "additional": true}
    ],
    focus: [
      {"it": "Mi alzo alle sette.", "nl": "Ik sta om zeven uur op.", "target": "alle", "wrong": "Sono", "type": "fill"},
      {"it": "Faccio colazione alle otto.", "nl": "Ik ontbijt om acht uur.", "target": "otto", "wrong": "sette", "type": "fill"}
    ]
  },
  "it-010": {
    rule: "Essere, avere, andare en fare zijn onregelmatig. Leer de personen als vaste reeks; de stam verandert soms helemaal. Vado a casa is een vaste uitdrukking; faccio colazione betekent ik ontbijt.",
    words: [
      {"it": "io sono", "pron": "ie-o so-no", "nl": "ik ben"},
      {"it": "tu sei", "pron": "toe sèj", "nl": "jij bent"},
      {"it": "noi siamo", "pron": "noj sjaa-mo", "nl": "wij zijn"},
      {"it": "io ho", "pron": "ie-o oo", "nl": "ik heb"},
      {"it": "tu hai", "pron": "toe ai", "nl": "jij hebt"},
      {"it": "noi abbiamo", "pron": "noj ab-bjaa-mo", "nl": "wij hebben"},
      {"it": "io vado", "pron": "va-do", "nl": "ik ga"},
      {"it": "tu vai", "pron": "vaai", "nl": "jij gaat"},
      {"it": "noi andiamo", "pron": "an-djaa-mo", "nl": "wij gaan"},
      {"it": "io faccio", "pron": "fat-tsjo", "nl": "ik doe"},
      {"it": "tu fai", "pron": "fai", "nl": "jij doet"},
      {"it": "noi facciamo", "pron": "fat-tsjaa-mo", "nl": "wij doen"}
    ],
    examples: [
      {"it": "Vado a casa.", "pron": "vaa-do aa kaa-za", "nl": "Ik ga naar huis."},
      {"it": "Faccio colazione.", "pron": "fat-tsjo ko-la-tsjo-ne", "nl": "Ik ontbijt."},
      {"it": "Siamo italiani.", "pron": "sjaa-mo ie-ta-ljaa-nie", "nl": "Wij zijn Italianen."},
      {"it": "Noi andiamo a casa.", "pron": "noj an-dja-mo a ka-za", "nl": "Wij gaan naar huis.", "additional": true},
      {"it": "Tu vai a casa.", "pron": "toe vaj a ka-za", "nl": "Jij gaat naar huis.", "additional": true},
      {"it": "Noi facciamo colazione.", "pron": "noj fat-tsja-mo ko-la-tsjo-ne", "nl": "Wij ontbijten.", "additional": true}
    ],
    focus: [
      {"it": "Tu vai a casa.", "nl": "Jij gaat naar huis.", "target": "vai", "wrong": "vado", "type": "conjugation"},
      {"it": "Noi facciamo colazione.", "nl": "Wij ontbijten.", "target": "facciamo", "wrong": "faccio", "type": "conjugation"}
    ]
  },
  "it-011": {
    rule: "Kies het bezittelijk woord op basis van het bezit: mio libro, mia casa. Meestal staat er ook een lidwoord: il mio libro, la mia casa. Bij een enkel familielid zonder verdere bepaling vervalt dat meestal: mia madre, mio padre. Suo/sua kan zowel zijn als haar betekenen.",
    words: [
      {"it": "Il mio libro", "pron": "iel mie-o lie-bro", "nl": "Mijn boek", "nlAlt": ["mijn boek"]},
      {"it": "La mia casa", "pron": "la mie-a ka-za", "nl": "Mijn huis", "additional": true},
      {"it": "Il tuo libro", "pron": "iel toe-o lie-bro", "nl": "Jouw boek", "additional": true},
      {"it": "La tua casa", "pron": "la toe-a ka-za", "nl": "Jouw huis"},
      {"it": "La sua macchina", "pron": "la soe-a mak-kie-na", "nl": "Zijn of haar auto", "nlAlt": ["zijn auto", "haar auto", "zijn of haar wagen"]},
      {"it": "Mia madre", "pron": "mie-a ma-dre", "nl": "Mijn moeder", "additional": true},
      {"it": "Mio padre", "pron": "mie-o pa-dre", "nl": "Mijn vader", "additional": true},
      {"it": "La nostra casa", "pron": "la nos-tra ka-za", "nl": "Ons huis", "additional": true}
    ],
    examples: [
      {"it": "Il mio libro.", "pron": "il mie-o lie-bro", "nl": "Mijn boek.", "nlAlt": ["mijn boek"]},
      {"it": "La tua casa.", "pron": "la toe-a kaa-za", "nl": "Jouw huis."},
      {"it": "La sua macchina.", "pron": "la soe-a mak-kie-na", "nl": "Zijn of haar auto.", "nlAlt": ["zijn auto", "haar auto", "zijn of haar wagen"]},
      {"it": "Mia madre è qui.", "pron": "mie-a ma-dre è kwie", "nl": "Mijn moeder is hier.", "additional": true},
      {"it": "La sua macchina è nuova.", "pron": "la soe-a mak-kie-na è nwo-va", "nl": "Zijn of haar auto is nieuw.", "additional": true},
      {"it": "La nostra casa è grande.", "pron": "la nos-tra ka-za è gran-de", "nl": "Ons huis is groot.", "additional": true},
      {"it": "La mia casa è grande.", "pron": "la mie-a ka-za è gran-de", "nl": "Mijn huis is groot.", "additional": true},
      {"it": "Il tuo libro è nuovo.", "pron": "iel toe-o lie-bro è nwo-vo", "nl": "Jouw boek is nieuw.", "additional": true}
    ],
    focus: [
      {"it": "La mia casa è grande.", "nl": "Mijn huis is groot.", "target": "mia", "wrong": "mio", "type": "fill"},
      {"it": "Il tuo libro è nuovo.", "nl": "Jouw boek is nieuw.", "target": "tuo", "wrong": "tua", "type": "fill"}
    ]
  },
  "it-015": {
    rule: "Bij deze plaatsvoorbeelden geeft sul (su + il) aan dat iets op iets ligt en alla (a + la) volgt bijvoorbeeld na davanti. In + land: in Italia; a + stad: a Roma. Het voorzetsel hangt af van de hele uitdrukking, niet alleen van het Nederlandse woord.",
    words: [
      {"it": "di", "pron": "die", "nl": "van", "nlAlt": ["van"]},
      {"it": "con", "pron": "kon", "nl": "met"},
      {"it": "su", "pron": "soe", "nl": "op"},
      {"it": "sotto", "pron": "sot-to", "nl": "onder"},
      {"it": "davanti a", "pron": "da-van-tie aa", "nl": "voor"},
      {"it": "dietro", "pron": "dje-tro", "nl": "achter"},
      {"it": "vicino a", "pron": "vie-tsjie-no aa", "nl": "dichtbij"},
      {"it": "lontano da", "pron": "lon-taa-no daa", "nl": "ver van"},
      {"it": "per", "pron": "per", "nl": "voor, om", "nlAlt": ["voor", "om"]}
    ],
    examples: [
      {"it": "Il libro è sul tavolo.", "pron": "iel lie-bro è soel ta-vo-lo", "nl": "Het boek ligt op de tafel."},
      {"it": "La macchina è davanti alla casa.", "pron": "la mak-kie-na è da-van-tie al-la kaa-za", "nl": "De auto staat voor het huis."},
      {"it": "Vado in Italia.", "pron": "vaa-do in ie-taa-lja", "nl": "Ik ga naar Italië."},
      {"it": "Con la mia famiglia.", "pron": "kon la mie-a fa-mie-lja", "nl": "Met mijn familie.", "additional": true},
      {"it": "Il libro è sotto il tavolo.", "pron": "iel lie-bro è sot-to iel ta-vo-lo", "nl": "Het boek ligt onder de tafel.", "additional": true},
      {"it": "Vado a Roma.", "pron": "va-do a ro-ma", "nl": "Ik ga naar Rome.", "additional": true}
    ],
    focus: [
      {"it": "Il libro è sotto il tavolo.", "nl": "Het boek ligt onder de tafel.", "target": "sotto", "wrong": "sul", "type": "fill"},
      {"it": "Vado a Roma.", "nl": "Ik ga naar Rome.", "target": "a", "wrong": "in", "type": "fill"}
    ]
  },
  "it-017": {
    rule: "Na potere, volere of dovere staat vaak de infinitief, dus posso entrare, voglio imparare en devo lavorare. Vervoeg het eerste werkwoord en laat het tweede in de hele vorm staan.",
    words: [
      {"it": "io posso", "pron": "ie-o pos-so", "nl": "ik kan"},
      {"it": "tu puoi", "pron": "toe pwoj", "nl": "jij kunt"},
      {"it": "noi possiamo", "pron": "noj pos-sjaa-mo", "nl": "wij kunnen"},
      {"it": "voi potete", "pron": "voj po-tè-te", "nl": "jullie kunnen"},
      {"it": "loro possono", "pron": "lo-ro pos-so-no", "nl": "zij kunnen"},
      {"it": "io voglio", "pron": "ie-o vol-jo", "nl": "ik wil"},
      {"it": "tu vuoi", "pron": "toe vwoj", "nl": "jij wilt"},
      {"it": "noi vogliamo", "pron": "noj vol-jaa-mo", "nl": "wij willen"},
      {"it": "io devo", "pron": "ie-o dè-vo", "nl": "ik moet"},
      {"it": "tu devi", "pron": "toe dè-vie", "nl": "jij moet"},
      {"it": "noi dobbiamo", "pron": "noj dob-bjaa-mo", "nl": "wij moeten"}
    ],
    examples: [
      {"it": "Posso entrare?", "pron": "pos-so en-traa-re", "nl": "Mag ik binnenkomen?"},
      {"it": "Voglio imparare l'italiano.", "pron": "vol-jo im-pa-raa-re lie-ta-ljaa-no", "nl": "Ik wil Italiaans leren."},
      {"it": "Devo lavorare domani.", "pron": "dè-vo la-vo-raa-re do-maa-nie", "nl": "Ik moet morgen werken."},
      {"it": "Noi dobbiamo lavorare.", "pron": "noj dob-bja-mo la-vo-ra-re", "nl": "Wij moeten werken.", "additional": true},
      {"it": "Noi possiamo mangiare.", "pron": "noj pos-sja-mo man-dja-re", "nl": "Wij kunnen eten.", "additional": true},
      {"it": "Tu devi lavorare domani.", "pron": "toe de-vie la-vo-ra-re do-ma-nie", "nl": "Jij moet morgen werken.", "additional": true}
    ],
    focus: [
      {"it": "Noi possiamo mangiare.", "nl": "Wij kunnen eten.", "target": "possiamo", "wrong": "posso", "type": "conjugation"},
      {"it": "Tu devi lavorare domani.", "nl": "Jij moet morgen werken.", "target": "devi", "wrong": "devo", "type": "conjugation"}
    ]
  },
  "it-018": {
    rule: "Dov'è is een samentrekking van dove è. Vai en gira zijn informele instructies. Herken de vaste richtingen a destra, a sinistra en dritto. In de beleefde vorm kun je scusi gebruiken.",
    words: [
      {"it": "la strada", "pron": "la straat-da", "nl": "de straat"},
      {"it": "la piazza", "pron": "la pjat-tsa", "nl": "het plein"},
      {"it": "la stazione", "pron": "la sta-tsjo-ne", "nl": "het station"},
      {"it": "l'aeroporto", "pron": "la-e-ro-por-to", "nl": "het vliegveld", "nlAlt": ["de luchthaven"]},
      {"it": "la farmacia", "pron": "la far-maa-tsjie-a", "nl": "de apotheek"},
      {"it": "l'ospedale", "pron": "los-pe-daa-le", "nl": "het ziekenhuis"},
      {"it": "il centro", "pron": "il tsjen-tro", "nl": "het centrum"},
      {"it": "il supermercato", "pron": "il soe-per-mer-kaa-to", "nl": "de supermarkt"},
      {"it": "a destra", "pron": "aa des-tra", "nl": "naar rechts"},
      {"it": "a sinistra", "pron": "aa sie-nies-tra", "nl": "naar links"},
      {"it": "dritto", "pron": "driet-to", "nl": "rechtdoor"},
      {"it": "vicino", "pron": "vie-tsjie-no", "nl": "dichtbij"},
      {"it": "lontano", "pron": "lon-taa-no", "nl": "ver weg"},
      {"it": "qui", "pron": "kwie", "nl": "hier"},
      {"it": "lì", "pron": "lie", "nl": "daar"}
    ],
    examples: [
      {"it": "Dov'è la stazione?", "pron": "do-vè la sta-tsjo-ne", "nl": "Waar is het station?", "itAlt": ["dove si trova la stazione"], "nlAlt": ["waar is het station"]},
      {"it": "Vai sempre dritto.", "pron": "vaai sem-pre driet-to", "nl": "Ga steeds rechtdoor."},
      {"it": "Gira a destra.", "pron": "djie-ra aa des-tra", "nl": "Sla rechtsaf."},
      {"it": "È vicino al centro.", "pron": "è vie-tsjie-no al tsjen-tro", "nl": "Het is dichtbij het centrum."},
      {"it": "Vai dritto.", "pron": "vaj driet-to", "nl": "Ga rechtdoor.", "additional": true},
      {"it": "Gira a sinistra.", "pron": "djie-ra a sie-nies-tra", "nl": "Sla linksaf.", "additional": true},
      {"it": "Dov'è la farmacia?", "pron": "do-vè la far-ma-tsjie-a", "nl": "Waar is de apotheek?", "additional": true}
    ],
    focus: [
      {"it": "Gira a sinistra.", "nl": "Sla linksaf.", "target": "sinistra", "wrong": "destra", "type": "fill"},
      {"it": "Dov'è la farmacia?", "nl": "Waar is de apotheek?", "target": "farmacia", "wrong": "stazione", "type": "fill"}
    ]
  },
  "it-021": {
    rule: "Open een gesprek met ciao en een vraag; luister naar de reactie en stel een vervolgvraag. Sto bene geeft aan hoe het gaat. Non lo so is een vaste uitdrukking. Gebruik e tu? om dezelfde vraag aan de ander terug te stellen.",
    words: [
      {"it": "Ciao!", "pron": "tsjau", "nl": "Hoi!", "nlAlt": ["hoi", "dag", "hallo", "doei"]},
      {"it": "Come stai?", "pron": "ko-me staai", "nl": "Hoe gaat het?", "nlAlt": ["hoe is het met je", "hoe gaat het met je"]},
      {"it": "Sto bene", "pron": "sto bè-ne", "nl": "Het gaat goed", "nlAlt": ["het gaat goed met mij", "ik maak het goed"]},
      {"it": "Così così", "pron": "ko-zie ko-zie", "nl": "Zozo", "nlAlt": ["zo zo", "matig"]},
      {"it": "E tu?", "pron": "è toe", "nl": "En jij?", "nlAlt": ["en met jou", "en hoe is het met jou"]},
      {"it": "Che cosa fai?", "pron": "kee ko-za faai", "nl": "Wat doe je?", "nlAlt": ["wat doe jij"]},
      {"it": "Dove abiti?", "pron": "do-ve aa-bie-tie", "nl": "Waar woon je?", "nlAlt": ["waar woon jij"]},
      {"it": "Di dove sei?", "pron": "die do-ve sèj", "nl": "Waar kom je vandaan?", "nlAlt": ["waar ben je vandaan", "waar kom jij vandaan"]},
      {"it": "Perché?", "pron": "per-kè", "nl": "Waarom?"},
      {"it": "Davvero?", "pron": "da-vè-ro", "nl": "Echt waar?"},
      {"it": "Interessante", "pron": "in-te-res-san-te", "nl": "Interessant"},
      {"it": "Sono d'accordo", "pron": "so-no dak-kor-do", "nl": "Ik ben het ermee eens", "nlAlt": ["ik ben het eens", "ik ben het daarmee eens"]},
      {"it": "Non lo so", "pron": "non lo so", "nl": "Ik weet het niet", "nlAlt": ["ik weet het niet"]},
      {"it": "Penso di sì", "pron": "pen-so die sie", "nl": "Ik denk van wel"},
      {"it": "Penso di no", "pron": "pen-so die no", "nl": "Ik denk van niet"}
    ],
    examples: [
      {"it": "Come stai?", "pron": "ko-me staai", "nl": "Hoe gaat het?", "nlAlt": ["hoe is het met je", "hoe gaat het met je"]},
      {"it": "Sto bene", "pron": "sto bè-ne", "nl": "Het gaat goed", "nlAlt": ["het gaat goed met mij", "ik maak het goed"]},
      {"it": "Così così", "pron": "ko-zie ko-zie", "nl": "Zozo", "nlAlt": ["zo zo", "matig"]},
      {"it": "E tu?", "pron": "è toe", "nl": "En jij?", "nlAlt": ["en met jou", "en hoe is het met jou"]},
      {"it": "Che cosa fai?", "pron": "kee ko-za faai", "nl": "Wat doe je?", "nlAlt": ["wat doe jij"]},
      {"it": "Dove abiti?", "pron": "do-ve aa-bie-tie", "nl": "Waar woon je?", "nlAlt": ["waar woon jij"]},
      {"it": "Di dove sei?", "pron": "die do-ve sèj", "nl": "Waar kom je vandaan?", "nlAlt": ["waar ben je vandaan", "waar kom jij vandaan"]},
      {"it": "Sono d'accordo", "pron": "so-no dak-kor-do", "nl": "Ik ben het ermee eens", "nlAlt": ["ik ben het eens", "ik ben het daarmee eens"]},
      {"it": "Non lo so", "pron": "non lo so", "nl": "Ik weet het niet", "nlAlt": ["ik weet het niet"]},
      {"it": "Penso di sì", "pron": "pen-so die sie", "nl": "Ik denk van wel"},
      {"it": "Penso di no", "pron": "pen-so die no", "nl": "Ik denk van niet"},
      {"it": "Sto bene, grazie. E tu?", "pron": "sto bè-ne gra-tsje e toe", "nl": "Het gaat goed, bedankt. En jij?", "additional": true},
      {"it": "Abito in Olanda.", "pron": "a-bie-to ien o-lan-da", "nl": "Ik woon in Nederland.", "additional": true},
      {"it": "Abito in Italia.", "pron": "a-bie-to ien ie-ta-lja", "nl": "Ik woon in Italië.", "additional": true},
      {"it": "Sto bene, grazie.", "pron": "sto bè-ne gra-tsje", "nl": "Het gaat goed, bedankt.", "additional": true}
    ],
    focus: [
      {"it": "Sto bene, grazie.", "nl": "Het gaat goed, bedankt.", "target": "bene", "wrong": "Davvero", "type": "fill"},
      {"it": "Abito in Italia.", "nl": "Ik woon in Italië.", "target": "Italia", "wrong": "Olanda", "type": "fill"}
    ]
  },
  "it-022": {
    rule: "De passato prossimo bestaat uit hulpwerkwoord + voltooid deelwoord. Met avere blijft het deelwoord in deze basisvoorbeelden gelijk; met essere past het zich aan de persoon aan: andato (man), andata (vrouw), arrivati (mannelijk/gemengd meervoud). De keuze van het hulpwerkwoord leer je per werkwoord.",
    words: [
      {"it": "ho mangiato", "pron": "oo man-dja-to", "nl": "ik heb gegeten"},
      {"it": "hai bevuto", "pron": "ai be-voe-to", "nl": "jij hebt gedronken"},
      {"it": "ha lavorato", "pron": "aa la-vo-raa-to", "nl": "hij/zij heeft gewerkt"},
      {"it": "abbiamo parlato", "pron": "ab-bjaa-mo par-laa-to", "nl": "wij hebben gesproken"},
      {"it": "sono andato", "pron": "so-no an-daa-to", "nl": "ik ben gegaan (man)"},
      {"it": "sono andata", "pron": "so-no an-daa-ta", "nl": "ik ben gegaan (vrouw)"},
      {"it": "siamo arrivati", "pron": "sjaa-mo ar-rie-vaa-tie", "nl": "wij zijn aangekomen"},
      {"it": "ieri", "pron": "jè-rie", "nl": "gisteren", "additional": true},
      {"it": "parlato", "pron": "par-la-to", "nl": "gesproken", "additional": true},
      {"it": "dormito", "pron": "dor-mie-to", "nl": "geslapen", "additional": true}
    ],
    examples: [
      {"it": "Ieri ho mangiato una pizza.", "pron": "jè-rie oo man-dja-to oe-na piet-sa", "nl": "Gisteren heb ik een pizza gegeten."},
      {"it": "Sono andato a Roma.", "pron": "so-no an-da-to a ro-ma", "nl": "Ik ben naar Rome gegaan (man).", "nlAlt": ["ik ben naar rome gegaan", "ik ben naar rome gegaan (man)"], "additional": true},
      {"it": "Abbiamo parlato.", "pron": "ab-bja-mo par-la-to", "nl": "Wij hebben gesproken."},
      {"it": "Ho mangiato.", "pron": "oo man-dja-to", "nl": "Ik heb gegeten."},
      {"it": "Io ho mangiato.", "pron": "ie-o oo man-dja-to", "nl": "Ik heb gegeten.", "additional": true},
      {"it": "Maria è andata a Roma.", "pron": "ma-rie-a è an-da-ta a ro-ma", "nl": "Maria is naar Rome gegaan.", "additional": true}
    ],
    focus: [
      {"it": "Io ho mangiato.", "nl": "Ik heb gegeten.", "target": "ho", "wrong": "sono", "type": "conjugation"},
      {"it": "Maria è andata a Roma.", "nl": "Maria is naar Rome gegaan.", "target": "andata", "wrong": "andato", "type": "fill"}
    ]
  },
  "it-023": {
    rule: "Met een tijdswoord zoals domani kun je de tegenwoordige tijd voor een plan gebruiken. De echte toekomende tijd heeft voor ik meestal -ò: parlerò, mangerò, dormirò. Sommige stammen zijn onregelmatig: andare → andrò, essere → sarò, avere → avrò.",
    words: [
      {"it": "domani", "pron": "do-maa-nie", "nl": "morgen"},
      {"it": "la prossima settimana", "pron": "la pros-sie-ma set-tie-maa-na", "nl": "volgende week"},
      {"it": "il prossimo mese", "pron": "il pros-sie-mo mè-ze", "nl": "volgende maand"},
      {"it": "l'anno prossimo", "pron": "lan-no pros-sie-mo", "nl": "volgend jaar"},
      {"it": "stasera", "pron": "sta-sè-ra", "nl": "vanavond"},
      {"it": "presto", "pron": "pres-to", "nl": "binnenkort"},
      {"it": "parlerò", "pron": "par-le-ro", "nl": "ik zal spreken"},
      {"it": "mangerò", "pron": "man-dje-ro", "nl": "ik zal eten"},
      {"it": "dormirò", "pron": "dor-mie-ro", "nl": "ik zal slapen"},
      {"it": "andrò", "pron": "an-dro", "nl": "ik zal gaan"},
      {"it": "farò", "pron": "fa-ro", "nl": "ik zal doen/maken"},
      {"it": "sarò", "pron": "sa-ro", "nl": "ik zal zijn"},
      {"it": "avrò", "pron": "a-vro", "nl": "ik zal hebben"}
    ],
    examples: [
      {"it": "Domani vado al lavoro.", "pron": "do-maa-nie vaa-do al la-vo-ro", "nl": "Morgen ga ik naar mijn werk."},
      {"it": "La prossima settimana visiterò Roma.", "pron": "la pros-sie-ma set-tie-maa-na vie-zie-te-ro ro-ma", "nl": "Volgende week zal ik Rome bezoeken."},
      {"it": "Stasera mangerò una pizza.", "pron": "sta-sè-ra man-dje-ro oe-na piet-sa", "nl": "Vanavond zal ik een pizza eten."},
      {"it": "Visiterò Roma.", "pron": "vie-zie-te-ro ro-ma", "nl": "Ik zal Rome bezoeken.", "additional": true},
      {"it": "L'anno prossimo avrò una macchina.", "pron": "lan-no pros-sie-mo a-vro oe-na mak-kie-na", "nl": "Volgend jaar zal ik een auto hebben.", "additional": true},
      {"it": "Domani parlerò italiano.", "pron": "do-ma-nie par-le-ro ie-ta-lja-no", "nl": "Morgen zal ik Italiaans spreken.", "additional": true}
    ],
    focus: [
      {"it": "Domani parlerò italiano.", "nl": "Morgen zal ik Italiaans spreken.", "target": "parlerò", "wrong": "mangerò", "type": "conjugation"},
      {"it": "Stasera mangerò una pizza.", "nl": "Vanavond zal ik een pizza eten.", "target": "mangerò", "wrong": "dormirò", "type": "conjugation"}
    ]
  },
  "it-024": {
    rule: "Bij een vergelijking tussen twee personen of dingen gebruik je vaak più/meno + eigenschap + di. Di wordt met een lidwoord samengevoegd (di + l' = dell'). Migliore en peggiore zijn bijzondere vergelijkingsvormen en krijgen geen extra più. Om gelijkheid uit te drukken kun je come gebruiken.",
    words: [
      {"it": "più grande", "pron": "pjoe gran-de", "nl": "groter"},
      {"it": "più piccolo", "pron": "pjoe pik-ko-lo", "nl": "kleiner"},
      {"it": "più veloce", "pron": "pjoe ve-lo-tsje", "nl": "sneller"},
      {"it": "più lento", "pron": "pjoe len-to", "nl": "langzamer"},
      {"it": "più caro", "pron": "pjoe kaa-ro", "nl": "duurder"},
      {"it": "meno caro", "pron": "mè-no kaa-ro", "nl": "goedkoper"},
      {"it": "più bello", "pron": "pjoe bel-lo", "nl": "mooier"},
      {"it": "migliore", "pron": "mil-jo-re", "nl": "beter"},
      {"it": "peggiore", "pron": "ped-djo-re", "nl": "slechter"},
      {"it": "il migliore", "pron": "il mil-jo-re", "nl": "de beste"},
      {"it": "il peggiore", "pron": "il ped-djo-re", "nl": "de slechtste"}
    ],
    examples: [
      {"it": "Roma è più grande di Pisa.", "pron": "ro-ma è pjoe gran-de die pie-za", "nl": "Rome is groter dan Pisa."},
      {"it": "Questo ristorante è meno caro.", "pron": "kwes-to rie-sto-ran-te è mè-no kaa-ro", "nl": "Dit restaurant is goedkoper."},
      {"it": "Il treno è più veloce dell'autobus.", "pron": "il tree-no è pjoe ve-lo-tsje del-lau-to-boes", "nl": "De trein is sneller dan de bus."},
      {"it": "Marco è alto come Luca.", "pron": "mar-ko è al-to ko-me loe-ka", "nl": "Marco is even lang als Luca.", "additional": true},
      {"it": "Il libro è meno caro.", "pron": "iel lie-bro è mè-no ka-ro", "nl": "Het boek is goedkoper.", "additional": true}
    ],
    focus: [
      {"it": "Il libro è meno caro.", "nl": "Het boek is goedkoper.", "target": "meno", "wrong": "più", "type": "fill"},
      {"it": "Roma è più grande di Pisa.", "nl": "Rome is groter dan Pisa.", "target": "più", "wrong": "meno", "type": "fill"}
    ]
  },
  "it-025": {
    rule: "Combineer korte mededelingen met e (en). Mi chiamo, sono, abito en lavoro geven informatie over jezelf. Met vorrei + infinitief vertel je wat je graag zou willen. Als je iets niet begrijpt, kun je vriendelijk om herhaling vragen.",
    words: [
      {"it": "Mi chiamo", "pron": "mie kja-mo", "nl": "Ik heet"},
      {"it": "Sono olandese", "pron": "so-no o-lan-dè-ze", "nl": "Ik ben Nederlands", "itAlt": ["io sono olandese"], "nlAlt": ["ik ben nederlander", "ik ben nederlands"]},
      {"it": "Nel tempo libero", "pron": "nel tem-po lie-be-ro", "nl": "In mijn vrije tijd"},
      {"it": "Vorrei imparare", "pron": "vor-rèj im-pa-ra-re", "nl": "Ik zou graag willen leren"},
      {"it": "Puoi ripetere?", "pron": "pwoj rie-pè-te-re", "nl": "Kun je dat herhalen?", "nlAlt": ["kun je het herhalen", "kun jij dat herhalen"]},
      {"it": "Più lentamente, per favore", "pron": "pjoe len-ta-men-te per fa-vo-re", "nl": "Langzamer, alstublieft"},
      {"it": "Come si dice in italiano?", "pron": "ko-me sie die-tsje in ie-ta-ljaa-no", "nl": "Hoe zeg je dat in het Italiaans?", "nlAlt": ["hoe zeg je het in het italiaans"]},
      {"it": "Non capisco", "pron": "non ka-pies-ko", "nl": "Ik begrijp het niet", "itAlt": ["io non capisco"], "nlAlt": ["ik snap het niet"]},
      {"it": "Ho capito", "pron": "oo ka-pie-to", "nl": "Ik heb het begrepen", "itAlt": ["io ho capito"], "nlAlt": ["ik begrijp het", "ik heb het begrepen"]}
    ],
    examples: [
      {"it": "Sono olandese", "pron": "so-no o-lan-dè-ze", "nl": "Ik ben Nederlands", "itAlt": ["io sono olandese"], "nlAlt": ["ik ben nederlander", "ik ben nederlands"]},
      {"it": "Nel tempo libero", "pron": "nel tem-po lie-be-ro", "nl": "In mijn vrije tijd"},
      {"it": "Puoi ripetere?", "pron": "pwoj rie-pè-te-re", "nl": "Kun je dat herhalen?", "nlAlt": ["kun je het herhalen", "kun jij dat herhalen"]},
      {"it": "Più lentamente, per favore", "pron": "pjoe len-ta-men-te per fa-vo-re", "nl": "Langzamer, alstublieft"},
      {"it": "Come si dice in italiano?", "pron": "ko-me sie die-tsje in ie-ta-ljaa-no", "nl": "Hoe zeg je dat in het Italiaans?", "nlAlt": ["hoe zeg je het in het italiaans"]},
      {"it": "Non capisco", "pron": "non ka-pies-ko", "nl": "Ik begrijp het niet", "itAlt": ["io non capisco"], "nlAlt": ["ik snap het niet"]},
      {"it": "Ho capito", "pron": "oo ka-pie-to", "nl": "Ik heb het begrepen", "itAlt": ["io ho capito"], "nlAlt": ["ik begrijp het", "ik heb het begrepen"]},
      {"it": "Mi chiamo Anna e sono olandese.", "pron": "mie kja-mo an-na e so-no o-lan-dee-ze", "nl": "Ik heet Anna en ik ben Nederlands.", "additional": true},
      {"it": "Abito nei Paesi Bassi e lavoro in un ufficio.", "pron": "a-bie-to nej pa-e-zie bas-sie e la-vo-ro ien oen oef-fie-tsjo", "nl": "Ik woon in Nederland en werk op een kantoor.", "additional": true},
      {"it": "Nel tempo libero mi piace viaggiare.", "pron": "nel tem-po lie-be-ro mie pja-tsje vjad-dja-re", "nl": "In mijn vrije tijd reis ik graag.", "additional": true},
      {"it": "Vorrei parlare italiano meglio.", "pron": "vor-rèj par-la-re ie-ta-lja-no mel-jo", "nl": "Ik zou beter Italiaans willen spreken.", "additional": true},
      {"it": "Mi chiamo Anna e abito in Italia.", "pron": "mie kja-mo an-na e a-bie-to ien ie-ta-lja", "nl": "Ik heet Anna en ik woon in Italië.", "additional": true},
      {"it": "Non capisco, puoi ripetere?", "pron": "non ka-pies-ko pwoj rie-pè-te-re", "nl": "Ik begrijp het niet, kun je het herhalen?", "additional": true}
    ],
    focus: [
      {"it": "Mi chiamo Anna e abito in Italia.", "nl": "Ik heet Anna en ik woon in Italië.", "target": "abito", "wrong": "lavoro", "type": "conjugation"},
      {"it": "Non capisco, puoi ripetere?", "nl": "Ik begrijp het niet, kun je het herhalen?", "target": "ripetere", "wrong": "capisco", "type": "fill"}
    ]
  }
});
