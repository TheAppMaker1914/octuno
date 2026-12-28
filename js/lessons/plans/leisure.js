// Lesplannen: woordenschat, voorbeeldzinnen en gerichte grammatica.
window.OctunoLessonPlans = window.OctunoLessonPlans || {};
Object.assign(window.OctunoLessonPlans, {
  "it-013": {
    rule: "Bij een enkel familielid gebruik je meestal mio/mia zonder lidwoord: mio padre, mia sorella. Bij famiglia staat het lidwoord wel: la mia famiglia. Een bijvoeglijk naamwoord op -o wordt vaak -a bij vrouwelijk enkelvoud; giovane en gentile blijven in het enkelvoud gelijk.",
    words: [
      {"it": "la famiglia", "pron": "la fa-miel-ja", "nl": "de familie"},
      {"it": "la madre", "pron": "la maa-dre", "nl": "de moeder"},
      {"it": "il padre", "pron": "il paa-dre", "nl": "de vader"},
      {"it": "il fratello", "pron": "il fra-tel-lo", "nl": "de broer"},
      {"it": "la sorella", "pron": "la so-rel-la", "nl": "de zus"},
      {"it": "il figlio", "pron": "il fiel-jo", "nl": "de zoon"},
      {"it": "la figlia", "pron": "la fiel-ja", "nl": "de dochter"},
      {"it": "il marito", "pron": "il ma-rie-to", "nl": "de echtgenoot"},
      {"it": "la moglie", "pron": "la mol-je", "nl": "de echtgenote"},
      {"it": "alto", "pron": "al-to", "nl": "lang"},
      {"it": "basso", "pron": "bas-so", "nl": "klein (van lengte)", "nlAlt": ["klein", "kort", "laag"]},
      {"it": "giovane", "pron": "djo-vaa-ne", "nl": "jong"},
      {"it": "vecchio", "pron": "vek-kjo", "nl": "oud"},
      {"it": "simpatico", "pron": "sim-paa-tie-ko", "nl": "aardig"},
      {"it": "gentile", "pron": "djen-tie-le", "nl": "vriendelijk"},
      {"it": "bello", "pron": "bel-lo", "nl": "mooi"},
      {"it": "intelligente", "pron": "in-tel-lie-djen-te", "nl": "intelligent"}
    ],
    examples: [
      {"it": "Mia sorella è giovane.", "pron": "mie-a so-rel-la è djo-vaa-ne", "nl": "Mijn zus is jong.", "nlAlt": ["mijn zus is jong"]},
      {"it": "Mio padre è alto.", "pron": "mie-o paa-dre è al-to", "nl": "Mijn vader is lang.", "nlAlt": ["mijn vader is groot", "mijn vader is lang"]},
      {"it": "La mia famiglia è simpatica.", "pron": "la mie-a fa-mie-lja è sim-pa-tie-ka", "nl": "Mijn familie is aardig."},
      {"it": "Mia madre è simpatica.", "pron": "mie-a ma-dre è sim-pa-tie-ka", "nl": "Mijn moeder is aardig.", "additional": true},
      {"it": "Mio fratello è alto.", "pron": "mie-o fra-tel-lo è al-to", "nl": "Mijn broer is lang.", "additional": true}
    ],
    focus: [
      {"it": "Mia madre è simpatica.", "nl": "Mijn moeder is aardig.", "target": "Mia", "wrong": "Mio", "type": "fill"},
      {"it": "Mio fratello è alto.", "nl": "Mijn broer is lang.", "target": "alto", "wrong": "alta", "type": "fill"}
    ]
  },
  "it-020": {
    rule: "Gebruik fa caldo/freddo voor de temperatuur, c'è il sole voor de zon en de losse werkwoorden piove en nevica voor regen en sneeuw. Bij seizoenen kun je in gebruiken: in inverno, in estate.",
    words: [
      {"it": "il tempo", "pron": "il tem-po", "nl": "het weer"},
      {"it": "il sole", "pron": "il so-le", "nl": "de zon"},
      {"it": "la pioggia", "pron": "la pjo-dja", "nl": "de regen"},
      {"it": "la neve", "pron": "la nè-ve", "nl": "de sneeuw"},
      {"it": "il vento", "pron": "il ven-to", "nl": "de wind"},
      {"it": "la nuvola", "pron": "la noe-vo-la", "nl": "de wolk"},
      {"it": "caldo", "pron": "kal-do", "nl": "warm"},
      {"it": "freddo", "pron": "fred-do", "nl": "koud"},
      {"it": "bello", "pron": "bel-lo", "nl": "mooi"},
      {"it": "brutto", "pron": "broet-to", "nl": "slecht"},
      {"it": "piove", "pron": "pjo-ve", "nl": "het regent"},
      {"it": "nevica", "pron": "nè-vie-ka", "nl": "het sneeuwt"},
      {"it": "la primavera", "pron": "la prie-ma-vè-ra", "nl": "de lente"},
      {"it": "l'estate", "pron": "les-taa-te", "nl": "de zomer"},
      {"it": "l'autunno", "pron": "lau-toen-no", "nl": "de herfst"},
      {"it": "l'inverno", "pron": "lien-ver-no", "nl": "de winter"}
    ],
    examples: [
      {"it": "Che tempo fa oggi?", "pron": "kee tem-po fa od-djie", "nl": "Wat voor weer is het vandaag?"},
      {"it": "Oggi fa caldo e c'è il sole.", "pron": "od-djie fa kal-do è tsjè il so-le", "nl": "Vandaag is het warm en schijnt de zon."},
      {"it": "In inverno fa freddo.", "pron": "in in-ver-no fa fred-do", "nl": "In de winter is het koud."},
      {"it": "C'è il sole.", "pron": "tsjè iel so-le", "nl": "De zon schijnt.", "additional": true},
      {"it": "Oggi piove.", "pron": "od-djie pjo-ve", "nl": "Vandaag regent het.", "additional": true},
      {"it": "Oggi fa freddo.", "pron": "od-djie fa fred-do", "nl": "Vandaag is het koud.", "additional": true},
      {"it": "In estate fa caldo.", "pron": "ien es-ta-te fa kal-do", "nl": "In de zomer is het warm.", "additional": true}
    ],
    focus: [
      {"it": "Oggi fa freddo.", "nl": "Vandaag is het koud.", "target": "freddo", "wrong": "caldo", "type": "fill"},
      {"it": "In estate fa caldo.", "nl": "In de zomer is het warm.", "target": "estate", "wrong": "inverno", "type": "fill"}
    ]
  },
  "it-leisure-03": {
    rule: "Mi piace gebruik je bij één ding of een infinitief; mi piacciono bij meerdere dingen. De activiteit is als het ware het onderwerp van piacere.",
    words: [
      {"it": "hobby", "pron": "ob-bie", "nl": "hobby"},
      {"it": "leggere", "pron": "lèd-dje-re", "nl": "lezen"},
      {"it": "disegnare", "pron": "die-ze-nja-re", "nl": "tekenen"},
      {"it": "cucinare", "pron": "koe-tsjie-na-re", "nl": "koken"},
      {"it": "fotografia", "pron": "fo-to-gra-fie-a", "nl": "fotografie"},
      {"it": "giardinaggio", "pron": "djar-die-nad-djo", "nl": "tuinieren"},
      {"it": "collezionare", "pron": "kol-let-tsjo-na-re", "nl": "verzamelen"},
      {"it": "libri", "pron": "lie-brie", "nl": "boeken"}
    ],
    examples: [
      {"it": "Mi piace leggere.", "pron": "mie pja-tsje lèd-dje-re", "nl": "Ik lees graag.", "nlAlt": ["ik hou van lezen", "ik lees graag"]},
      {"it": "Ti piace cucinare?", "pron": "tie pja-tsje koe-tsjie-na-re", "nl": "Kook je graag?"},
      {"it": "Mi piacciono i libri.", "pron": "mie pjat-tsjo-no ie lie-brie", "nl": "Ik vind boeken leuk.", "nlAlt": ["ik hou van boeken"]},
      {"it": "Il mio hobby è il giardinaggio.", "pron": "il mie-o ob-bie è il djar-die-nad-djo", "nl": "Mijn hobby is tuinieren."},
      {"it": "Mi piace cucinare.", "pron": "mie pja-tsje koe-tsjie-na-re", "nl": "Ik kook graag.", "nlAlt": ["ik hou van koken", "ik kook graag"], "additional": true}
    ],
    focus: [
      {"it": "Mi piace cucinare.", "nl": "Ik kook graag.", "target": "cucinare", "wrong": "leggere", "type": "fill"},
      {"it": "Mi piacciono i libri.", "nl": "Ik vind boeken leuk.", "target": "piacciono", "wrong": "piace", "type": "conjugation"}
    ]
  },
  "it-leisure-04": {
    rule: "Ci vediamo is een manier om af te spreken. Con un amico betekent met een vriend; insieme betekent samen. Gebruik ci vediamo alle ... voor het tijdstip.",
    words: [
      {"it": "amico", "pron": "a-mie-ko", "nl": "vriend"},
      {"it": "amica", "pron": "a-mie-ka", "nl": "vriendin"},
      {"it": "incontro", "pron": "in-kon-tro", "nl": "ontmoeting"},
      {"it": "piazza", "pron": "pjat-tsa", "nl": "plein"},
      {"it": "insieme", "pron": "in-sjè-me", "nl": "samen"},
      {"it": "stasera", "pron": "sta-se-ra", "nl": "vanavond"},
      {"it": "domani", "pron": "do-ma-nie", "nl": "morgen"},
      {"it": "libero", "pron": "lie-be-ro", "nl": "vrij"}
    ],
    examples: [
      {"it": "Ci vediamo in piazza.", "pron": "tsjie ve-dja-mo in pjat-tsa", "nl": "We zien elkaar op het plein."},
      {"it": "Sei libero stasera?", "pron": "sej lie-be-ro sta-se-ra", "nl": "Ben je vanavond vrij?"},
      {"it": "Esco con un amico.", "pron": "es-ko kon oen a-mie-ko", "nl": "Ik ga uit met een vriend."},
      {"it": "Domani mangiamo insieme.", "pron": "do-ma-nie man-dja-mo in-sjè-me", "nl": "Morgen eten we samen."},
      {"it": "Ci vediamo alle otto.", "pron": "tsjie ve-dja-mo al-le ot-to", "nl": "We zien elkaar om acht uur.", "additional": true},
      {"it": "Esco con un'amica.", "pron": "es-ko kon oe-na-mie-ka", "nl": "Ik ga uit met een vriendin.", "additional": true}
    ],
    focus: [
      {"it": "Ci vediamo alle otto.", "nl": "We zien elkaar om acht uur.", "target": "otto", "wrong": "nove", "type": "fill"},
      {"it": "Esco con un'amica.", "nl": "Ik ga uit met een vriendin.", "target": "un'amica", "wrong": "amico", "type": "fill"}
    ]
  },
  "it-leisure-05": {
    rule: "Giocare a + sport is een vaste combinatie, bijvoorbeeld gioco a calcio. Giochiamo is de wij-vorm; de h zorgt dat de c als k blijft klinken.",
    words: [
      {"it": "calcio", "pron": "kal-tsjo", "nl": "voetbal"},
      {"it": "tennis", "pron": "ten-nis", "nl": "tennis"},
      {"it": "pallavolo", "pron": "pal-la-vo-lo", "nl": "volleybal"},
      {"it": "squadra", "pron": "skwa-dra", "nl": "team"},
      {"it": "partita", "pron": "par-tie-ta", "nl": "wedstrijd"},
      {"it": "palla", "pron": "pal-la", "nl": "bal"},
      {"it": "campo", "pron": "kam-po", "nl": "sportveld"},
      {"it": "allenamento", "pron": "al-le-na-men-to", "nl": "training"}
    ],
    examples: [
      {"it": "Gioco a calcio.", "pron": "djo-ko a kal-tsjo", "nl": "Ik voetbal."},
      {"it": "Giochiamo a tennis?", "pron": "djo-kja-mo a ten-nis", "nl": "Zullen we tennissen?"},
      {"it": "La partita inizia alle tre.", "pron": "la par-tie-ta ie-nie-tsja al-le tre", "nl": "De wedstrijd begint om drie uur."},
      {"it": "Ho un allenamento domani.", "pron": "o oen al-le-na-men-to do-ma-nie", "nl": "Ik heb morgen een training."},
      {"it": "Gioco a tennis.", "pron": "djo-ko a ten-nies", "nl": "Ik tennis.", "additional": true},
      {"it": "Noi giochiamo a calcio.", "pron": "noj djo-kja-mo a kal-tsjo", "nl": "Wij voetballen.", "additional": true}
    ],
    focus: [
      {"it": "Gioco a tennis.", "nl": "Ik tennis.", "target": "tennis", "wrong": "calcio", "type": "fill"},
      {"it": "Noi giochiamo a calcio.", "nl": "Wij voetballen.", "target": "giochiamo", "wrong": "gioco", "type": "conjugation"}
    ]
  },
  "it-leisure-06": {
    rule: "Vado a + infinitief geeft een activiteit aan. Correre is hardlopen en camminare is wandelen. Ogni giorno geeft aan hoe vaak je iets doet.",
    words: [
      {"it": "camminare", "pron": "kam-mie-na-re", "nl": "wandelen"},
      {"it": "correre", "pron": "kor-re-re", "nl": "hardlopen"},
      {"it": "palestra", "pron": "pa-lès-tra", "nl": "sportschool"},
      {"it": "sentiero", "pron": "sen-tjè-ro", "nl": "wandelpad"},
      {"it": "montagna", "pron": "mon-ta-nja", "nl": "berg"},
      {"it": "esercizio", "pron": "e-zer-tsjie-tsjo", "nl": "oefening"},
      {"it": "bosco", "pron": "bos-ko", "nl": "bos"},
      {"it": "riposo", "pron": "rie-po-zo", "nl": "rust"}
    ],
    examples: [
      {"it": "Vado a camminare nel bosco.", "pron": "va-do a kam-mie-na-re nel bos-ko", "nl": "Ik ga wandelen in het bos."},
      {"it": "Corro ogni giorno.", "pron": "kor-ro on-njie djor-no", "nl": "Ik loop elke dag hard."},
      {"it": "Vado in palestra.", "pron": "va-do in pa-lès-tra", "nl": "Ik ga naar de sportschool."},
      {"it": "Il sentiero è lungo.", "pron": "il sen-tjè-ro è loen-go", "nl": "Het wandelpad is lang."},
      {"it": "Vado a correre nel bosco.", "pron": "va-do a kor-re-re nel bos-ko", "nl": "Ik ga hardlopen in het bos.", "additional": true},
      {"it": "Cammino ogni giorno.", "pron": "kam-mie-no on-njie djor-no", "nl": "Ik wandel elke dag.", "additional": true}
    ],
    focus: [
      {"it": "Vado a correre nel bosco.", "nl": "Ik ga hardlopen in het bos.", "target": "correre", "wrong": "camminare", "type": "fill"},
      {"it": "Cammino ogni giorno.", "nl": "Ik wandel elke dag.", "target": "Cammino", "wrong": "Corro", "type": "conjugation"}
    ]
  },
  "it-leisure-07": {
    rule: "In bicicletta is een vaste uitdrukking voor vervoer per fiets. Una bicicletta is vrouwelijk enkelvoud. Posso + infinitief vraagt naar mogelijkheid.",
    words: [
      {"it": "bicicletta", "pron": "bie-tsjie-klèt-ta", "nl": "fiets"},
      {"it": "casco", "pron": "kas-ko", "nl": "helm"},
      {"it": "pedale", "pron": "pe-da-le", "nl": "pedaal"},
      {"it": "ruota", "pron": "rwo-ta", "nl": "wiel"},
      {"it": "pista ciclabile", "pron": "pies-ta tsjie-kla-bie-le", "nl": "fietspad"},
      {"it": "noleggio", "pron": "no-lèd-djo", "nl": "verhuur"},
      {"it": "freno", "pron": "fre-no", "nl": "rem"},
      {"it": "salita", "pron": "sa-lie-ta", "nl": "helling omhoog"}
    ],
    examples: [
      {"it": "Vado in bicicletta.", "pron": "va-do in bie-tsjie-klèt-ta", "nl": "Ik ga met de fiets."},
      {"it": "Vorrei noleggiare una bicicletta.", "pron": "vor-rèj no-led-dja-re oe-na bie-tsjie-klèt-ta", "nl": "Ik zou graag een fiets huren."},
      {"it": "Dov'è la pista ciclabile?", "pron": "do-vè la pies-ta tsjie-kla-bie-le", "nl": "Waar is het fietspad?"},
      {"it": "Il casco è obbligatorio.", "pron": "il kas-ko è ob-blie-ga-to-rjo", "nl": "De helm is verplicht."},
      {"it": "Posso noleggiare una bicicletta?", "pron": "pos-so no-led-dja-re oe-na bie-tsjie-klet-ta", "nl": "Kan ik een fiets huren?", "additional": true},
      {"it": "La ruota è nuova.", "pron": "la rwo-ta è nwo-va", "nl": "Het wiel is nieuw.", "additional": true}
    ],
    focus: [
      {"it": "Posso noleggiare una bicicletta?", "nl": "Kan ik een fiets huren?", "target": "Posso", "wrong": "Devo", "type": "conjugation"},
      {"it": "La ruota è nuova.", "nl": "Het wiel is nieuw.", "target": "nuova", "wrong": "nuovo", "type": "fill"}
    ]
  },
  "it-leisure-08": {
    rule: "So + infinitief vertelt wat je kunt doordat je het geleerd hebt. Non so + infinitief ontkent die vaardigheid. Gebruik in piscina en in canoa als vaste combinaties.",
    words: [
      {"it": "nuotare", "pron": "nwo-ta-re", "nl": "zwemmen"},
      {"it": "piscina", "pron": "pie-sjie-na", "nl": "zwembad"},
      {"it": "costume", "pron": "kos-toe-me", "nl": "badkleding"},
      {"it": "asciugamano", "pron": "a-sjoe-ga-ma-no", "nl": "handdoek"},
      {"it": "barca", "pron": "bar-ka", "nl": "boot"},
      {"it": "canoa", "pron": "ka-no-a", "nl": "kano"},
      {"it": "acqua", "pron": "ak-kwa", "nl": "water"},
      {"it": "vela", "pron": "ve-la", "nl": "zeil"}
    ],
    examples: [
      {"it": "So nuotare.", "pron": "so nwo-ta-re", "nl": "Ik kan zwemmen."},
      {"it": "Andiamo in piscina.", "pron": "an-dja-mo in pie-sjie-na", "nl": "We gaan naar het zwembad."},
      {"it": "Mi piace andare in canoa.", "pron": "mie pja-tsje an-da-re in ka-no-a", "nl": "Ik ga graag kanoën.", "nlAlt": ["ik hou van kanoën", "ik ga graag met de kano"]},
      {"it": "Ho un asciugamano.", "pron": "o oen a-sjoe-ga-ma-no", "nl": "Ik heb een handdoek."},
      {"it": "Non so nuotare.", "pron": "non so nwo-ta-re", "nl": "Ik kan niet zwemmen.", "additional": true},
      {"it": "Mi piace andare in barca.", "pron": "mie pja-tsje an-da-re ien bar-ka", "nl": "Ik ga graag varen.", "nlAlt": ["ik hou van varen", "ik ga graag met de boot"], "additional": true}
    ],
    focus: [
      {"it": "Non so nuotare.", "nl": "Ik kan niet zwemmen.", "target": "Non", "wrong": "Come", "type": "fill"},
      {"it": "Mi piace andare in barca.", "nl": "Ik ga graag varen.", "target": "barca", "wrong": "canoa", "type": "fill"}
    ]
  },
  "it-leisure-09": {
    rule: "Suonare gebruik je voor een muziekinstrument. De activiteit staat met een lidwoord: suono il pianoforte. Ascoltare la musica heeft geen extra voorzetsel nodig.",
    words: [
      {"it": "musica", "pron": "moe-zie-ka", "nl": "muziek"},
      {"it": "chitarra", "pron": "kie-tar-ra", "nl": "gitaar"},
      {"it": "pianoforte", "pron": "pja-no-for-te", "nl": "piano"},
      {"it": "violino", "pron": "vjo-lie-no", "nl": "viool"},
      {"it": "canzone", "pron": "kan-tso-ne", "nl": "liedje"},
      {"it": "concerto", "pron": "kon-tsjer-to", "nl": "concert"},
      {"it": "cantare", "pron": "kan-ta-re", "nl": "zingen"},
      {"it": "ballare", "pron": "bal-la-re", "nl": "dansen"}
    ],
    examples: [
      {"it": "Suono la chitarra.", "pron": "swo-no la kie-tar-ra", "nl": "Ik speel gitaar."},
      {"it": "Ascolto la musica.", "pron": "as-kol-to la moe-zie-ka", "nl": "Ik luister naar muziek."},
      {"it": "Ti piace ballare?", "pron": "tie pja-tsje bal-la-re", "nl": "Dans je graag?"},
      {"it": "Andiamo a un concerto.", "pron": "an-dja-mo a oen kon-tsjer-to", "nl": "We gaan naar een concert."},
      {"it": "Suono il pianoforte.", "pron": "swo-no iel pja-no-for-te", "nl": "Ik speel piano.", "additional": true},
      {"it": "Mi piace cantare.", "pron": "mie pja-tsje kan-ta-re", "nl": "Ik zing graag.", "nlAlt": ["ik hou van zingen"], "additional": true}
    ],
    focus: [
      {"it": "Suono il pianoforte.", "nl": "Ik speel piano.", "target": "pianoforte", "wrong": "violino", "type": "fill"},
      {"it": "Mi piace cantare.", "nl": "Ik zing graag.", "target": "cantare", "wrong": "ballare", "type": "fill"}
    ]
  },
  "it-leisure-10": {
    rule: "Film verandert niet in het meervoud; un film, due film. Preferisco geeft een voorkeur aan en guardo betekent ik kijk naar.",
    words: [
      {"it": "cinema", "pron": "tsjie-ne-ma", "nl": "bioscoop"},
      {"it": "film", "pron": "film", "nl": "film"},
      {"it": "attore", "pron": "at-to-re", "nl": "acteur"},
      {"it": "attrice", "pron": "at-trie-tsje", "nl": "actrice"},
      {"it": "commedia", "pron": "kom-mè-dja", "nl": "komedie"},
      {"it": "schermo", "pron": "skèr-mo", "nl": "scherm"},
      {"it": "biglietto", "pron": "bie-ljet-to", "nl": "kaartje"},
      {"it": "spettacolo", "pron": "spet-ta-ko-lo", "nl": "voorstelling"}
    ],
    examples: [
      {"it": "Andiamo al cinema?", "pron": "an-dja-mo al tsjie-ne-ma", "nl": "Gaan we naar de bioscoop?"},
      {"it": "Guardo un film.", "pron": "gwar-do oen film", "nl": "Ik kijk een film."},
      {"it": "Preferisco le commedie.", "pron": "pre-fe-ries-ko le kom-mè-dje", "nl": "Ik geef de voorkeur aan komedies."},
      {"it": "Vorrei due biglietti.", "pron": "vor-rèj doe-e bie-ljet-tie", "nl": "Ik zou graag twee kaartjes willen."},
      {"it": "Guardo due film.", "pron": "gwar-do doe-ee fielm", "nl": "Ik kijk twee films.", "additional": true},
      {"it": "Preferisco la commedia.", "pron": "pre-fe-ries-ko la kom-me-dja", "nl": "Ik geef de voorkeur aan de komedie.", "additional": true}
    ],
    focus: [
      {"it": "Guardo due film.", "nl": "Ik kijk twee films.", "target": "due", "wrong": "tre", "type": "fill"},
      {"it": "Preferisco la commedia.", "nl": "Ik geef de voorkeur aan de komedie.", "target": "commedia", "wrong": "canzone", "type": "fill"}
    ]
  },
  "it-leisure-11": {
    rule: "Giocare a kaarten of een spel en giocare con een persoon zijn vaste combinaties. Non staat direct voor het werkwoord. Voglio + infinitief geeft een wens aan.",
    words: [
      {"it": "gioco", "pron": "djo-ko", "nl": "spel"},
      {"it": "carte", "pron": "kar-te", "nl": "kaarten"},
      {"it": "scacchi", "pron": "skak-kie", "nl": "schaken"},
      {"it": "videogioco", "pron": "vie-de-o-djo-ko", "nl": "videospel"},
      {"it": "vincere", "pron": "vien-tsje-re", "nl": "winnen"},
      {"it": "perdere", "pron": "pèr-de-re", "nl": "verliezen"},
      {"it": "regola", "pron": "rè-go-la", "nl": "regel"},
      {"it": "rilassarsi", "pron": "rie-las-sar-sie", "nl": "ontspannen"}
    ],
    examples: [
      {"it": "Giochiamo a carte.", "pron": "djo-kja-mo a kar-te", "nl": "We kaarten."},
      {"it": "Non so giocare a scacchi.", "pron": "non so djo-ka-re a skak-kie", "nl": "Ik kan niet schaken."},
      {"it": "Voglio vincere.", "pron": "vo-ljo vien-tsje-re", "nl": "Ik wil winnen."},
      {"it": "Mi rilasso a casa.", "pron": "mie rie-las-so a ka-za", "nl": "Ik ontspan thuis."},
      {"it": "Non voglio perdere.", "pron": "non vol-jo per-de-re", "nl": "Ik wil niet verliezen.", "additional": true},
      {"it": "Gioco a scacchi.", "pron": "djo-ko a skak-kie", "nl": "Ik schaak.", "additional": true}
    ],
    focus: [
      {"it": "Non voglio perdere.", "nl": "Ik wil niet verliezen.", "target": "perdere", "wrong": "vincere", "type": "fill"},
      {"it": "Gioco a scacchi.", "nl": "Ik schaak.", "target": "scacchi", "wrong": "carte", "type": "fill"}
    ]
  },
  "it-leisure-12": {
    rule: "Per me introduceert je bestelling. Prendo is ik neem. Un bicchiere di geeft de hoeveelheid in een glas aan.",
    words: [
      {"it": "terrazza", "pron": "ter-rat-tsa", "nl": "terras"},
      {"it": "aperitivo", "pron": "a-pe-rie-tie-vo", "nl": "aperitief"},
      {"it": "succo", "pron": "soek-ko", "nl": "sap"},
      {"it": "limonata", "pron": "lie-mo-na-ta", "nl": "limonade"},
      {"it": "olive", "pron": "o-lie-ve", "nl": "olijven"},
      {"it": "patatine", "pron": "pa-ta-tie-ne", "nl": "chips"},
      {"it": "bicchiere", "pron": "biek-kjè-re", "nl": "glas"},
      {"it": "conto", "pron": "kon-to", "nl": "rekening"}
    ],
    examples: [
      {"it": "Per me una limonata.", "pron": "per me oe-na lie-mo-na-ta", "nl": "Voor mij een limonade."},
      {"it": "Prendo un aperitivo.", "pron": "pren-do oen a-pe-rie-tie-vo", "nl": "Ik neem een aperitief."},
      {"it": "Vorrei un po' di olive.", "pron": "vor-rèj oen po die o-lie-ve", "nl": "Ik zou graag wat olijven willen."},
      {"it": "Il conto, per favore.", "pron": "il kon-to per fa-vo-re", "nl": "De rekening, alstublieft."},
      {"it": "Vorrei un bicchiere di succo.", "pron": "vor-rèj oen bik-kje-re die soek-ko", "nl": "Ik zou graag een glas sap willen.", "additional": true},
      {"it": "Prendo una limonata.", "pron": "pren-do oe-na lie-mo-na-ta", "nl": "Ik neem een limonade.", "additional": true}
    ],
    focus: [
      {"it": "Vorrei un bicchiere di succo.", "nl": "Ik zou graag een glas sap willen.", "target": "succo", "wrong": "limonata", "type": "fill"},
      {"it": "Prendo una limonata.", "nl": "Ik neem een limonade.", "target": "limonata", "wrong": "aperitivo", "type": "fill"}
    ]
  },
  "it-leisure-13": {
    rule: "C'è gebruik je voor één ding; ci sono voor meerdere. Panca/panchina betekent bank(je); panchine is het meervoud van panchina.",
    words: [
      {"it": "parco", "pron": "par-ko", "nl": "park"},
      {"it": "prato", "pron": "pra-to", "nl": "grasveld"},
      {"it": "panchina", "pron": "pan-kie-na", "nl": "bankje"},
      {"it": "fontana", "pron": "fon-ta-na", "nl": "fontein"},
      {"it": "cestino", "pron": "tsjes-tie-no", "nl": "mandje"},
      {"it": "coperta", "pron": "ko-per-ta", "nl": "deken"},
      {"it": "panino", "pron": "pa-nie-no", "nl": "belegd broodje"},
      {"it": "ombra", "pron": "om-bra", "nl": "schaduw"}
    ],
    examples: [
      {"it": "Facciamo un picnic nel parco.", "pron": "fat-tsja-mo oen piek-niek nel par-ko", "nl": "We gaan picknicken in het park."},
      {"it": "C'è una fontana.", "pron": "tsjè oe-na fon-ta-na", "nl": "Er is een fontein."},
      {"it": "Ci sono due panchine.", "pron": "tsjie so-no doe-e pan-kie-ne", "nl": "Er zijn twee bankjes."},
      {"it": "Portiamo una coperta.", "pron": "por-tja-mo oe-na ko-per-ta", "nl": "We nemen een deken mee."},
      {"it": "Ci sono tre panchine.", "pron": "tsjie so-no tree pan-kie-ne", "nl": "Er zijn drie bankjes.", "additional": true},
      {"it": "Portiamo un cestino.", "pron": "por-tja-mo oen tsjes-tie-no", "nl": "We nemen een mandje mee.", "additional": true}
    ],
    focus: [
      {"it": "Ci sono tre panchine.", "nl": "Er zijn drie bankjes.", "target": "panchine", "wrong": "panchina", "type": "fill"},
      {"it": "Portiamo un cestino.", "nl": "We nemen een mandje mee.", "target": "cestino", "wrong": "panino", "type": "fill"}
    ]
  },
  "it-leisure-14": {
    rule: "Inizia betekent begint. Bij één kaartje gebruik je costa; bij meer kaartjes costano. Gratuito past zich aan het zelfstandig naamwoord aan.",
    words: [
      {"it": "festival", "pron": "fes-tie-val", "nl": "festival"},
      {"it": "mostra", "pron": "mos-tra", "nl": "tentoonstelling"},
      {"it": "mercatino", "pron": "mer-ka-tie-no", "nl": "marktje"},
      {"it": "ingresso", "pron": "in-grès-so", "nl": "toegang"},
      {"it": "prenotazione", "pron": "pre-no-ta-tsjo-ne", "nl": "reservering"},
      {"it": "posto", "pron": "pos-to", "nl": "plaats"},
      {"it": "gratuito", "pron": "gra-toe-ie-to", "nl": "gratis"},
      {"it": "programma", "pron": "pro-gram-ma", "nl": "programma"}
    ],
    examples: [
      {"it": "A che ora inizia il festival?", "pron": "a ke o-ra ie-nie-tsja il fes-tie-val", "nl": "Hoe laat begint het festival?"},
      {"it": "L'ingresso è gratuito.", "pron": "lin-grès-so è gra-toe-ie-to", "nl": "De toegang is gratis."},
      {"it": "Quanto costano i biglietti?", "pron": "kwan-to kos-ta-no ie bie-ljet-tie", "nl": "Hoeveel kosten de kaartjes?"},
      {"it": "Ho una prenotazione.", "pron": "o oe-na pre-no-ta-tsjo-ne", "nl": "Ik heb een reservering."},
      {"it": "Quanto costa il biglietto?", "pron": "kwan-to kos-ta iel bie-ljet-to", "nl": "Hoeveel kost het kaartje?", "additional": true},
      {"it": "La mostra è gratuita.", "pron": "la mos-tra è gra-toe-ie-ta", "nl": "De tentoonstelling is gratis.", "additional": true}
    ],
    focus: [
      {"it": "Quanto costa il biglietto?", "nl": "Hoeveel kost het kaartje?", "target": "costa", "wrong": "costano", "type": "conjugation"},
      {"it": "La mostra è gratuita.", "nl": "De tentoonstelling is gratis.", "target": "gratuita", "wrong": "gratuito", "type": "fill"}
    ]
  },
  "it-leisure-15": {
    rule: "Ti va di + infinitief is een uitnodiging; volentieri toont dat je graag meegaat. Purtroppo betekent helaas. Possiamo en non posso helpen je om een voorstel te doen of af te slaan.",
    words: [
      {"it": "fine settimana", "pron": "fie-ne set-tie-ma-na", "nl": "weekend"},
      {"it": "invito", "pron": "in-vie-to", "nl": "uitnodiging"},
      {"it": "programma", "pron": "pro-gram-ma", "nl": "programma"},
      {"it": "gita", "pron": "djie-ta", "nl": "uitstapje"},
      {"it": "festa", "pron": "fes-ta", "nl": "feest"},
      {"it": "volentieri", "pron": "vo-len-tjè-rie", "nl": "graag"},
      {"it": "forse", "pron": "for-se", "nl": "misschien"},
      {"it": "purtroppo", "pron": "poer-trop-po", "nl": "helaas"}
    ],
    examples: [
      {"it": "Ti va di fare una gita?", "pron": "tie va die fa-re oe-na djie-ta", "nl": "Heb je zin in een uitstapje?"},
      {"it": "Sì, volentieri!", "pron": "sie vo-len-tjè-rie", "nl": "Ja, graag!"},
      {"it": "Possiamo andare alla festa.", "pron": "pos-sja-mo an-da-re al-la fes-ta", "nl": "We kunnen naar het feest gaan."},
      {"it": "Purtroppo non posso.", "pron": "poer-trop-po non pos-so", "nl": "Helaas kan ik niet."},
      {"it": "Possiamo fare una gita.", "pron": "pos-sja-mo fa-re oe-na djie-ta", "nl": "We kunnen een uitstapje maken.", "additional": true},
      {"it": "Andiamo alla festa domani.", "pron": "an-dja-mo al-la fes-ta do-ma-nie", "nl": "We gaan morgen naar het feest.", "additional": true}
    ],
    focus: [
      {"it": "Possiamo fare una gita.", "nl": "We kunnen een uitstapje maken.", "target": "Possiamo", "wrong": "Dobbiamo", "type": "conjugation"},
      {"it": "Andiamo alla festa domani.", "nl": "We gaan morgen naar het feest.", "target": "domani", "wrong": "stasera", "type": "fill"}
    ]
  }
});
