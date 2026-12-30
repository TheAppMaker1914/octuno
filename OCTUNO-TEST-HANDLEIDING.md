# Octuno 2.0 – beta 1

Zie README-BETA1.txt voor de nieuwe functies en update-instructies. De historische testversies hieronder beschrijven de behouden lesinhoud en rivierkaarten.

Deze versie is bedoeld voor besloten bètatests. De nieuwe medailles, leersessies, het woordenboek en fouten oefenen werken lokaal.
De rivieren, Italiaanse afbeeldingen, les-ID's en ondertekenworkflow zijn behouden.
Alle zeven taalwerelden hebben hun eigen afbeeldingen en complete cursusroutes.

## Eerst lokaal testen, zonder GitHub te wijzigen

1. Pak de hele ZIP uit in een **nieuwe map**.
2. Open in die map `index.html` in Chrome of Edge (niet vanuit het ZIP-voorbeeld).
3. Kies een van de zeven talen. Klik op Lessen en open de eerste steen in de Basisrivier: **Tellen van 1 tot 1000**.
4. Lees de uitleg, maak de begeleide opdrachten en daarna de eindtoets.
5. Als de lokale browseropslag niet werkt met een file-URL, kan de map ook
   lokaal worden geopend via een webserver (bijv. vanuit de hoofdmap met
   `python -m http.server 8000`, daarna http://localhost:8000).

Dit verandert de bestaande GitHub-site niet en verwijdert geen opgeslagen
voortgang. Een lokaal geopende kopie heeft meestal een aparte browseropslag.
De ontwikkelaarsmodus is in beta 1 uit de openbare app verwijderd. Alleen de geautomatiseerde Node-testfixture kan alle lessen vrijspelen; in die testomgeving wordt geen echte voortgang opgeslagen.

## Wat nieuw is in testversie 14

Dezelfde twintig eindstad-PNG's uit versie 13 worden nu per oever
afzonderlijk weergegeven. Beide stadshelften zijn 18 kaarteenheden
naar het midden geschoven: de vrije doorgang is 84 in plaats van 120
eenheden breed (30% compacter). De rivier en het waterpatroon zelf,
de originele tekeningen en de posities van Octuno en de eindproefknop
blijven ongewijzigd. De buitenste kaartlaag is even breed gebleven,
zodat de eerder goedgekeurde decoraties niet opnieuw worden geplaatst.
Dit geldt voor alle vier rivieren van Duits, Frans, Spaans, Portugees
en Zweeds; Engels en Italiaans blijven ongewijzigd.

## Wat nieuw is in testversie 13

Duits, Frans, Spaans, Portugees en Zweeds hebben in elk van hun vier
rivieren een eigen nieuw getekende eindstad bij de Grote rivierproef.
De twintig PNG's hebben twee oeverclusters en een volledig transparante
verticale doorgang. Het eigen water van de kaart en de oeverstenen lopen
door die opening. Alleen het korte laatste stukje van de speelbare
rivier wordt rechtgetrokken; de overige bochten, kijkkaarten en
grondtegels blijven hetzelfde. De knop en Octuno volgen de echte
middenlijn. Italiaans en Engels zijn niet visueel aangepast. De lessen,
score, ontgrendeling, voortgang, feedback en APK-ondertekening blijven behouden.

## Wat nieuw is in testversie 12

Duits, Frans, Spaans, Portugees en Zweeds zijn nu complete testcursussen.
Per taal zijn er 65 gewone lessen, 13 Taalhavens, 13 Brugwachtersproeven en
4 Grote rivierproeven: 95 onderdelen per taal. De vijf nieuwe talen hebben
dus samen 325 gewone lessen en 150 aanvullende onderdelen (475 totaal).

- Basisrivier: 20 lessen, 4 Taalhavens, 4 Brugwachtersproeven en een eindproef.
- Vakantie-, Werk- en Vrijetijdrivier: elk 15 lessen, 3 Taalhavens,
  3 Brugwachtersproeven en een eindproef.
- Elke gewone les bevat Nederlandstalige uitleg, woordgroepen, concrete
  voorbeeldzinnen en uitspraakindicaties, 12 begeleide opdrachten en 17
  toetsvragen (20 punten, koppelopdracht telt per combinatie).
- Theorie en context worden per taal geschreven; opdrachten worden uit
  de expliciet behandelde woordgroepen en zinsparen opgebouwd. De
  thematische zinnen gebruiken meerdere grammaticale frames en eigen
  dialoogvoorbeelden. Spaans volgt Spanje, Portugees volgt Portugal.
- Bij alle talen blijft de slaaggrens 70%. Kleine typefouten kunnen een
  half punt opleveren. Bekende verkeerde grammaticale vormen zijn fout.
  Bij getallen staat expliciet "Schrijf dit getal voluit" als alleen een
  getal wordt gevraagd; bij een volledige zin staat dat duidelijk erbij.
- De voortgang wordt apart per taal lokaal opgeslagen. Bestaande Italiaanse
  en Engelse lessen, voortgang, afbeeldingen, feedback en workflow worden
  behouden. De nieuwe lessen worden pas opgebouwd wanneer je een taal kiest.
- De Basisrivier is direct speelbaar. De overige rivieren zijn alvast te
  bekijken; speel ze vrij via de Grote rivierproef van de eigen Basisrivier.
  Gebruik de bestaande ontwikkelaarsmodus om alle lessen direct te testen.
- De vijf nieuwe cursussen zijn testmateriaal, geen gecertificeerde of door
  moedertaalsprekers volledig nagekeken taalcursus. Uitspraakindicaties zijn
  gebaseerd op spellingregels en zijn vooral ondersteunend; accenten,
  liaison, klemtoon, toonaccent en uitzonderingen kunnen afwijken.
  Geldige alternatieve vertalingen kunnen tijdens testen nog ontbreken.

Lesmateriaal: `js/lessons/multilingual/` (basis, vakantie, werk, vrije tijd,
extra praktijksituaties en gedeelde bouwer). Alle brondata werkt offline.

### Aanbevolen testvolgorde
1. Doe les 1 en 2 per taal en controleer getallen, namen en grammatica.
2. Test in iedere taal een Taalhaven, Brugwachtersproef en themales.
3. Controleer bij een kleine typefout of de score klopt en of de juiste
   lesnaam in het feedbackformulier wordt ingevuld als je deze zelf opgeeft.
4. Meld vertaal-, uitspraak- of antwoordvarianten met taal, rivier,
   lesnummer, vraag en eigen antwoord.

## Voorgaande versies (historisch)

### Wat nieuw was in testversie 11

Alle 28 rivierkaarten gebruiken kleinere, naadloos herhalende grondtegels.
De Engelse en Italiaanse grondtegels behouden hun bestaande motieven. De twintig
nieuwe kijkkaarten gebruiken rustiger terreinmaterialen met de losse
landschapsobjecten ongewijzigd. De tegelranden sluiten horizontaal en verticaal
pixel voor pixel aan. De bestaande riviergeometrie, watertextuur, lessen,
voortgang, taalkeuze en feedback blijven onveranderd.

## Wat nieuw is in testversie 10

De nieuwe werelden Duits, Frans, Spaans, Portugees en Zweeds zijn als
**kijkversie** toegevoegd. De 65 gewone lessen en 30 aanvullende onderdelen
per taal voor Engels en Italiaans zijn niet veranderd. De nieuwe werelden
bevatten nog geen lessen, punten, voortgang of ontgrendelingen.

Kies Talen → een nieuwe taal → Bekijk de rivieren. Gebruik ↔ Rivieren
om alle vier landschappen van iedere taal te bekijken, ook de vertakkingen
op de voorvertoning van de Basisrivier. Ieder landschap gebruikt eigen
PNG-terreintextuur en vier unieke landmark-PNG's; steen, water, brug en
taalhaven blijven gedeeld. De kaart is een echte kijkkaart, geen screenshot.

| Taal | Mascotte | Basisrivier | Vakantierivier | Werkrivier | Vrijetijdrivier |
|---|---|---|---|---|---|
| Duits | Tiroler hoed | Beiers landschap | Duits binnenland | Duitse steden | Duitse wintersport |
| Frans | Baret | Franse wijngaarden | Franse kust | Parijs | Franse Alpen |
| Spaans | Cordobés-hoed | Spaans binnenland | Spaanse kust | Barcelona | Spaanse eilanden |
| Portugees | Campino-hoed | Portugees binnenland | Portugese kust | Portugese steden | Portugese watersport |
| Zweeds | Vikinghelm (fantasieontwerp) | Zweeds binnenland | Zweedse bossen en meren | Stockholm | Zweedse wintersport |

Elke nieuwe wereld heeft ook een eigen pixel-art woordmerk, welkomstmascotte,
zwemmende mascotte en headerlandschap. De vlaggenfestivalachtergrond van
het taalkeuzescherm bevat veel verschillende landen, ook nog niet
beschikbare cursussen. De algemene Octuno-branding blijft op Talen staan.

Alle afbeeldingen zijn als losse PNG-bestanden opgenomen in de map
`assets/worlds/`, plus `assets/branding/flags-background.png` en de nieuwe
vlagiconen in `assets/flags/`. De pixel-art is decoratieve illustratie;
de vlaggen in de illustratie zijn gestileerde, niet-officiële symbolen.

De automatische tests controleren alle 20 kijkkaarten, PNG-verwijzingen,
taalwisseling en gescheiden voortgang. De daadwerkelijke mobiele
weergave en Android-APK zijn nog niet op een toestel getest.

## Wat nieuw is in testversie 9

- Engels heeft nu net als Italiaans 65 gewone lessen: 20 in de Basisrivier
  en 15 in elk van de Vakantie-, Werk- en Vrijetijdrivier. Inclusief 13
  Taalhavens, 13 Brugwachtersproeven en 4 Grote rivierproeven zijn er 95
  onderdelen per taal. De eerder geteste eerste vijf Engelse en gewone
  Italiaanse lessen behouden hun inhoud.
- Alle 60 nieuwe Engelse lessen bevatten theorie, woorden met Nederlandse
  uitspraakbenadering, voorbeeldzinnen, 12 begeleide opdrachten en 17
  toetsvragen (20 punten). Brits Engels is het uitgangspunt; bij passende
  opdrachten zijn ook veelgebruikte alternatieven aanvaardbaar.
- Taalhavens in beide talen bevatten nu per les een korte uitleg,
  voorbeeldzin en kernwoorden. De volledige uitleg blijft openklapbaar.
  Er zijn 8 begeleide opdrachten, 16 toetsvragen en 16 punten.
- Brugwachtersproeven in beide talen bevatten ook volledige zinsvertalingen
  in beide richtingen. De 25 punten per proef en 70%-slaaggrens blijven.
  De Grote rivierproeven tellen 70 punten (Basisrivier) of 55 punten
  (overige rivieren).
- De Britse landschappen blijven vooraf te bekijken. Na voltooiing van de
  Basisrivier openen de overige drie rivieren hun lessen volgens de bestaande
  voortgangsregels. In de ontwikkelaarsmodus zijn ze direct te testen.
- Bij feedback zijn naam en een geldig e-mailadres verplicht. De gebruiker
  kan optioneel de taal/rivier/les invullen in het nieuwe veld. Ook het soort
  feedback en bericht blijven verplicht. De bestaande Formspree-bestemming
  en automatische paginacontext zijn behouden. Het testformulier is niet
  echt verzonden naar Formspree tijdens de automatische controles.
- Controleer bij het lokaal testen ook de nieuwe lessen, beide versies van
  Taalhaven en Brugwachtersproef, en het feedbackformulier (laat naam of
  e-mailadres leeg, probeer een onjuist e-mailadres, laat het lesveld leeg).

## Wat nieuw was in testversie 8

- Kies Engels → Lessen → **↔ Rivieren**. De Vakantierivier (Schotse
  Highlands), Werkrivier (Engelse steden) en Vrijetijdsrivier (Engelse dorpen)
  zijn direct als landschap te bekijken. Ook de vertakkingen boven aan de
  Basisrivier openen deze kijkkaarten.
- Voorvertoningen tonen de echte terreintextuur, landschapselementen, brug,
  taalhaven en Octuno, maar geen lesknoppen. Er wordt geen les aangemaakt,
  voltooid of ontgrendeld. De knop Terug naar de Basisrivier brengt je terug.
- Een kijkkaart wordt niet als actieve lesrivier opgeslagen. Na wisselen van
  taal of opnieuw starten blijft de normale rivierkeuze behouden. De
  Italiaanse ontgrendeling, alle lessen, afbeeldingen en toetsregels blijven gelijk.

## Wat nieuw was in testversie 7

- De Engelse wereld heeft een eigen pixel-art achtergrond, Octuno-logo en
  welkomstmascotte met Britse bolhoed, als drie afzonderlijke PNG-bestanden
  in `assets/worlds/english/`.
- Bij het wisselen van taal worden logo, achtergrond en mascotte vervangen.
  De Italiaanse afbeeldingen en het algemene logo bij Talen blijven gelijk.
- De Engelse rivieren krijgen eigen pixel-art terrein en negen losse landschaps-PNG’s per rivier:
  Wales (heuvels, weilanden, schapen en kastelen), Schotse Highlands (bergen,
  lochs, heide en Highland-koeien), Engelse steden (rode baksteen, station,
  dubbeldekker) en Engelse dorpen (Cotswold-huisjes, pub, kerk en dorpsgroen).
- De rivierkeuze toont per Engelse rivier een herkenbaar landschapsicoon.
  De zwemmende Engelse Octuno heeft ook een bolhoed; voor de toekomstige
  grote basisproef is een Britse vestingstad voorbereid. Neutrale water-,
  steen-, brug- en havenafbeeldingen blijven gedeeld.
- Voorlopig is alleen het eerste blok van de Basisrivier speelbaar. De drie
  andere gebieden zijn grafisch voorbereid maar blijven vergrendeld totdat
  hun lessen en de rest van de Engelse Basisrivier zijn toegevoegd.
- De lesinhoud, opdrachten, percentagegrens en voortgang zijn niet gewijzigd.
- Controleer de nieuwe header op mobiel en desktop; kies ook Italiaans en
  daarna opnieuw Engels, om te controleren of alle afbeeldingen wisselen.

## Wat nieuw was in testversie 6

- De app bevat een taalkeuzescherm met twee lokale vlag-afbeeldingen.
  Kies **Talen** in de navigatie om terug te wisselen. De laatst gekozen
  taal wordt lokaal onthouden.
- De Italiaanse voortgang behoudt de oorspronkelijke sleutel
  `octuno_it_progress_v1`. Engels gebruikt `octuno_en_progress_v1`.
  Ook de laatste rivierkeuze wordt per taal apart bewaard.
- Engels heeft een eigen blauw getinte header en eigen begroeting;
  de bestaande pixel-art rivierkaart en mascotte worden hergebruikt.
- Engelse Basisrivier, eerste testblok:
  1. Tellen van 1 tot 1000
  2. Begroeten en kennismaken
  3. Zijn: am, is en are
  4. Lidwoorden en meervoud
  5. Dagelijkse werkwoorden
  Daarna volgen Taalhaven 1 en Brugwachtersproef 1.
- Elke gewone Engelse les heeft 12 begeleide opdrachten en 17 toetsvragen
  (20 punten), grammatica, uitspraak en extra zinscontexten. Alle zeven
  Engelse onderdelen gebruiken de gezamenlijke lesengine en de 70%-grens.
- De andere Engelse lessen en rivieren zijn nadrukkelijk in ontwikkeling.
  Je kunt het testblok volledig afronden, maar de volledige Basisrivier
  is dan nog niet afgerond en de andere rivieren blijven gesloten.
- Britse Engelse vormen zijn het uitgangspunt; bij passende opdrachten
  accepteren we ook veelgebruikte alternatieven, bv. I'm/I am,
  two hundred and fifty/two hundred fifty, forty-two/forty two.
  Een bekende persoonsvormfout zoals she work i.p.v. she works
  krijgt geen half punt als Engelse typefout.
- Nieuwe cursussen kunnen worden toegevoegd in `js/courses.js` met
  eigen lesplannen, eigen IDs, configuratie, voortgang en taalgegevens.
  De 65 Italiaanse lessen zijn niet herschreven.

## Wat nieuw was in testversie 5

- Les 2 leert naast ik/jij ook hij, zij, wij, jullie en zij (meervoud).
  Essere (zijn) én chiamarsi (heten) zijn met de volledige vervoegingen
  uitgelegd. Er zijn nieuwe begroetingen en kennismakingszinnen.
- Alle 64 overige lessen hebben extra lesgebonden inhoud: ruim 300
  aanvullende voorbeeldzinnen en extra woorden en uitdrukkingen.
  De theorie toont deze voordat ze in de opdrachten worden gebruikt.
- De selectie voorkomt identieke Italiaanse of Nederlandse vraagdoelen
  binnen een oefenreeks of eindtoets. Ze geeft nog niet gebruikte stof
  voorrang en verspreidt de inhoud over de beschikbare vormen.
  Sommige woorden of grammaticale patronen keren bewust terug tussen
  begeleid oefenen en toets, maar in verschillende opdrachten.
- Afleiders in meerkeuze wisselen meer en zijn afkomstig uit de lesstof.
  Ook de herhalingen en riviertoetsen vermijden dubbele vraagdoelen.
- De goedgekeurde les 1, de scoregrens, opbouw, kaart en voortgang zijn
  niet gewijzigd. De omvang blijft 12 oefeningen en 17 toetsvragen per
  gewone les; door extra theorie kan de leestijd wel iets toenemen.

## Wat eerder nieuw was

- Eén universele engine: theorie → begeleid oefenen (waar aanwezig) →
  eindtoets → uitslag. De theorie blijft tijdens het oefenen opvraagbaar;
  toetsvragen worden zonder antwoordhints beoordeeld.
- Alle 65 gewone lessen zijn nu vernieuwd binnen hun oorspronkelijke
  thema's. Les 1 behoudt de goedgekeurde inhoud. Elke les heeft 12 begeleide
  opdrachten en 17 toetsopdrachten (20 punten). Vertalingen, woordtegels,
  koppelen, meerkeuze, dialoog, invullen, fouten verbeteren en waar passend
  werkwoordvervoegingen wisselen elkaar af.
- De 64 overige lessen hebben eigen lesplannen met woordenschat,
  voorbeeldzinnen, uitspraak en gerichte grammatica. De bestaande uitleg
  is behouden en uitgebreid. De opbouw van de vragen gebruikt vaste
  sjablonen met lesgebonden inhoud.
- 13 Taalhavens (5 begeleide oefeningen, 16 beoordeelde opdrachten),
  13 Brugwachtersproeven (15 gemengde opdrachten en 10 woordvertalingen)
  en 4 grote rivierproeven zijn aangepast aan de nieuwe lesplannen.
- Meerkeuze en gespreksopties worden iedere keer met Fisher–Yates geschud;
  de oorspronkelijke juiste optie blijft aan de originele index gekoppeld.
- Zinsopbouw met aanklikbare woordtegels; opnieuw ordenen is mogelijk.
  Woorden koppelen: tik links, daarna rechts; tik links op een gemaakte
  koppeling om die te wijzigen.
- Iedere toetsopdracht telt mee. Een correct gekoppeld paar is 1 punt,
  ook bij een deels goed gemaakte koppelopdracht.
- Typen: hoofdletters, gebruikelijke leestekens en extra spaties worden
  genegeerd. Correcte antwoorden en geconfigureerde varianten: 1 punt.
  Eén kleine type- of spelfout in één woord: 0,5 punt (bijv. quatro in plaats
  van quattro). Dit geldt voor geschreven vertalingen, invulopdrachten,
  correcties en vervoegingen, niet voor meerkeuze of woordtegels.
  De controle is bewust voorzichtig met korte woorden, cijfers en
  grammaticale eindklinkers; ze is geen volledige grammatica- of woordenboekcontrole.
  Na afloop zie je de correcte spelling en het halve punt.
- In les 1 is de leeftijdsopdracht ondubbelzinnig: Ho ___ anni. Bij 21
  hoeft alleen ventuno of ventun ingevuld te worden.
- Precies minimaal 70% nodig (geen afronding naar 70%). Dat is 14/20 punten
  in elke gewone les. Oefenen telt niet mee. De grens geldt ook voor samenvattingen
  en riviertoetsen. Een foutieve poging verwijdert eerder behaalde resultaten niet.
- Alle onderdelen gebruiken dezelfde score. Bij typopdrachten kan een
  correcte alternatieve vertaling nog ontbreken. De inhoud is nog niet
  volledig door een docent of moedertaalspreker gecontroleerd. Meld zulke
  varianten, zodat we ze per les kunnen toevoegen.
- Bij verlaten van een nog niet afgeronde les begint een volgende poging
  opnieuw; alleen afgeronde lessen worden opgeslagen, zoals voorheen.

## Zelf te controleren (in echte browser en op Android)

- [ ] Kies Engels, maak een les, wissel naar Italiaans en weer terug: de
      juiste rivierkaart, lesnamen en gescheiden voortgang blijven behouden.
- [ ] Sluit de app en open opnieuw: de laatst gekozen taal is onthouden.
- [ ] Rond de Engelse Brugwachtersproef af: geen ontbrekende les of
      fictieve eindproef, en de verdere Engelse rivieren blijven gesloten.
- [ ] Controleer Amerikaanse/Britse antwoorden en Engelse contracties.
- [ ] Theorie leesbaar, ook op kleine schermen; niet zichtbaar tijdens de eindtoets.
- [ ] Meerkeuze: verschillende posities; de laatste kan ook goed zijn.
- [ ] Tik woorden aan, verwijder een tegel en orden opnieuw.
- [ ] Koppelen: wijzig een koppeling voordat je vastlegt.
- [ ] Typ een antwoord; probeer een andere geldige variant.
- [ ] Probeer quatro in plaats van quattro waar quattro het gevraagde woord is:
      een kleine typfout krijgt 0,5 punt, een echt verkeerd woord niet.
- [ ] Toets bij 14/20 geslaagd, bij 13,5/20 niet geslaagd.
- [ ] Leeftijdsopdracht: vul alleen ventuno of ventun in.
- [ ] Na score: eerst alle antwoorden en uitleg, helemaal onderaan de knoppen Volgende les, Opnieuw proberen en Naar lessenoverzicht.
- [ ] Test lessen uit verschillende rivieren: passen de opdrachten bij de
      theorie? Zijn de uitleg, moeilijkheid en beoordeelde vertalingen goed?
- [ ] Een gewone les: 13/20 onvoldoende, 14/20 voldoende, geschreven
      antwoorden tellen mee.
- [ ] Taalhaven, Brugwachtersproef en grote rivierproef openen.
- [ ] Vier rivieren, kaarten, animaties en terugkeer naar het overzicht.
- [ ] Android-toetsenbord: invoerveld en controleknop bereikbaar.
- [ ] Start de Android-app in vliegtuigmodus; oefenen, toets en voortgang werken.
- [ ] Feedbackformulier bereikbaar (verzenden vereist internet).
- [ ] Controleer of de lengte van de vernieuwde lessen realistisch is.

## Geautomatiseerde tests

Met Node 22 (geen npm-installatie nodig):

    node --test tests/lesson-engine.test.js

De zevenentwintig tests controleren alle 102 beschikbare lesonderdelen (95 Italiaans en 7 Engels), alle acht
opdrachtsoorten, variatie en zichtbare lesstof, de volledige knoppenflow van alle 190 onderdelen, gemengde score, halfpunten, drempel, schudden, dubbele antwoorden,
voortgang, testmodus en de belangrijkste knoppen via een eenvoudige
DOM-testfixture. De tests controleren ook taalwisselen, gescheiden voortgang, opnieuw starten, Engelse antwoordvarianten, de kaartverversingscallback, de juiste wereldafbeeldingen per taal, de vier Britse rivierassetsets en vrije plaatsing rond de rivier en lesknoppen. De navigatietest klikt de drie Britse kijkkaarten open, controleert het echte SVG-landschap structureel en controleert dat de voortgang ongewijzigd blijft. Ze draaien ook vóór de Android-build in GitHub Actions.

Let op: de DOM-fixture is geen echte browser. De SVG-rivierkaart is structureel getest met een numerieke padfixture; de visuele
weergave, daadwerkelijke offline WebView en de fysieke telefoon zijn nog
niet geverifieerd. De lokale Chromium-installatie kon niet worden gestart; er is dus geen visuele browsercontrole uitgevoerd. De APK is hier niet gebouwd of ondertekend.

## Na goedkeuring: de bestaande GitHub-repository bijwerken

Bewaar eerst je originele ZIP. Upload de bestanden uit deze map naar de
bestaande repository, met dezelfde mappenstructuur. Gebruik bij voorkeur
eerst een aparte branch, zodat main en de huidige website intact blijven.

Belangrijkste wijzigingen vanuit de hoofdmap:

- `index.html`
- `css/lesson-engine.css`
- `css/languages.css` (taalkeuze en Engelse header)
- `assets/flags/` (losse vlag-PNG’s)
- `assets/worlds/english/` (Engelse header, mascottes en rivier-PNG’s)
- `js/river-art.js` (vier Britse landschappen en veilige plaatsing)
- `js/courses.js` (taalregister)
- `js/lessons/english/` (alle 65 Engelse lessen en hun planbuilder)
- `js/river-map.js` (kaartverversing en rivierkeuze per taal)
- `js/app.js`
- `js/river-config.js`
- `js/lessons/final-exam.js`
- `js/lessons/lesson01.js`
- `js/lessons/lesson02.js` (uitgebreide theorie over zijn en heten)
- `js/lessons/plans/variation.js` (aanvullende inhoud voor 64 lessen)
- `js/lessons/plans/` (nieuwe map met 64 lesplannen, verdeeld per rivier)
- `js/lessons/lesson-builder.js` (nieuwe omzetting naar opdrachten)
- `js/lesson-engine/` (nieuwe map, vier bestanden)
- `tests/` (nieuwe map)
- `.github/workflows/build-apk.yml`
- `app/build.gradle`
- `app/src/main/assets/` (gesynchroniseerde HTML, CSS en JavaScript)

De bestaande APK-workflow kopieert alle webbestanden en afbeeldingen naar
Android assets, voert eerst de tests uit, bouwt vervolgens de APK en gebruikt
de bestaande ondertekeningssleutel. De pakketnaam is onveranderd.
Android-versie van de huidige ZIP: versionCode 17, versionName 2.0-test14.

Installeer de APK pas na een groene workflow en nadat je de webtest goed vindt.
