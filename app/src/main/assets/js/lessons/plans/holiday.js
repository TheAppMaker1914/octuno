// Lesplannen: woordenschat, voorbeeldzinnen en gerichte grammatica.
window.OctunoLessonPlans = window.OctunoLessonPlans || {};
Object.assign(window.OctunoLessonPlans, {
  "it-012": {
    rule: "Vorrei is een beleefde wens (ik zou graag willen). Zet het gewenste eten of drinken erachter, eventueel gevolgd door per favore. Una pizza is een hele pizza; dell'acqua betekent wat water. Voor de rekening vraag je il conto.",
    words: [
      {"it": "il pane", "pron": "il paa-ne", "nl": "het brood"},
      {"it": "la pasta", "pron": "la pas-ta", "nl": "de pasta"},
      {"it": "la pizza", "pron": "la piet-sa", "nl": "de pizza"},
      {"it": "il formaggio", "pron": "il for-mad-djo", "nl": "de kaas"},
      {"it": "la carne", "pron": "la kar-ne", "nl": "het vlees"},
      {"it": "il pesce", "pron": "il pesj-sje", "nl": "de vis"},
      {"it": "l'acqua", "pron": "lak-kwa", "nl": "het water"},
      {"it": "il caffè", "pron": "il kaf-fè", "nl": "de koffie"},
      {"it": "il vino", "pron": "il vie-no", "nl": "de wijn"},
      {"it": "il latte", "pron": "il lat-te", "nl": "de melk"},
      {"it": "Per favore", "pron": "per fa-vo-re", "nl": "Alstublieft"},
      {"it": "Il conto", "pron": "il kon-to", "nl": "De rekening", "nlAlt": ["rekening", "de rekening"]},
      {"it": "Il menù", "pron": "il me-noe", "nl": "De menukaart", "itAlt": ["il menu"], "nlAlt": ["het menu", "de menukaart"]},
      {"it": "Un tavolo per due", "pron": "oen taa-vo-lo per doe-e", "nl": "Een tafel voor twee"}
    ],
    examples: [
      {"it": "Per favore", "pron": "per fa-vo-re", "nl": "Alstublieft"},
      {"it": "Il conto", "pron": "il kon-to", "nl": "De rekening", "nlAlt": ["rekening", "de rekening"]},
      {"it": "Il menù", "pron": "il me-noe", "nl": "De menukaart", "itAlt": ["il menu"], "nlAlt": ["het menu", "de menukaart"]},
      {"it": "Quanto costa?", "pron": "kwan-to kos-ta", "nl": "Hoeveel kost het?", "nlAlt": ["hoeveel kost dit", "wat kost het", "wat kost dit"]},
      {"it": "Un tavolo per due", "pron": "oen taa-vo-lo per doe-e", "nl": "Een tafel voor twee"},
      {"it": "Vorrei una pizza, per favore.", "pron": "vor-rèj oe-na piet-sa per fa-vo-re", "nl": "Ik zou graag een pizza willen, alstublieft."},
      {"it": "Vorrei anche dell'acqua.", "pron": "vor-rèj an-ke del-lak-kwa", "nl": "Ik zou ook graag water willen."},
      {"it": "Il conto, per favore.", "pron": "il kon-to per fa-vo-re", "nl": "De rekening, alstublieft."},
      {"it": "Quanto costa la pizza?", "pron": "kwan-to kos-ta la piet-sa", "nl": "Hoeveel kost de pizza?", "additional": true},
      {"it": "Vorrei un caffè, per favore.", "pron": "vor-rèj oen kaf-fè per fa-vo-re", "nl": "Ik zou graag een koffie willen, alstublieft.", "additional": true},
      {"it": "Vorrei una pizza.", "pron": "vor-rèj oe-na piet-sa", "nl": "Ik zou graag een pizza willen.", "nlAlt": ["ik wil graag een pizza", "ik zou graag een pizza willen hebben"], "additional": true}
    ],
    focus: [
      {"it": "Vorrei un caffè, per favore.", "nl": "Ik zou graag een koffie willen, alstublieft.", "target": "caffè", "wrong": "vino", "type": "fill"},
      {"it": "Vorrei una pizza.", "nl": "Ik zou graag een pizza willen.", "target": "una", "wrong": "un", "type": "fill"}
    ]
  },
  "it-016": {
    rule: "Quanto costa? vraag je bij één artikel. Bij betalen gebruik je con la carta (met de kaart) of in contanti (contant). Questa hoort bij vrouwelijk enkelvoud, zoals maglietta; questo bij mannelijk enkelvoud. Vorrei is beleefder dan voglio.",
    words: [
      {"it": "il negozio", "pron": "il ne-got-tsjo", "nl": "de winkel"},
      {"it": "il prezzo", "pron": "il pret-tso", "nl": "de prijs"},
      {"it": "i soldi", "pron": "ie sol-die", "nl": "het geld", "nlAlt": ["geld"]},
      {"it": "la carta", "pron": "la kar-ta", "nl": "de kaart"},
      {"it": "i contanti", "pron": "ie kon-tan-tie", "nl": "contant geld", "nlAlt": ["contanten", "cash"]},
      {"it": "comprare", "pron": "kom-praa-re", "nl": "kopen"},
      {"it": "pagare", "pron": "pa-gaa-re", "nl": "betalen"},
      {"it": "costare", "pron": "kos-taa-re", "nl": "kosten"},
      {"it": "la maglietta", "pron": "la mal-jet-ta", "nl": "het T-shirt"},
      {"it": "i pantaloni", "pron": "ie pan-ta-lo-nie", "nl": "de broek"},
      {"it": "le scarpe", "pron": "le skar-pe", "nl": "de schoenen"},
      {"it": "la giacca", "pron": "la djak-ka", "nl": "de jas"},
      {"it": "la taglia", "pron": "la tal-ja", "nl": "de maat"}
    ],
    examples: [
      {"it": "Quanto costa?", "pron": "kwan-to kos-ta", "nl": "Hoeveel kost het?", "nlAlt": ["hoeveel kost dit", "wat kost het", "wat kost dit"]},
      {"it": "Posso pagare con la carta?", "pron": "pos-so pa-gaa-re kon la kar-ta", "nl": "Kan ik met de kaart betalen?", "nlAlt": ["kan ik pinnen", "kan ik met een kaart betalen", "mag ik met de kaart betalen"]},
      {"it": "Avete una taglia più grande?", "pron": "a-vè-te oe-na tal-ja pjoe gran-de", "nl": "Heeft u een grotere maat?"},
      {"it": "Vorrei comprare questa maglietta.", "pron": "vor-rèj kom-praa-re kwes-ta mal-jet-ta", "nl": "Ik zou dit T-shirt willen kopen."},
      {"it": "Quanto costa la giacca?", "pron": "kwan-to kos-ta la djak-ka", "nl": "Hoeveel kost de jas?", "additional": true},
      {"it": "Posso pagare in contanti?", "pron": "pos-so pa-ga-re ien kon-tan-tie", "nl": "Kan ik contant betalen?", "additional": true},
      {"it": "Vorrei questa giacca.", "pron": "vor-rèj kwes-ta djak-ka", "nl": "Ik zou graag deze jas willen.", "additional": true}
    ],
    focus: [
      {"it": "Posso pagare in contanti?", "nl": "Kan ik contant betalen?", "target": "contanti", "wrong": "carta", "type": "fill"},
      {"it": "Vorrei questa giacca.", "nl": "Ik zou graag deze jas willen.", "target": "questa", "wrong": "questo", "type": "fill"}
    ]
  },
  "it-019": {
    rule: "Ho una prenotazione betekent ik heb een reservering. Vorrei una camera per due notti gebruikt per om de verblijfsduur aan te geven. Met a che ora parte ... vraag je naar de vertrektijd.",
    words: [
      {"it": "il treno", "pron": "il tree-no", "nl": "de trein"},
      {"it": "l'autobus", "pron": "laa-oe-to-boes", "nl": "de bus", "nlAlt": ["de autobus"]},
      {"it": "la macchina", "pron": "la mak-kie-na", "nl": "de auto", "nlAlt": ["de wagen"]},
      {"it": "la bicicletta", "pron": "la bie-tsjie-klet-ta", "nl": "de fiets"},
      {"it": "l'aereo", "pron": "la-e-re-o", "nl": "het vliegtuig"},
      {"it": "il biglietto", "pron": "il bil-jet-to", "nl": "het kaartje", "nlAlt": ["het ticket"]},
      {"it": "la fermata", "pron": "la fer-maa-ta", "nl": "de halte"},
      {"it": "la partenza", "pron": "la par-ten-tsa", "nl": "het vertrek"},
      {"it": "l'arrivo", "pron": "lar-rie-vo", "nl": "de aankomst"},
      {"it": "l'albergo", "pron": "lal-ber-go", "nl": "het hotel", "nlAlt": ["het hotel"]},
      {"it": "la camera", "pron": "la kaa-me-ra", "nl": "de kamer"},
      {"it": "la prenotazione", "pron": "la pre-no-ta-tsjo-ne", "nl": "de reservering"},
      {"it": "la chiave", "pron": "la kjaa-ve", "nl": "de sleutel"},
      {"it": "il bagno", "pron": "il ban-jo", "nl": "de badkamer"},
      {"it": "la colazione", "pron": "la ko-la-tsjo-ne", "nl": "het ontbijt"}
    ],
    examples: [
      {"it": "Ho una prenotazione.", "pron": "oo oe-na pre-no-ta-tsjo-ne", "nl": "Ik heb een reservering."},
      {"it": "A che ora parte il treno?", "pron": "aa kee o-ra par-te il tree-no", "nl": "Hoe laat vertrekt de trein?"},
      {"it": "Vorrei una camera per due notti.", "pron": "vor-rèj oe-na kaa-me-ra per doe-e not-tie", "nl": "Ik wil graag een kamer voor twee nachten.", "nlAlt": ["ik wil graag een kamer voor twee nachten", "ik zou graag een kamer voor twee nachten willen"]},
      {"it": "Ho un biglietto.", "pron": "oo oen bie-ljet-to", "nl": "Ik heb een kaartje.", "additional": true},
      {"it": "Vorrei una camera con bagno.", "pron": "vor-rèj oe-na ka-me-ra kon ban-jo", "nl": "Ik zou graag een kamer met badkamer willen.", "additional": true}
    ],
    focus: [
      {"it": "Ho un biglietto.", "nl": "Ik heb een kaartje.", "target": "un", "wrong": "una", "type": "fill"},
      {"it": "Vorrei una camera con bagno.", "nl": "Ik zou graag een kamer met badkamer willen.", "target": "con", "wrong": "per", "type": "fill"}
    ]
  },
  "it-holiday-04": {
    rule: "Vraag naar één kamer met una camera en naar twee nachten met due notti. Is iets inbegrepen? Gebruik è incluso voor mannelijk enkelvoud en è inclusa voor vrouwelijk enkelvoud.",
    words: [
      {"it": "prenotazione", "pron": "pre-no-ta-tsjo-ne", "nl": "reservering"},
      {"it": "camera", "pron": "ka-me-ra", "nl": "kamer"},
      {"it": "notte", "pron": "not-te", "nl": "nacht"},
      {"it": "colazione", "pron": "ko-la-tsjo-ne", "nl": "ontbijt"},
      {"it": "chiave", "pron": "kja-ve", "nl": "sleutel"},
      {"it": "documento", "pron": "do-koe-men-to", "nl": "identiteitsdocument"},
      {"it": "ascensore", "pron": "a-sjen-so-re", "nl": "lift"},
      {"it": "reception", "pron": "re-sep-sjon", "nl": "receptie"}
    ],
    examples: [
      {"it": "Vorrei una camera per due notti.", "pron": "vor-rèj oe-na ka-me-ra per doe-e not-tie", "nl": "Ik zou graag een kamer voor twee nachten willen.", "nlAlt": ["ik wil graag een kamer voor twee nachten", "ik zou graag een kamer voor twee nachten willen"]},
      {"it": "Ho una prenotazione.", "pron": "o oe-na pre-no-ta-tsjo-ne", "nl": "Ik heb een reservering."},
      {"it": "La colazione è inclusa.", "pron": "la ko-la-tsjo-ne è ien-kloe-za", "nl": "Het ontbijt is inbegrepen.", "additional": true},
      {"it": "Dov'è l'ascensore?", "pron": "do-vè la-sjen-so-re", "nl": "Waar is de lift?"},
      {"it": "Vorrei la chiave, per favore.", "pron": "vor-rèj la kja-ve per fa-vo-re", "nl": "Ik zou graag de sleutel willen, alstublieft.", "additional": true}
    ],
    focus: [
      {"it": "La colazione è inclusa.", "nl": "Het ontbijt is inbegrepen.", "target": "inclusa", "wrong": "incluso", "type": "fill"},
      {"it": "Vorrei la chiave, per favore.", "nl": "Ik zou graag de sleutel willen, alstublieft.", "target": "chiave", "wrong": "camera", "type": "fill"}
    ]
  },
  "it-holiday-05": {
    rule: "Gebruik c'è bij één voorziening en ci sono bij meerdere. Posso gevolgd door de infinitief is een vraag naar toestemming of mogelijkheid.",
    words: [
      {"it": "tenda", "pron": "ten-da", "nl": "tent"},
      {"it": "piazzola", "pron": "pjat-tso-la", "nl": "kampeerplaats"},
      {"it": "camper", "pron": "kam-per", "nl": "camper"},
      {"it": "doccia", "pron": "dot-tsja", "nl": "douche"},
      {"it": "bagno", "pron": "ban-jo", "nl": "toilet"},
      {"it": "corrente", "pron": "kor-ren-te", "nl": "elektriciteit"},
      {"it": "ingresso", "pron": "in-grès-so", "nl": "ingang"},
      {"it": "uscita", "pron": "oe-sjie-ta", "nl": "uitgang"}
    ],
    examples: [
      {"it": "C'è una piazzola libera?", "pron": "tsjè oe-na pjat-tso-la lie-be-ra", "nl": "Is er een vrije kampeerplaats?"},
      {"it": "Ci sono le docce?", "pron": "tsjie so-no le dot-tsje", "nl": "Zijn er douches?"},
      {"it": "Posso montare la tenda qui?", "pron": "pos-so mon-ta-re la ten-da kwie", "nl": "Mag ik hier de tent opzetten?"},
      {"it": "Dov'è l'uscita?", "pron": "do-vè loe-sjie-ta", "nl": "Waar is de uitgang?"},
      {"it": "C'è una doccia?", "pron": "tsjè oe-na dot-tsja", "nl": "Is er een douche?", "additional": true},
      {"it": "Ci sono due piazzole.", "pron": "tsjie so-no doe-ee pjat-tso-le", "nl": "Er zijn twee kampeerplaatsen.", "additional": true}
    ],
    focus: [
      {"it": "C'è una doccia?", "nl": "Is er een douche?", "target": "doccia", "wrong": "tenda", "type": "fill"},
      {"it": "Ci sono due piazzole.", "nl": "Er zijn twee kampeerplaatsen.", "target": "piazzole", "wrong": "piazzola", "type": "fill"}
    ]
  },
  "it-holiday-06": {
    rule: "Een bestelling met twee voorwerpen krijgt e (en). Bij vrouwelijke enkelvoudige woorden zoals spiaggia gebruik je libera; bij mannelijk enkelvoud libero.",
    words: [
      {"it": "spiaggia", "pron": "spjat-tsja", "nl": "strand"},
      {"it": "mare", "pron": "maa-re", "nl": "zee"},
      {"it": "ombrellone", "pron": "om-brel-lo-ne", "nl": "parasol"},
      {"it": "lettino", "pron": "let-tie-no", "nl": "ligbed"},
      {"it": "asciugamano", "pron": "a-sjoe-ga-ma-no", "nl": "handdoek"},
      {"it": "sole", "pron": "so-le", "nl": "zon"},
      {"it": "vento", "pron": "ven-to", "nl": "wind"},
      {"it": "costume", "pron": "kos-toe-me", "nl": "badkleding"}
    ],
    examples: [
      {"it": "Andiamo al mare.", "pron": "an-dja-mo al maa-re", "nl": "We gaan naar zee."},
      {"it": "Vorrei un ombrellone e due lettini.", "pron": "vor-rèj oen om-brel-lo-ne e doe-e let-tie-nie", "nl": "Ik zou graag een parasol en twee ligbedden willen."},
      {"it": "Oggi fa caldo.", "pron": "od-djie fa kal-do", "nl": "Vandaag is het warm."},
      {"it": "La spiaggia è libera.", "pron": "la spjad-dja è lie-be-ra", "nl": "Het strand is vrij toegankelijk.", "additional": true},
      {"it": "Vorrei un lettino.", "pron": "vor-rèj oen let-tie-no", "nl": "Ik zou graag een ligbed willen.", "additional": true}
    ],
    focus: [
      {"it": "Vorrei un lettino.", "nl": "Ik zou graag een ligbed willen.", "target": "lettino", "wrong": "ombrellone", "type": "fill"},
      {"it": "La spiaggia è libera.", "nl": "Het strand is vrij toegankelijk.", "target": "libera", "wrong": "libero", "type": "fill"}
    ]
  },
  "it-holiday-07": {
    rule: "Vada en giri zijn beleefde instructies aan iemand die je niet kent. Al is a + il; al semaforo betekent bij het verkeerslicht.",
    words: [
      {"it": "incrocio", "pron": "in-kro-tsjo", "nl": "kruising"},
      {"it": "semaforo", "pron": "se-ma-fo-ro", "nl": "verkeerslicht"},
      {"it": "ponte", "pron": "pon-te", "nl": "brug"},
      {"it": "piazza", "pron": "pjat-tsa", "nl": "plein"},
      {"it": "destra", "pron": "des-tra", "nl": "rechts"},
      {"it": "sinistra", "pron": "sie-nies-tra", "nl": "links"},
      {"it": "centro", "pron": "tsjen-tro", "nl": "centrum"},
      {"it": "dritto", "pron": "drit-to", "nl": "rechtdoor"}
    ],
    examples: [
      {"it": "Scusi, dov'è la piazza?", "pron": "skoe-zie do-vè la pjat-tsa", "nl": "Pardon, waar is het plein?"},
      {"it": "Vada sempre dritto.", "pron": "va-da sem-pre drit-to", "nl": "Ga steeds rechtdoor."},
      {"it": "Giri a destra al semaforo.", "pron": "djie-rie a des-tra al se-ma-fo-ro", "nl": "Sla rechtsaf bij het verkeerslicht."},
      {"it": "Come arrivo al centro?", "pron": "ko-me ar-rie-vo al tsjen-tro", "nl": "Hoe kom ik bij het centrum?"},
      {"it": "Giri a sinistra al ponte.", "pron": "djie-rie a sie-nies-tra al pon-te", "nl": "Sla linksaf bij de brug.", "additional": true},
      {"it": "Vada dritto fino al semaforo.", "pron": "va-da driet-to fie-no al se-ma-fo-ro", "nl": "Ga rechtdoor tot het verkeerslicht.", "additional": true}
    ],
    focus: [
      {"it": "Giri a sinistra al ponte.", "nl": "Sla linksaf bij de brug.", "target": "sinistra", "wrong": "destra", "type": "fill"},
      {"it": "Vada dritto fino al semaforo.", "nl": "Ga rechtdoor tot het verkeerslicht.", "target": "semaforo", "wrong": "ponte", "type": "fill"}
    ]
  },
  "it-holiday-08": {
    rule: "Parte (vertrekt) en arriva (komt aan) zijn verschillende werkwoorden. Da quale vraagt van welk; a che ora vraagt hoe laat.",
    words: [
      {"it": "binario", "pron": "bie-na-rjo", "nl": "spoor"},
      {"it": "stazione", "pron": "sta-tsjo-ne", "nl": "station"},
      {"it": "orario", "pron": "o-ra-rjo", "nl": "dienstregeling"},
      {"it": "ritardo", "pron": "rie-tar-do", "nl": "vertraging"},
      {"it": "abbonamento", "pron": "ab-bo-na-men-to", "nl": "abonnement"},
      {"it": "cambio", "pron": "kam-bjo", "nl": "overstap"},
      {"it": "destinazione", "pron": "des-tie-na-tsjo-ne", "nl": "bestemming"},
      {"it": "convalida", "pron": "kon-va-lie-da", "nl": "validatie"}
    ],
    examples: [
      {"it": "A che ora parte il treno?", "pron": "a ke o-ra par-te il tre-no", "nl": "Hoe laat vertrekt de trein?"},
      {"it": "Da quale binario parte?", "pron": "da kwa-le bie-na-rjo par-te", "nl": "Van welk spoor vertrekt hij?"},
      {"it": "Il treno è in ritardo.", "pron": "il tre-no è in rie-tar-do", "nl": "De trein heeft vertraging."},
      {"it": "Devo cambiare a Firenze?", "pron": "de-vo kam-bja-re a fie-ren-tse", "nl": "Moet ik in Florence overstappen?"},
      {"it": "Il treno parte dal binario due.", "pron": "iel tree-no par-te dal bie-na-rjo doe-ee", "nl": "De trein vertrekt van spoor twee.", "additional": true},
      {"it": "A che ora arriva il treno?", "pron": "a ke oo-ra ar-rie-va iel tree-no", "nl": "Hoe laat komt de trein aan?", "additional": true}
    ],
    focus: [
      {"it": "Il treno parte dal binario due.", "nl": "De trein vertrekt van spoor twee.", "target": "parte", "wrong": "arriva", "type": "conjugation"},
      {"it": "A che ora arriva il treno?", "nl": "Hoe laat komt de trein aan?", "target": "arriva", "wrong": "parte", "type": "conjugation"}
    ]
  },
  "it-holiday-09": {
    rule: "Met devo vraag je wat je moet doen en met posso wat je mag doen. Pieno betekent vol; fare il pieno is voltanken. Il gasolio is diesel.",
    words: [
      {"it": "noleggio", "pron": "no-led-djo", "nl": "verhuur"},
      {"it": "patente", "pron": "pa-ten-te", "nl": "rijbewijs"},
      {"it": "assicurazione", "pron": "as-sie-koe-ra-tsjo-ne", "nl": "verzekering"},
      {"it": "benzina", "pron": "ben-dzie-na", "nl": "benzine"},
      {"it": "gasolio", "pron": "ga-zo-ljo", "nl": "diesel"},
      {"it": "serbatoio", "pron": "ser-ba-to-jo", "nl": "brandstoftank"},
      {"it": "parcheggio", "pron": "par-ked-djo", "nl": "parkeerplaats"},
      {"it": "pedaggio", "pron": "pe-dad-djo", "nl": "tol"}
    ],
    examples: [
      {"it": "Vorrei noleggiare una macchina.", "pron": "vor-rèj no-led-dja-re oe-na mak-kie-na", "nl": "Ik zou graag een auto willen huren."},
      {"it": "L'assicurazione è inclusa?", "pron": "las-sie-koe-ra-tsjo-ne è in-kloe-za", "nl": "Is de verzekering inbegrepen?"},
      {"it": "Devo fare il pieno?", "pron": "de-vo fa-re il pje-no", "nl": "Moet ik voltanken?"},
      {"it": "Dov'è il parcheggio?", "pron": "do-vè il par-ked-djo", "nl": "Waar is de parkeerplaats?"},
      {"it": "Devo fare il pieno di gasolio.", "pron": "de-vo fa-re iel pje-no die ga-zo-ljo", "nl": "Ik moet diesel voltanken.", "additional": true},
      {"it": "Posso parcheggiare qui?", "pron": "pos-so par-ked-dja-re kwie", "nl": "Mag ik hier parkeren?", "additional": true}
    ],
    focus: [
      {"it": "Devo fare il pieno di gasolio.", "nl": "Ik moet diesel voltanken.", "target": "gasolio", "wrong": "benzina", "type": "fill"},
      {"it": "Posso parcheggiare qui?", "nl": "Mag ik hier parkeren?", "target": "Posso", "wrong": "Devo", "type": "conjugation"}
    ]
  },
  "it-holiday-10": {
    rule: "Een hoeveelheid wordt gevolgd door di en het product. Bij meerdere producten gebruik je costano in plaats van costa. Olive is meervoud van oliva.",
    words: [
      {"it": "mercato", "pron": "mer-ka-to", "nl": "markt"},
      {"it": "bancarella", "pron": "ban-ka-rel-la", "nl": "marktkraam"},
      {"it": "pomodoro", "pron": "po-mo-do-ro", "nl": "tomaat"},
      {"it": "limone", "pron": "lie-mo-ne", "nl": "citroen"},
      {"it": "oliva", "pron": "o-lie-va", "nl": "olijf"},
      {"it": "miele", "pron": "mje-le", "nl": "honing"},
      {"it": "chilo", "pron": "kie-lo", "nl": "kilo"},
      {"it": "sacchetto", "pron": "sak-ket-to", "nl": "zakje"}
    ],
    examples: [
      {"it": "Vorrei un chilo di pomodori.", "pron": "vor-rèj oen kie-lo die po-mo-do-rie", "nl": "Ik zou graag een kilo tomaten willen."},
      {"it": "Quanto costano le olive?", "pron": "kwan-to kos-ta-no le o-lie-ve", "nl": "Hoeveel kosten de olijven?"},
      {"it": "Ha del miele?", "pron": "a del mje-le", "nl": "Heeft u honing?"},
      {"it": "Un sacchetto, per favore.", "pron": "oen sak-ket-to per fa-vo-re", "nl": "Een zakje, alstublieft."},
      {"it": "Vorrei un chilo di limoni.", "pron": "vor-rèj oen kie-lo die lie-mo-nie", "nl": "Ik zou graag een kilo citroenen willen.", "additional": true},
      {"it": "Quanto costa il miele?", "pron": "kwan-to kos-ta iel mje-le", "nl": "Hoeveel kost de honing?", "additional": true}
    ],
    focus: [
      {"it": "Vorrei un chilo di limoni.", "nl": "Ik zou graag een kilo citroenen willen.", "target": "limoni", "wrong": "pomodori", "type": "fill"},
      {"it": "Quanto costa il miele?", "nl": "Hoeveel kost de honing?", "target": "costa", "wrong": "costano", "type": "conjugation"}
    ]
  },
  "it-holiday-11": {
    rule: "In cono betekent in een hoorntje, in coppetta in een bakje. Con en senza veranderen niet; ze geven met en zonder aan.",
    words: [
      {"it": "gelato", "pron": "dje-la-to", "nl": "ijs"},
      {"it": "gusto", "pron": "goes-to", "nl": "smaak"},
      {"it": "cono", "pron": "ko-no", "nl": "hoorntje"},
      {"it": "coppetta", "pron": "kop-pet-ta", "nl": "ijsbakje"},
      {"it": "fragola", "pron": "fra-go-la", "nl": "aardbei"},
      {"it": "pistacchio", "pron": "pies-tak-kjo", "nl": "pistache"},
      {"it": "aperitivo", "pron": "a-pe-rie-tie-vo", "nl": "aperitief"},
      {"it": "bibita", "pron": "bie-bie-ta", "nl": "frisdrank"}
    ],
    examples: [
      {"it": "Vorrei un gelato al pistacchio.", "pron": "vor-rèj oen dje-la-to al pies-tak-kjo", "nl": "Ik zou graag een pistache-ijsje willen."},
      {"it": "In coppetta, per favore.", "pron": "in kop-pet-ta per fa-vo-re", "nl": "In een bakje, alstublieft."},
      {"it": "Posso provare questo gusto?", "pron": "pos-so pro-va-re kwes-to goes-to", "nl": "Mag ik deze smaak proeven?"},
      {"it": "Vorrei una bibita senza ghiaccio.", "pron": "vor-rèj oe-na bie-bie-ta sen-tsa gjat-tsjo", "nl": "Ik zou graag een frisdrank zonder ijsblokjes willen."},
      {"it": "Vorrei un gelato alla fragola.", "pron": "vor-rèj oen dje-la-to al-la fra-go-la", "nl": "Ik zou graag een aardbeienijsje willen.", "additional": true},
      {"it": "Vorrei una bibita con ghiaccio.", "pron": "vor-rèj oe-na bie-bie-ta kon gjat-tsjo", "nl": "Ik zou graag een frisdrank met ijsblokjes willen.", "additional": true}
    ],
    focus: [
      {"it": "Vorrei un gelato alla fragola.", "nl": "Ik zou graag een aardbeienijsje willen.", "target": "fragola", "wrong": "pistacchio", "type": "fill"},
      {"it": "Vorrei una bibita con ghiaccio.", "nl": "Ik zou graag een frisdrank met ijsblokjes willen.", "target": "con", "wrong": "senza", "type": "fill"}
    ]
  },
  "it-holiday-12": {
    rule: "Allergico/allergica past bij de persoon die spreekt. Senza melk is senza latte; contiene vraagt naar aanwezigheid van een ingrediënt. Oefen deze zinnen als taalvoorbeelden, niet als garantie dat een gerecht veilig is.",
    words: [
      {"it": "allergia", "pron": "al-ler-djie-a", "nl": "allergie"},
      {"it": "ingrediente", "pron": "in-gre-djen-te", "nl": "ingrediënt"},
      {"it": "glutine", "pron": "gloe-tie-ne", "nl": "gluten"},
      {"it": "latte", "pron": "lat-te", "nl": "melk"},
      {"it": "uovo", "pron": "wo-vo", "nl": "ei"},
      {"it": "arachide", "pron": "a-ra-kie-de", "nl": "pinda"},
      {"it": "vegetariano", "pron": "ve-dje-ta-rja-no", "nl": "vegetarisch"},
      {"it": "vegetale", "pron": "ve-dje-ta-le", "nl": "plantaardig"}
    ],
    examples: [
      {"it": "Sono allergico alle arachidi.", "pron": "so-no al-ler-djie-ko al-le a-ra-kie-die", "nl": "Ik ben allergisch voor pinda's."},
      {"it": "Questo piatto contiene latte?", "pron": "kwes-to pjat-to kon-tje-ne lat-te", "nl": "Bevat dit gerecht melk?"},
      {"it": "Avete piatti vegetariani?", "pron": "a-ve-te pjat-tie ve-dje-ta-rja-nie", "nl": "Hebben jullie vegetarische gerechten?"},
      {"it": "Vorrei un piatto senza glutine.", "pron": "vor-rèj oen pjat-to sen-tsa gloe-tie-ne", "nl": "Ik zou graag een gerecht zonder gluten willen."},
      {"it": "Sono allergica alle arachidi.", "pron": "so-no al-ler-djie-ka al-le a-ra-kie-die", "nl": "Ik ben allergisch voor pinda's (vrouw).", "additional": true},
      {"it": "Questo piatto contiene uova?", "pron": "kwes-to pjat-to kon-tje-ne wova", "nl": "Bevat dit gerecht eieren?", "additional": true}
    ],
    focus: [
      {"it": "Sono allergica alle arachidi.", "nl": "Ik ben allergisch voor pinda's (vrouw).", "target": "allergica", "wrong": "allergico", "type": "fill"},
      {"it": "Questo piatto contiene uova?", "nl": "Bevat dit gerecht eieren?", "target": "uova", "wrong": "latte", "type": "fill"}
    ]
  },
  "it-holiday-13": {
    rule: "Bij één museum gebruik je è aperto; bij meerdere musea sono aperti. Possiamo + infinitief vraagt of we iets mogen of kunnen doen.",
    words: [
      {"it": "museo", "pron": "moe-ze-o", "nl": "museum"},
      {"it": "castello", "pron": "kas-tel-lo", "nl": "kasteel"},
      {"it": "chiesa", "pron": "kje-za", "nl": "kerk"},
      {"it": "mostra", "pron": "mos-tra", "nl": "tentoonstelling"},
      {"it": "guida", "pron": "gwie-da", "nl": "gids"},
      {"it": "biglietteria", "pron": "bie-ljet-te-rie-a", "nl": "kaartverkoop"},
      {"it": "visita", "pron": "vie-zie-ta", "nl": "bezoek"},
      {"it": "sconto", "pron": "skon-to", "nl": "korting"}
    ],
    examples: [
      {"it": "Il museo è aperto oggi?", "pron": "il moe-ze-o è a-per-to od-djie", "nl": "Is het museum vandaag open?"},
      {"it": "Possiamo visitare il castello?", "pron": "pos-sja-mo vie-zie-ta-re il kas-tel-lo", "nl": "Kunnen we het kasteel bezoeken?"},
      {"it": "Dov'è la biglietteria?", "pron": "do-vè la bie-ljet-te-rie-a", "nl": "Waar is de kaartverkoop?"},
      {"it": "C'è uno sconto?", "pron": "tsjè oe-no skon-to", "nl": "Is er korting?"},
      {"it": "Il museo è chiuso oggi.", "pron": "iel moe-zè-o è kjoe-zo od-djie", "nl": "Het museum is vandaag gesloten.", "additional": true},
      {"it": "Possiamo visitare la chiesa?", "pron": "pos-sja-mo vie-zie-ta-re la kje-za", "nl": "Kunnen we de kerk bezoeken?", "additional": true}
    ],
    focus: [
      {"it": "Il museo è chiuso oggi.", "nl": "Het museum is vandaag gesloten.", "target": "chiuso", "wrong": "aperto", "type": "fill"},
      {"it": "Possiamo visitare la chiesa?", "nl": "Kunnen we de kerk bezoeken?", "target": "chiesa", "wrong": "mostra", "type": "fill"}
    ]
  },
  "it-holiday-14": {
    rule: "Ho perso en ho dimenticato zijn voltooide tijden. Het voorwerp staat erachter. Met ho bisogno di noem je wat je nodig hebt.",
    words: [
      {"it": "portafoglio", "pron": "por-ta-fo-ljo", "nl": "portemonnee"},
      {"it": "passaporto", "pron": "pas-sa-por-to", "nl": "paspoort"},
      {"it": "telefono", "pron": "te-le-fo-no", "nl": "telefoon"},
      {"it": "polizia", "pron": "po-lie-tsie-a", "nl": "politie"},
      {"it": "farmacia", "pron": "far-ma-tsjie-a", "nl": "apotheek"},
      {"it": "aiuto", "pron": "a-joe-to", "nl": "hulp"},
      {"it": "problema", "pron": "pro-ble-ma", "nl": "probleem"},
      {"it": "indirizzo", "pron": "in-die-rit-tso", "nl": "adres"}
    ],
    examples: [
      {"it": "Ho perso il portafoglio.", "pron": "o per-so il por-ta-fo-ljo", "nl": "Ik ben mijn portemonnee kwijtgeraakt."},
      {"it": "Ho dimenticato il telefono.", "pron": "o die-men-tie-ka-to il te-le-fo-no", "nl": "Ik ben mijn telefoon vergeten."},
      {"it": "Mi può aiutare?", "pron": "mie pwo a-joe-ta-re", "nl": "Kunt u mij helpen?", "itAlt": ["può aiutarmi"], "nlAlt": ["kan u mij helpen", "kunt u me helpen"]},
      {"it": "Ho bisogno di aiuto.", "pron": "o bie-zon-jo die a-joe-to", "nl": "Ik heb hulp nodig."},
      {"it": "Ho perso il passaporto.", "pron": "oo per-so iel pas-sa-por-to", "nl": "Ik ben mijn paspoort kwijtgeraakt.", "additional": true},
      {"it": "Ho dimenticato il portafoglio.", "pron": "oo die-men-tie-ka-to iel por-ta-fo-ljo", "nl": "Ik ben mijn portemonnee vergeten.", "additional": true}
    ],
    focus: [
      {"it": "Ho perso il passaporto.", "nl": "Ik ben mijn paspoort kwijtgeraakt.", "target": "passaporto", "wrong": "portafoglio", "type": "fill"},
      {"it": "Ho dimenticato il portafoglio.", "nl": "Ik ben mijn portemonnee vergeten.", "target": "dimenticato", "wrong": "perso", "type": "fill"}
    ]
  },
  "it-holiday-15": {
    rule: "Dobbiamo geldt voor wij, devo voor ik. Prima en più tardi zijn tijdsaanduidingen. Bij afrekenen kan de ricevuta (bon) worden gevraagd of de fattura (factuur).",
    words: [
      {"it": "bagaglio", "pron": "ba-ga-ljo", "nl": "bagage"},
      {"it": "valigia", "pron": "va-lie-dja", "nl": "koffer"},
      {"it": "partenza", "pron": "par-ten-tsa", "nl": "vertrek"},
      {"it": "aeroporto", "pron": "a-e-ro-por-to", "nl": "luchthaven"},
      {"it": "ricevuta", "pron": "rie-tsje-voe-ta", "nl": "bon"},
      {"it": "fattura", "pron": "fat-toe-ra", "nl": "factuur"},
      {"it": "deposito", "pron": "de-po-zie-to", "nl": "opslagruimte"},
      {"it": "ritorno", "pron": "rie-tor-no", "nl": "terugreis"}
    ],
    examples: [
      {"it": "Dobbiamo partire domani.", "pron": "dob-bja-mo par-tie-re do-ma-nie", "nl": "We moeten morgen vertrekken."},
      {"it": "Posso lasciare qui la valigia?", "pron": "pos-so la-sja-re kwie la va-lie-dja", "nl": "Mag ik de koffer hier achterlaten?"},
      {"it": "Vorrei la ricevuta, per favore.", "pron": "vor-rèj la rie-tsje-voe-ta per fa-vo-re", "nl": "Ik zou graag de bon willen, alstublieft."},
      {"it": "Come arrivo all'aeroporto?", "pron": "ko-me ar-rie-vo al-la-e-ro-por-to", "nl": "Hoe kom ik bij de luchthaven?"},
      {"it": "Dobbiamo partire prima.", "pron": "dob-bja-mo par-tie-re prie-ma", "nl": "We moeten eerder vertrekken.", "additional": true},
      {"it": "Vorrei la fattura, per favore.", "pron": "vor-rèj la fat-toe-ra per fa-vo-re", "nl": "Ik zou graag de factuur willen, alstublieft.", "additional": true}
    ],
    focus: [
      {"it": "Dobbiamo partire prima.", "nl": "We moeten eerder vertrekken.", "target": "prima", "wrong": "domani", "type": "fill"},
      {"it": "Vorrei la fattura, per favore.", "nl": "Ik zou graag de factuur willen, alstublieft.", "target": "fattura", "wrong": "ricevuta", "type": "fill"}
    ]
  }
});
