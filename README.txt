# Octuno – taalapp (testversie 14)

## Nieuwe versie op GitHub zetten

1. Pak de ZIP uit en kopieer de inhoud naar de hoofdmap van de bestaande octuno-repository in GitHub Desktop.
2. Behoud alle mappen en overschrijf de bestanden met dezelfde naam. De Android-workflow en assets zijn inbegrepen.
3. Commit en push naar main. GitHub Pages publiceert de webversie opnieuw; de APK-workflow bouwt en ondertekent de Android-app.
4. Test de webversie en de APK alvorens een nieuwe GitHub Release aan testers te sturen.
5. De bestaande repository secrets voor Android-ondertekening blijven behouden. Genereer geen nieuwe ondertekeningssleutel.

## Indeling

- index.html: appschermen en scriptregistratie
- css/: pixelart-vormgeving en lesinterface
- js/courses.js: zeven taalcursussen/taalwerelden
- js/river-art.js en js/river-map.js: rivierkaarten en kijkversies
- js/lessons/: gewone lesplannen voor zeven talen (multilingual/ voor vijf nieuwe cursussen)
- js/lesson-engine/: de gedeelde lesengine
- assets/worlds/: losse PNG's per wereld en rivier
- assets/branding/flags-background.png: achtergrond op Talen
- tests/: automatische controle van lessen, taalkeuze en kijkkaartnavigatie
- app/: Android-project

Alle zeven cursussen zijn speelbaar: 65 gewone lessen en 30 aanvullende onderdelen per taal.
De vijf nieuwe cursussen zijn in testfase; zie de handleiding voor testtips en regionale taalvarianten.

Lees OCTUNO-TEST-HANDLEIDING.md voor de testprocedure.
