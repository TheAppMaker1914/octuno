// Lesplannen: woordenschat, voorbeeldzinnen en gerichte grammatica.
window.OctunoLessonPlans = window.OctunoLessonPlans || {};
Object.assign(window.OctunoLessonPlans, {
  "it-work-01": {
    rule: "Faccio il + beroep is een vaste constructie. Na sono of lavoro come staat het beroep vaak zonder lidwoord. Een werkplaats is officina; met in geef je de werkplek aan.",
    words: [
      {"it": "lavoro", "pron": "la-vo-ro", "nl": "werk"},
      {"it": "mestiere", "pron": "mes-tjè-re", "nl": "beroep"},
      {"it": "meccanico", "pron": "mek-ka-nie-ko", "nl": "monteur"},
      {"it": "impiegato", "pron": "im-pje-ga-to", "nl": "kantoormedewerker"},
      {"it": "operaio", "pron": "o-pe-ra-jo", "nl": "arbeider"},
      {"it": "autista", "pron": "au-ties-ta", "nl": "chauffeur"},
      {"it": "commesso", "pron": "kom-mès-so", "nl": "winkelmedewerker"},
      {"it": "cuoco", "pron": "kwo-ko", "nl": "kok"}
    ],
    examples: [
      {"it": "Faccio il meccanico.", "pron": "fat-tsjo il mek-ka-nie-ko", "nl": "Ik werk als monteur."},
      {"it": "Lavoro in officina.", "pron": "la-vo-ro in of-fie-tsjie-na", "nl": "Ik werk in een werkplaats."},
      {"it": "Che lavoro fai?", "pron": "ke la-vo-ro faj", "nl": "Wat voor werk doe je?"},
      {"it": "Sono autista.", "pron": "so-no au-ties-ta", "nl": "Ik ben chauffeur."},
      {"it": "Sono meccanico.", "pron": "so-no mek-ka-nie-ko", "nl": "Ik ben monteur.", "additional": true},
      {"it": "Lavoro come cuoco.", "pron": "la-vo-ro ko-me kwo-ko", "nl": "Ik werk als kok.", "additional": true}
    ],
    focus: [
      {"it": "Sono meccanico.", "nl": "Ik ben monteur.", "target": "meccanico", "wrong": "autista", "type": "fill"},
      {"it": "Lavoro come cuoco.", "nl": "Ik werk als kok.", "target": "cuoco", "wrong": "commesso", "type": "fill"}
    ]
  },
  "it-work-02": {
    rule: "Questo wijst naar mannelijk enkelvoud, questa naar vrouwelijk enkelvoud. In ufficio geeft aan waar iemand werkt; nella squadra betekent in het team.",
    words: [
      {"it": "collega", "pron": "kol-lè-ga", "nl": "collega"},
      {"it": "responsabile", "pron": "res-pon-sa-bie-le", "nl": "leidinggevende"},
      {"it": "squadra", "pron": "skwa-dra", "nl": "team"},
      {"it": "ufficio", "pron": "oef-fie-tsjo", "nl": "kantoor"},
      {"it": "officina", "pron": "of-fie-tsjie-na", "nl": "werkplaats"},
      {"it": "reparto", "pron": "re-par-to", "nl": "afdeling"},
      {"it": "magazzino", "pron": "ma-gad-dzie-no", "nl": "magazijn"},
      {"it": "azienda", "pron": "a-dzjèn-da", "nl": "bedrijf"}
    ],
    examples: [
      {"it": "Questa è la mia collega.", "pron": "kwes-ta è la mie-a kol-lè-ga", "nl": "Dit is mijn collega."},
      {"it": "Il responsabile è in ufficio.", "pron": "il res-pon-sa-bie-le è in oef-fie-tsjo", "nl": "De leidinggevende is op kantoor."},
      {"it": "Dov'è il magazzino?", "pron": "do-vè il ma-gad-dzie-no", "nl": "Waar is het magazijn?"},
      {"it": "Lavoriamo nella stessa squadra.", "pron": "la-vo-rja-mo nel-la stès-sa skwa-dra", "nl": "We werken in hetzelfde team."},
      {"it": "Questo è il magazzino.", "pron": "kwes-to è iel ma-gat-tsie-no", "nl": "Dit is het magazijn.", "additional": true},
      {"it": "Questa è la nostra officina.", "pron": "kwes-ta è la nos-tra of-fie-tsjie-na", "nl": "Dit is onze werkplaats.", "additional": true}
    ],
    focus: [
      {"it": "Questo è il magazzino.", "nl": "Dit is het magazijn.", "target": "Questo", "wrong": "Questa", "type": "fill"},
      {"it": "Questa è la nostra officina.", "nl": "Dit is onze werkplaats.", "target": "Questa", "wrong": "Questo", "type": "fill"}
    ]
  },
  "it-work-03": {
    rule: "Inizio en finisco geven begin en einde aan. Van ... tot ... druk je uit met dalle ... alle ...; bij één uur all'una. Turno di mattina is ochtenddienst.",
    words: [
      {"it": "turno", "pron": "toer-no", "nl": "dienst"},
      {"it": "orario", "pron": "o-ra-rjo", "nl": "rooster"},
      {"it": "pausa", "pron": "pau-za", "nl": "pauze"},
      {"it": "mattina", "pron": "mat-tie-na", "nl": "ochtend"},
      {"it": "pomeriggio", "pron": "po-me-ried-djo", "nl": "middag"},
      {"it": "straordinario", "pron": "stra-or-die-na-rjo", "nl": "overwerk"},
      {"it": "ferie", "pron": "fè-rje", "nl": "vakantieverlof"},
      {"it": "appuntamento", "pron": "ap-poen-ta-men-to", "nl": "afspraak"}
    ],
    examples: [
      {"it": "Inizio alle otto.", "pron": "ie-nie-tsjo al-le ot-to", "nl": "Ik begin om acht uur."},
      {"it": "Lavoro dalle nove alle cinque.", "pron": "la-vo-ro dal-le no-ve al-le tsjien-kwe", "nl": "Ik werk van negen tot vijf."},
      {"it": "Quando facciamo la pausa?", "pron": "kwan-do fat-tsja-mo la pau-za", "nl": "Wanneer nemen we pauze?"},
      {"it": "Domani ho il turno di mattina.", "pron": "do-ma-nie o il toer-no die mat-tie-na", "nl": "Morgen heb ik de ochtenddienst."},
      {"it": "Finisco alle cinque.", "pron": "fie-nies-ko al-le tsjien-kwe", "nl": "Ik ben om vijf uur klaar.", "additional": true},
      {"it": "Lavoro dalle otto alle quattro.", "pron": "la-vo-ro dal-le ot-to al-le kwat-tro", "nl": "Ik werk van acht tot vier.", "additional": true}
    ],
    focus: [
      {"it": "Finisco alle cinque.", "nl": "Ik ben om vijf uur klaar.", "target": "Finisco", "wrong": "Inizio", "type": "conjugation"},
      {"it": "Lavoro dalle otto alle quattro.", "nl": "Ik werk van acht tot vier.", "target": "dalle", "wrong": "alle", "type": "fill"}
    ]
  },
  "it-work-04": {
    rule: "Vervoeg devo of puoi en laat het werkwoord dat de taak beschrijft in de infinitief. Prima en poi maken de volgorde van taken duidelijk.",
    words: [
      {"it": "compito", "pron": "kom-pie-to", "nl": "taak"},
      {"it": "controllare", "pron": "kon-trol-la-re", "nl": "controleren"},
      {"it": "preparare", "pron": "pre-pa-ra-re", "nl": "voorbereiden"},
      {"it": "pulire", "pron": "poe-lie-re", "nl": "schoonmaken"},
      {"it": "ordinare", "pron": "or-die-na-re", "nl": "ordenen"},
      {"it": "finire", "pron": "fie-nie-re", "nl": "afronden"},
      {"it": "iniziare", "pron": "ie-nie-tsja-re", "nl": "beginnen"},
      {"it": "consegnare", "pron": "kon-se-nja-re", "nl": "afleveren"}
    ],
    examples: [
      {"it": "Devo controllare il lavoro.", "pron": "de-vo kon-trol-la-re il la-vo-ro", "nl": "Ik moet het werk controleren."},
      {"it": "Puoi preparare il materiale?", "pron": "pwoj pre-pa-ra-re il ma-te-rja-le", "nl": "Kun je het materiaal voorbereiden?"},
      {"it": "Prima controllo, poi pulisco.", "pron": "prie-ma kon-trol-lo poj poe-lies-ko", "nl": "Eerst controleer ik, daarna maak ik schoon."},
      {"it": "Quando possiamo iniziare?", "pron": "kwan-do pos-sja-mo ie-nie-tsja-re", "nl": "Wanneer kunnen we beginnen?"},
      {"it": "Devo pulire il magazzino.", "pron": "de-vo poe-lie-re iel ma-gat-tsie-no", "nl": "Ik moet het magazijn schoonmaken.", "additional": true},
      {"it": "Puoi controllare il materiale?", "pron": "pwoj kon-trol-la-re iel ma-te-rja-le", "nl": "Kun je het materiaal controleren?", "additional": true}
    ],
    focus: [
      {"it": "Devo pulire il magazzino.", "nl": "Ik moet het magazijn schoonmaken.", "target": "pulire", "wrong": "controllare", "type": "fill"},
      {"it": "Puoi controllare il materiale?", "nl": "Kun je het materiaal controleren?", "target": "controllare", "wrong": "preparare", "type": "fill"}
    ]
  },
  "it-work-05": {
    rule: "Mi serve gebruik je bij één benodigd voorwerp; mi servono bij meerdere. Un martello is één hamer; due martelli zijn twee hamers.",
    words: [
      {"it": "attrezzo", "pron": "at-tret-tso", "nl": "gereedschap"},
      {"it": "cacciavite", "pron": "kat-tsja-vie-te", "nl": "schroevendraaier"},
      {"it": "martello", "pron": "mar-tel-lo", "nl": "hamer"},
      {"it": "pinza", "pron": "pien-tsa", "nl": "tang"},
      {"it": "chiave", "pron": "kja-ve", "nl": "sleutel"},
      {"it": "bullone", "pron": "boel-lo-ne", "nl": "bout"},
      {"it": "ricambio", "pron": "rie-kam-bjo", "nl": "reserveonderdeel"},
      {"it": "guasto", "pron": "gwas-to", "nl": "storing"}
    ],
    examples: [
      {"it": "Mi serve un cacciavite.", "pron": "mie ser-ve oen kat-tsja-vie-te", "nl": "Ik heb een schroevendraaier nodig."},
      {"it": "Mi servono due bulloni.", "pron": "mie ser-vo-no doe-e boel-lo-nie", "nl": "Ik heb twee bouten nodig."},
      {"it": "Dov'è il martello?", "pron": "do-vè il mar-tel-lo", "nl": "Waar is de hamer?"},
      {"it": "C'è un guasto.", "pron": "tsjè oen gwas-to", "nl": "Er is een storing."},
      {"it": "Mi serve un martello.", "pron": "mie ser-ve oen mar-tel-lo", "nl": "Ik heb een hamer nodig.", "additional": true},
      {"it": "Mi servono due cacciaviti.", "pron": "mie ser-vo-no doe-ee kat-tsja-vie-tie", "nl": "Ik heb twee schroevendraaiers nodig.", "additional": true}
    ],
    focus: [
      {"it": "Mi serve un martello.", "nl": "Ik heb een hamer nodig.", "target": "serve", "wrong": "servono", "type": "conjugation"},
      {"it": "Mi servono due cacciaviti.", "nl": "Ik heb twee schroevendraaiers nodig.", "target": "servono", "wrong": "serve", "type": "conjugation"}
    ]
  },
  "it-work-06": {
    rule: "Quanti hoort bij mannelijke meervouden, quante bij vrouwelijke. C'è geeft enkelvoud aan en ci sono meervoud; scatola wordt scatole.",
    words: [
      {"it": "scaffale", "pron": "skaf-fa-le", "nl": "stelling"},
      {"it": "scatola", "pron": "ska-to-la", "nl": "doos"},
      {"it": "imballaggio", "pron": "im-bal-lad-djo", "nl": "verpakking"},
      {"it": "pallet", "pron": "pal-let", "nl": "pallet"},
      {"it": "scorta", "pron": "skor-ta", "nl": "voorraad"},
      {"it": "inventario", "pron": "in-ven-ta-rjo", "nl": "inventaris"},
      {"it": "pezzo", "pron": "pet-tso", "nl": "stuk"},
      {"it": "codice", "pron": "ko-die-tsje", "nl": "code"}
    ],
    examples: [
      {"it": "Quanti pezzi ci sono?", "pron": "kwan-tie pet-tsie tsjie so-no", "nl": "Hoeveel stuks zijn er?"},
      {"it": "Ci sono tre scatole.", "pron": "tsjie so-no tre ska-to-le", "nl": "Er zijn drie dozen."},
      {"it": "Il codice è sulla scatola.", "pron": "il ko-die-tsje è soel-la ska-to-la", "nl": "De code staat op de doos."},
      {"it": "Dobbiamo fare l'inventario.", "pron": "dob-bja-mo fa-re lin-ven-ta-rjo", "nl": "We moeten de inventaris opmaken."},
      {"it": "Quante scatole ci sono?", "pron": "kwan-te ska-to-le tsjie so-no", "nl": "Hoeveel dozen zijn er?", "additional": true},
      {"it": "Ci sono due pezzi.", "pron": "tsjie so-no doe-ee pet-tsie", "nl": "Er zijn twee stuks.", "additional": true}
    ],
    focus: [
      {"it": "Quante scatole ci sono?", "nl": "Hoeveel dozen zijn er?", "target": "Quante", "wrong": "Quanti", "type": "fill"},
      {"it": "Ci sono due pezzi.", "nl": "Er zijn twee stuks.", "target": "pezzi", "wrong": "pezzo", "type": "fill"}
    ]
  },
  "it-work-07": {
    rule: "A che ora vraagt naar een tijdstip. Da geeft een beginpunt en a een bestemming. Met con il camion zeg je met de vrachtwagen.",
    words: [
      {"it": "camion", "pron": "ka-mjon", "nl": "vrachtwagen"},
      {"it": "furgone", "pron": "foer-go-ne", "nl": "bestelwagen"},
      {"it": "consegna", "pron": "kon-se-nja", "nl": "levering"},
      {"it": "indirizzo", "pron": "in-die-rit-tso", "nl": "adres"},
      {"it": "carico", "pron": "ka-rie-ko", "nl": "lading"},
      {"it": "scarico", "pron": "ska-rie-ko", "nl": "lossing"},
      {"it": "percorso", "pron": "per-kor-so", "nl": "route"},
      {"it": "destinazione", "pron": "des-tie-na-tsjo-ne", "nl": "bestemming"}
    ],
    examples: [
      {"it": "La consegna è per domani.", "pron": "la kon-se-nja è per do-ma-nie", "nl": "De levering is voor morgen."},
      {"it": "Qual è l'indirizzo?", "pron": "kwal è lin-die-rit-tso", "nl": "Wat is het adres?"},
      {"it": "Andiamo con il furgone.", "pron": "an-dja-mo kon il foer-go-ne", "nl": "We gaan met de bestelwagen."},
      {"it": "A che ora arriva il camion?", "pron": "a ke o-ra ar-rie-va il ka-mjon", "nl": "Hoe laat komt de vrachtwagen aan?"},
      {"it": "Andiamo con il camion.", "pron": "an-dja-mo kon iel kam-jon", "nl": "We gaan met de vrachtwagen.", "additional": true},
      {"it": "La consegna è per oggi.", "pron": "la kon-se-nja è per od-djie", "nl": "De levering is voor vandaag.", "additional": true}
    ],
    focus: [
      {"it": "Andiamo con il camion.", "nl": "We gaan met de vrachtwagen.", "target": "camion", "wrong": "furgone", "type": "fill"},
      {"it": "La consegna è per oggi.", "nl": "De levering is voor vandaag.", "target": "oggi", "wrong": "domani", "type": "fill"}
    ]
  },
  "it-work-08": {
    rule: "Bij beleefd aanspreken gebruik je può of desidera. Le betekent in deze voorbeelden voor u. Een preventivo is een offerte; een reclamo is een klacht.",
    words: [
      {"it": "cliente", "pron": "klie-èn-te", "nl": "klant"},
      {"it": "servizio", "pron": "ser-vie-tsjo", "nl": "service"},
      {"it": "richiesta", "pron": "rie-kjès-ta", "nl": "verzoek"},
      {"it": "assistenza", "pron": "as-sies-ten-tsa", "nl": "assistentie"},
      {"it": "reclamo", "pron": "re-kla-mo", "nl": "klacht"},
      {"it": "soluzione", "pron": "so-loe-tsjo-ne", "nl": "oplossing"},
      {"it": "garanzia", "pron": "ga-ran-tsie-a", "nl": "garantie"},
      {"it": "preventivo", "pron": "pre-ven-tie-vo", "nl": "offerte"}
    ],
    examples: [
      {"it": "Buongiorno, posso aiutarla?", "pron": "bwon-djor-no pos-so a-joe-tar-la", "nl": "Goedendag, kan ik u helpen?"},
      {"it": "Ha bisogno di assistenza?", "pron": "a bie-zon-jo die as-sies-ten-tsa", "nl": "Heeft u hulp nodig?"},
      {"it": "Le preparo un preventivo.", "pron": "le pre-pa-ro oen pre-ven-tie-vo", "nl": "Ik maak een offerte voor u."},
      {"it": "Cerchiamo una soluzione.", "pron": "tsjer-kja-mo oe-na so-loe-tsjo-ne", "nl": "We zoeken een oplossing."},
      {"it": "Posso prepararle un preventivo?", "pron": "pos-so pre-pa-rar-le oen pre-ven-tie-vo", "nl": "Kan ik een offerte voor u maken?", "additional": true},
      {"it": "Ha bisogno di una soluzione?", "pron": "aa bie-zo-njo die oe-na so-loe-tsjo-ne", "nl": "Heeft u een oplossing nodig?", "additional": true}
    ],
    focus: [
      {"it": "Posso prepararle un preventivo?", "nl": "Kan ik een offerte voor u maken?", "target": "preventivo", "wrong": "reclamo", "type": "fill"},
      {"it": "Ha bisogno di una soluzione?", "nl": "Heeft u een oplossing nodig?", "target": "soluzione", "wrong": "garanzia", "type": "fill"}
    ]
  },
  "it-work-09": {
    rule: "Pronto is een gebruikelijke telefoonbegroeting. Vorrei maakt een verzoek beleefd. In een beleefde vraag kun je potrebbe + infinitief gebruiken.",
    words: [
      {"it": "telefonata", "pron": "te-le-fo-na-ta", "nl": "telefoongesprek"},
      {"it": "numero", "pron": "noe-me-ro", "nl": "nummer"},
      {"it": "messaggio", "pron": "mes-sad-djo", "nl": "bericht"},
      {"it": "appuntamento", "pron": "ap-poen-ta-men-to", "nl": "afspraak"},
      {"it": "disponibile", "pron": "dies-po-nie-bie-le", "nl": "beschikbaar"},
      {"it": "richiamare", "pron": "rie-kja-ma-re", "nl": "terugbellen"},
      {"it": "confermare", "pron": "kon-fer-ma-re", "nl": "bevestigen"},
      {"it": "annullare", "pron": "an-noel-la-re", "nl": "annuleren"}
    ],
    examples: [
      {"it": "Pronto, buongiorno.", "pron": "pron-to bwon-djor-no", "nl": "Hallo, goedendag."},
      {"it": "Vorrei fissare un appuntamento.", "pron": "vor-rèj fies-sa-re oen ap-poen-ta-men-to", "nl": "Ik zou graag een afspraak maken."},
      {"it": "È disponibile domani?", "pron": "è dies-po-nie-bie-le do-ma-nie", "nl": "Bent u morgen beschikbaar?"},
      {"it": "Potrebbe richiamare più tardi?", "pron": "po-treb-be rie-kja-ma-re pjoe tar-die", "nl": "Zou u later kunnen terugbellen?"},
      {"it": "Vorrei confermare l'appuntamento.", "pron": "vor-rèj kon-fer-ma-re lap-poen-ta-men-to", "nl": "Ik zou graag de afspraak bevestigen.", "additional": true},
      {"it": "Potrebbe richiamare domani?", "pron": "po-treb-be rie-kja-ma-re do-ma-nie", "nl": "Zou u morgen kunnen terugbellen?", "additional": true}
    ],
    focus: [
      {"it": "Vorrei confermare l'appuntamento.", "nl": "Ik zou graag de afspraak bevestigen.", "target": "confermare", "wrong": "annullare", "type": "fill"},
      {"it": "Potrebbe richiamare domani?", "nl": "Zou u morgen kunnen terugbellen?", "target": "domani", "wrong": "oggi", "type": "fill"}
    ]
  },
  "it-work-10": {
    rule: "È obbligatorio geeft aan dat iets als verplicht wordt aangeduid, è vietato dat iets verboden is. Non + infinitief komt vaak op een verbodsbord voor. Dit is taaloefening, geen instructie voor een specifieke werkplek.",
    words: [
      {"it": "sicurezza", "pron": "sie-koe-ret-tsa", "nl": "veiligheid"},
      {"it": "casco", "pron": "kas-ko", "nl": "helm"},
      {"it": "guanti", "pron": "gwan-tie", "nl": "handschoenen"},
      {"it": "occhiali", "pron": "ok-kja-lie", "nl": "bril"},
      {"it": "pericolo", "pron": "pe-rie-ko-lo", "nl": "gevaar"},
      {"it": "segnale", "pron": "se-nja-le", "nl": "signaal"},
      {"it": "emergenza", "pron": "e-mer-djen-tsa", "nl": "noodgeval"},
      {"it": "uscita", "pron": "oe-sjie-ta", "nl": "uitgang"}
    ],
    examples: [
      {"it": "È obbligatorio indossare il casco.", "pron": "è ob-blie-ga-to-rjo in-dos-sa-re il kas-ko", "nl": "Het is verplicht de helm te dragen."},
      {"it": "Attenzione, pericolo!", "pron": "at-ten-tsjo-ne pe-rie-ko-lo", "nl": "Let op, gevaar!"},
      {"it": "Dov'è l'uscita di emergenza?", "pron": "do-vè loe-sjie-ta die e-mer-djen-tsa", "nl": "Waar is de nooduitgang?"},
      {"it": "Non entrare.", "pron": "non en-tra-re", "nl": "Niet naar binnen gaan."},
      {"it": "È vietato entrare.", "pron": "è vje-ta-to en-tra-re", "nl": "Het is verboden naar binnen te gaan.", "additional": true}
    ],
    focus: [
      {"it": "È vietato entrare.", "nl": "Het is verboden naar binnen te gaan.", "target": "vietato", "wrong": "obbligatorio", "type": "fill"},
      {"it": "Dov'è l'uscita di emergenza?", "nl": "Waar is de nooduitgang?", "target": "l'uscita", "wrong": "l'ingresso", "type": "fill"}
    ]
  },
  "it-work-11": {
    rule: "Le scrivo is beleefd en betekent ik schrijf u. Per + infinitief geeft het doel aan. Bij een formele mail gebruik je een beleefde afsluiting zoals cordiali saluti.",
    words: [
      {"it": "posta", "pron": "pos-ta", "nl": "post"},
      {"it": "allegato", "pron": "al-le-ga-to", "nl": "bijlage"},
      {"it": "oggetto", "pron": "od-djet-to", "nl": "onderwerp"},
      {"it": "documento", "pron": "do-koe-men-to", "nl": "document"},
      {"it": "stampante", "pron": "stam-pan-te", "nl": "printer"},
      {"it": "cartella", "pron": "kar-tel-la", "nl": "map"},
      {"it": "riunione", "pron": "rie-oe-njo-ne", "nl": "vergadering"},
      {"it": "risposta", "pron": "ries-pos-ta", "nl": "antwoord"}
    ],
    examples: [
      {"it": "Le scrivo per confermare la riunione.", "pron": "le skrie-vo per kon-fer-ma-re la rie-oe-njo-ne", "nl": "Ik schrijf u om de vergadering te bevestigen."},
      {"it": "Il documento è in allegato.", "pron": "il do-koe-men-to è in al-le-ga-to", "nl": "Het document zit in de bijlage."},
      {"it": "La stampante non funziona.", "pron": "la stam-pan-te non foen-tsjo-na", "nl": "De printer werkt niet."},
      {"it": "Grazie per la risposta.", "pron": "gra-tsje per la ries-pos-ta", "nl": "Bedankt voor het antwoord."},
      {"it": "Le scrivo per confermare l'appuntamento.", "pron": "le skrie-vo per kon-fer-ma-re lap-poen-ta-men-to", "nl": "Ik schrijf u om de afspraak te bevestigen.", "additional": true},
      {"it": "La fattura è in allegato.", "pron": "la fat-toe-ra è ien al-le-ga-to", "nl": "De factuur zit in de bijlage.", "additional": true}
    ],
    focus: [
      {"it": "Le scrivo per confermare l'appuntamento.", "nl": "Ik schrijf u om de afspraak te bevestigen.", "target": "confermare", "wrong": "annullare", "type": "fill"},
      {"it": "La fattura è in allegato.", "nl": "De factuur zit in de bijlage.", "target": "fattura", "wrong": "risposta", "type": "fill"}
    ]
  },
  "it-work-12": {
    rule: "Abbiamo ricevuto is wij hebben ontvangen; l'ordine is de bestelling. Il prezzo include geeft aan dat iets in de prijs is inbegrepen.",
    words: [
      {"it": "ordine", "pron": "or-die-ne", "nl": "bestelling"},
      {"it": "fattura", "pron": "fat-toe-ra", "nl": "factuur"},
      {"it": "pagamento", "pron": "pa-ga-men-to", "nl": "betaling"},
      {"it": "prezzo", "pron": "pret-tso", "nl": "prijs"},
      {"it": "sconto", "pron": "skon-to", "nl": "korting"},
      {"it": "fornitore", "pron": "for-nie-to-re", "nl": "leverancier"},
      {"it": "scadenza", "pron": "ska-den-tsa", "nl": "uiterste datum"},
      {"it": "quantità", "pron": "kwan-tie-ta", "nl": "hoeveelheid"}
    ],
    examples: [
      {"it": "Abbiamo ricevuto l'ordine.", "pron": "ab-bja-mo rie-tsje-voe-to lor-die-ne", "nl": "We hebben de bestelling ontvangen."},
      {"it": "Può mandarmi la fattura?", "pron": "pwo man-dar-mie la fat-toe-ra", "nl": "Kunt u mij de factuur sturen?"},
      {"it": "Qual è la scadenza?", "pron": "kwal è la ska-den-tsa", "nl": "Wat is de uiterste datum?"},
      {"it": "Il prezzo include lo sconto.", "pron": "iel pret-tso ien-kloe-de lo skon-to", "nl": "De prijs is inclusief de korting."},
      {"it": "Abbiamo ricevuto la fattura.", "pron": "ab-bja-mo rie-tsje-voe-to la fat-toe-ra", "nl": "We hebben de factuur ontvangen.", "additional": true}
    ],
    focus: [
      {"it": "Abbiamo ricevuto la fattura.", "nl": "We hebben de factuur ontvangen.", "target": "fattura", "wrong": "ricevuta", "type": "fill"},
      {"it": "Il prezzo include lo sconto.", "nl": "De prijs is inclusief de korting.", "target": "sconto", "wrong": "pagamento", "type": "fill"}
    ]
  },
  "it-work-13": {
    rule: "Secondo me introduceert een persoonlijke mening. Sono d'accordo geeft instemming aan. Gebruik dobbiamo + infinitief om te zeggen wat wij moeten doen.",
    words: [
      {"it": "riunione", "pron": "rie-oe-njo-ne", "nl": "vergadering"},
      {"it": "proposta", "pron": "pro-pos-ta", "nl": "voorstel"},
      {"it": "obiettivo", "pron": "o-bjet-tie-vo", "nl": "doel"},
      {"it": "accordo", "pron": "ak-kor-do", "nl": "overeenstemming"},
      {"it": "piano", "pron": "pja-no", "nl": "plan"},
      {"it": "decisione", "pron": "de-tsjie-zjo-ne", "nl": "besluit"},
      {"it": "risultato", "pron": "rie-zoel-ta-to", "nl": "resultaat"},
      {"it": "priorità", "pron": "prie-o-rie-ta", "nl": "prioriteit"}
    ],
    examples: [
      {"it": "Sono d'accordo.", "pron": "so-no dak-kor-do", "nl": "Ik ben het ermee eens.", "nlAlt": ["ik ben het eens", "ik ben het daarmee eens"]},
      {"it": "Secondo me è una buona proposta.", "pron": "se-kon-do me è oe-na bwo-na pro-pos-ta", "nl": "Volgens mij is het een goed voorstel."},
      {"it": "Qual è la priorità?", "pron": "kwal è la prie-o-rie-ta", "nl": "Wat heeft prioriteit?"},
      {"it": "Dobbiamo fare un piano.", "pron": "dob-bja-mo fa-re oen pja-no", "nl": "We moeten een plan maken."},
      {"it": "Secondo me è una buona decisione.", "pron": "se-kon-do me è oe-na bwo-na de-tsjie-zjo-ne", "nl": "Volgens mij is het een goed besluit.", "additional": true},
      {"it": "Dobbiamo scegliere una priorità.", "pron": "dob-bja-mo sjel-je-re oe-na prjo-rie-ta", "nl": "We moeten een prioriteit kiezen.", "additional": true}
    ],
    focus: [
      {"it": "Secondo me è una buona decisione.", "nl": "Volgens mij is het een goed besluit.", "target": "decisione", "wrong": "proposta", "type": "fill"},
      {"it": "Dobbiamo scegliere una priorità.", "nl": "We moeten een prioriteit kiezen.", "target": "Dobbiamo", "wrong": "Possiamo", "type": "conjugation"}
    ]
  },
  "it-work-14": {
    rule: "Ho lavorato verwijst naar eerdere ervaring. Lavoro qui da due anni betekent dat het werk twee jaar geleden begon en nog voortduurt; gebruik da bij de duur.",
    words: [
      {"it": "colloquio", "pron": "kol-lo-kwjo", "nl": "sollicitatiegesprek"},
      {"it": "curriculum", "pron": "koer-rie-koe-loem", "nl": "cv"},
      {"it": "esperienza", "pron": "es-pe-rjèn-tsa", "nl": "ervaring"},
      {"it": "competenza", "pron": "kom-pe-ten-tsa", "nl": "vaardigheid"},
      {"it": "formazione", "pron": "for-ma-tsjo-ne", "nl": "opleiding"},
      {"it": "contratto", "pron": "kon-trat-to", "nl": "contract"},
      {"it": "stipendio", "pron": "stie-pen-djo", "nl": "salaris"},
      {"it": "candidato", "pron": "kan-die-da-to", "nl": "kandidaat"}
    ],
    examples: [
      {"it": "Ho esperienza come meccanico.", "pron": "o es-pe-rjèn-tsa ko-me mek-ka-nie-ko", "nl": "Ik heb ervaring als monteur."},
      {"it": "Lavoro qui da due anni.", "pron": "la-vo-ro kwie da doe-e an-nie", "nl": "Ik werk hier al twee jaar."},
      {"it": "Ho lavorato in un magazzino.", "pron": "o la-vo-ra-to in oen ma-gad-dzie-no", "nl": "Ik heb in een magazijn gewerkt."},
      {"it": "Vorrei sapere di più sul contratto.", "pron": "vor-rèj sa-pe-re die pjoe soel kon-trat-to", "nl": "Ik zou graag meer over het contract willen weten."},
      {"it": "Ho lavorato come meccanico.", "pron": "oo la-vo-ra-to ko-me mek-ka-nie-ko", "nl": "Ik heb als monteur gewerkt.", "additional": true},
      {"it": "Lavoro qui da tre anni.", "pron": "la-vo-ro kwie da tree an-nie", "nl": "Ik werk hier al drie jaar.", "additional": true}
    ],
    focus: [
      {"it": "Ho lavorato come meccanico.", "nl": "Ik heb als monteur gewerkt.", "target": "lavorato", "wrong": "studiato", "type": "fill"},
      {"it": "Lavoro qui da tre anni.", "nl": "Ik werk hier al drie jaar.", "target": "tre", "wrong": "due", "type": "fill"}
    ]
  },
  "it-work-15": {
    rule: "Ho finito verwijst naar iets dat klaar is. Rimane zegt wat nog over is. Non funziona is een vaste uitdrukking voor iets dat niet werkt.",
    words: [
      {"it": "problema", "pron": "pro-ble-ma", "nl": "probleem"},
      {"it": "ritardo", "pron": "rie-tar-do", "nl": "vertraging"},
      {"it": "errore", "pron": "er-ro-re", "nl": "fout"},
      {"it": "riparazione", "pron": "rie-pa-ra-tsjo-ne", "nl": "reparatie"},
      {"it": "rapporto", "pron": "rap-por-to", "nl": "verslag"},
      {"it": "intervento", "pron": "in-ter-ven-to", "nl": "interventie"},
      {"it": "materiale", "pron": "ma-te-rja-le", "nl": "materiaal"},
      {"it": "verifica", "pron": "ve-rie-fie-ka", "nl": "controle"}
    ],
    examples: [
      {"it": "C'è un problema con il materiale.", "pron": "tsjè oen pro-ble-ma kon il ma-te-rja-le", "nl": "Er is een probleem met het materiaal."},
      {"it": "Ho finito il rapporto.", "pron": "o fie-nie-to il rap-por-to", "nl": "Ik heb het verslag afgerond."},
      {"it": "Rimane una verifica da fare.", "pron": "rie-ma-ne oe-na ve-rie-fie-ka da fa-re", "nl": "Er moet nog één controle worden gedaan."},
      {"it": "Domani continuiamo il lavoro.", "pron": "do-ma-nie kon-tie-noe-ja-mo il la-vo-ro", "nl": "Morgen gaan we verder met het werk."},
      {"it": "Ho finito la verifica.", "pron": "oo fie-nie-to la ve-rie-fie-ka", "nl": "Ik heb de controle afgerond.", "additional": true},
      {"it": "C'è un ritardo nella consegna.", "pron": "tsjè oen rie-tar-do nel-la kon-se-nja", "nl": "Er is vertraging bij de levering.", "additional": true}
    ],
    focus: [
      {"it": "Ho finito la verifica.", "nl": "Ik heb de controle afgerond.", "target": "verifica", "wrong": "riparazione", "type": "fill"},
      {"it": "C'è un ritardo nella consegna.", "nl": "Er is vertraging bij de levering.", "target": "ritardo", "wrong": "errore", "type": "fill"}
    ]
  }
});
