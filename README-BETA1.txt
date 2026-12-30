OCTUNO 2.0 BETA 1 – UPDATE
==========================

Deze update is gemaakt op basis van Octuno-2.0-test14.
Android: applicationId blijft nl.italiaansleren.app.
Versie: 2.0-beta1, versionCode 18.

INSTALLEREN IN DE BESTAANDE REPOSITORY
-------------------------------------
1. Maak bij voorkeur een aparte testbranch of een lokale kopie van je
   bijgewerkte Octuno-repository in GitHub Desktop.
2. Pak deze update-ZIP uit. Kopieer ALLE inhoud rechtstreeks naar de
   hoofdmap van de bestaande repository, waar index.html al staat.
   Overschrijf dezelfde bestanden. Behoud alle bestaande mappen, met name
   assets/ en .github/. Deze ZIP bevat alleen nieuwe/gewijzigde bestanden.
3. Controleer in GitHub Desktop de gewijzigde bestanden. De workflow
   .github/workflows/build-apk.yml is bewust niet inbegrepen. Zo blijft de
   nieuwste automatische APK-releaseworkflow en bestaande signing behouden.
4. Test lokaal eerst index.html (of draai in de hoofdmap een lokale
   webserver met python -m http.server 8000 en open localhost:8000).
5. Als alles goed werkt: commit de wijzigingen en push naar main.
   Let op: een push naar main kan automatisch de bestaande APK-release
   en downloadlink bijwerken. Doe dit pas als je klaar bent voor die update.
6. Wacht tot de workflow 'Bouw Android APK' groen is. Installeer de nieuwe
   ondertekende APK als update, dus verwijder de bestaande app niet.
   Controleer eerst of je bestaande lesvoortgang er nog is.

WAT IS NIEUW?
-------------
- Eerste bezoek: Octuno verwelkomt je, legt de rivieren uit en vraagt
  een dagdoel (1, 2 of 3 leersessies). Daarna kies je de taal.
- Home: dagdoel, streak, persoonlijk record, totaal aantal leerdagen.
  Een afgeronde lespoging (ook bij zakken) of afgeronde foutenronde telt
  als één sessie. Een streakdag vereist minstens één leersessie.
  Deze gegevens beginnen bij de eerste sessie in deze beta; oudere
  afrondingen bevatten geen datum en worden niet achteraf ingevuld.
- Woordenboek: zoek in de behandelde woorden en korte uitdrukkingen van
  reeds behaalde gewone lessen, met bestaande vertaling en uitspraak.
  Elke taal heeft zijn eigen woordenboek.
- Fouten oefenen: oefen maximaal tien eerder fout beantwoorde opdrachten
  per ronde, inclusief kleine spelfouten. Bij oefenopdrachten wordt een
  fout direct geregistreerd; bij eindtoetsen pas na het resultaat.
  Helemaal goed = uit de lijst. De oefenmodus verandert de lesscores niet.
- Voortgang: vijf medailles (eerste les, 7 dagen, 100 woorden, foutloze
  eindtoets, grote rivierproef). Woorden en riviermedailles per taal;
  streak is appbreed. Een foutloze toets wordt vanaf deze beta bijgehouden.
- Instellingen: wijzig leerdoel, zet Octuno's begeleidende berichtjes aan/uit,
  bekijk versie en privacyinformatie, maak een lokale tekstback-up.
  De back-up bevat alle zeven talen. Herstellen voegt voortgang samen,
  gebruikt hoogste dagtellingen en neemt dagdoel/berichtjes over.
  Oude fouten kunnen door een oudere back-up opnieuw in de lijst komen.
  Huidige taal blijft geselecteerd. Kopieer/plak werkt ook zonder
  automatische downloadfunctie; bewaar de tekst op een veilige plek.
- Octuno gebruikt bestaande wereldmascottes en begeleidt je bij de
  rivier, theorie, oefenfeedback en eindresultaten.
- Publieke ontwikkelaarsmodus is uitgeschakeld. Les-ID's, scores,
  wereldkunst, configuratie, feedbackformulier en opslag van behaalde
  lessen zijn behouden. Geen advertenties, accounts of cloudopslag.

TESTEN OP JE TELEFOON
--------------------
[ ] Open de app als nieuwe gebruiker (op een ander toestel of aparte browser,
    niet door jouw hoofdapp te verwijderen). Kies taal en leerdoel.
[ ] Open een gewone les en beantwoord één oefenvraag bewust fout.
[ ] Rond een les af; check woordenboek en zoek op vreemde taal/Nederlands.
[ ] Bekijk Fouten oefenen. Los dezelfde opdracht goed op; hij verdwijnt.
[ ] Bekijk dagdoel, leerreeks en medailles. Wissel van taal.
[ ] Sluit open en heropen; controleer dat alles bewaard blijft.
[ ] Maak een back-up en bewaar die; herstel in een afzonderlijke testkopie.
[ ] Zet Octuno-berichtjes uit en weer aan.
[ ] Test zonder internet, inclusief de nieuwe functies.
[ ] Test met een geopend toetsenbord en controleer de schermranden.
[ ] Stuur eventueel een eigen testfeedback (internet nodig).
[ ] Controleer Android-update over de vorige ondertekende APK.

AUTOMATISCHE TESTS
------------------
node --test tests/lesson-engine.test.js

Er zijn vijf extra bètatests toegevoegd aan hetzelfde bestand dat de
GitHub Actions-workflow al uitvoert. Ze behandelen de dagreeks, het
woordenboek in zeven talen, foutregistratie, oefenknoppen en import/export.
De oorspronkelijke automatische tests behouden de controle van alle
665 lesonderdelen en rivierkaartbestanden. Een echte Android-toesteltest
en visuele controle blijven nodig vóór de release.
