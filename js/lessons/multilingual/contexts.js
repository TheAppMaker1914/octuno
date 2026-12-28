/* Extra handgeschreven situaties per themales: echte verzoeken, vragen,
 * reacties en beschrijvingen naast de zinsbouw met geoefende woordgroepen. */
(function(M){
const C=(river,n,source)=>M.context(river,n,source);
C("holiday",1,`
Heeft u een tafel voor twee?|[Haben>Hat] Sie einen Tisch für zwei?|[Avez-vous>A-t-il] une table pour deux?|¿[Tiene>Tienes] una mesa para dos?|[Tem>Tens] uma mesa para duas pessoas?|[Har>Ha] ni ett bord för två?
De rekening, alstublieft.|Die Rechnung, bitte.|L'addition, s'il vous plaît.|La cuenta, por favor.|A conta, por favor.|Notan, tack.
`);
C("holiday",2,`
Zonder suiker, alstublieft.|[Ohne>Mit] Zucker, bitte.|[Sans>Avec] sucre, s'il vous plaît.|[Sin>Con] azúcar, por favor.|[Sem>Com] açúcar, por favor.|[Utan>Med] socker, tack.
Ik wil graag een kop koffie.|Ich hätte gern eine Tasse Kaffee.|Je voudrais une tasse de café.|Quisiera una taza de café.|Queria uma chávena de café.|Jag skulle vilja ha en kopp kaffe.
`);
C("holiday",3,`
Hoeveel kost deze jas?|Wie viel [kostet>kosten] diese Jacke?|Combien [coûte>coûtent] cette veste?|¿Cuánto [cuesta>cuestan] esta chaqueta?|Quanto [custa>custam] este casaco?|Hur mycket [kostar>kosta] den här jackan?
Heeft u een grotere maat?|Haben Sie eine größere Größe?|Avez-vous une taille plus grande?|¿Tiene una talla más grande?|Tem um tamanho maior?|Har ni en större storlek?
`);
C("holiday",4,`
Is het ontbijt inbegrepen?|[Ist>Sind] das Frühstück inklusive?|Le petit-déjeuner est-il [inclus>incluse]?|¿Está [incluido>incluida] el desayuno?|O pequeno-almoço está [incluído>incluída]?|[Ingår>Ingå] frukosten?
Ik heb een reservering op naam van Anna.|Ich habe eine Reservierung auf den Namen Anna.|J'ai une réservation au nom d'Anna.|Tengo una reserva a nombre de Ana.|Tenho uma reserva em nome de Ana.|Jag har en bokning i Annas namn.
`);
C("holiday",5,`
Waar is de waterkraan?|Wo [ist>sind] der Wasserhahn?|Où [est>sont] le robinet?|¿Dónde [está>están] el grifo?|Onde [fica>ficam] a torneira?|Var [finns>finnas] vattenkranen?
Er is plaats voor twee tenten.|Es gibt Platz für zwei Zelte.|Il y a de la place pour deux tentes.|Hay sitio para dos tiendas.|Há espaço para duas tendas.|Det finns plats för två tält.
`);
C("holiday",6,`
Het strand is dichtbij.|Der Strand ist [nah>fern].|La plage est [proche>loin].|La playa está [cerca>lejos].|A praia fica [perto>longe].|Stranden ligger [nära>långt] här.~Stranden ligger nära.
Vandaag is de zee rustig.|Heute ist das Meer ruhig.|Aujourd'hui, la mer est calme.|Hoy el mar está tranquilo.|Hoje o mar está calmo.|I dag är havet lugnt.
`);
C("holiday",7,`
Sla bij de brug rechtsaf.|[Bieg>Biegen] an der Brücke rechts ab.|Tournez à [droite>gauche] au pont.|Gire a la [derecha>izquierda] en el puente.|Vire à [direita>esquerda] na ponte.|Sväng [höger>vänster] vid bron.
Is het centrum ver weg?|Ist das Zentrum weit weg?|Le centre-ville est-il loin?|¿Está lejos el centro?|O centro fica longe?|Ligger centrum långt bort?
`);
C("holiday",8,`
Vanaf welk perron vertrekt de trein?|Von welchem Bahnsteig [fährt>fahren] der Zug ab?|De quel quai [part>partent] le train?|¿De qué andén [sale>salen] el tren?|De que plataforma [parte>partem] o comboio?|Från vilken perrong [går>gå] tåget?
Een enkele reis naar het centrum, alstublieft.|Eine einfache Fahrt ins Zentrum, bitte.|Un aller simple pour le centre, s'il vous plaît.|Un billete de ida al centro, por favor.|Um bilhete só de ida para o centro, por favor.|En enkelbiljett till centrum, tack.
`);
C("holiday",9,`
Is de helm inbegrepen?|[Ist>Sind] der Helm inbegriffen?|Le casque est-il [inclus>incluse]?|¿Está [incluido>incluida] el casco?|O capacete está [incluído>incluída]?|[Ingår>Ingå] hjälmen?
Wanneer moet ik de auto terugbrengen?|Wann muss ich das Auto zurückbringen?|Quand dois-je rendre la voiture?|¿Cuándo tengo que devolver el coche?|Quando tenho de devolver o carro?|När måste jag lämna tillbaka bilen?
`);
C("holiday",10,`
Hoeveel kost een kilo tomaten?|Wie viel [kostet>kosten] ein Kilo Tomaten?|Combien [coûte>coûtent] un kilo de tomates?|¿Cuánto [cuesta>cuestan] un kilo de tomates?|Quanto [custa>custam] um quilo de tomates?|Hur mycket [kostar>kosta] ett kilo tomater?
Deze appels zijn vers.|Diese Äpfel sind frisch.|Ces pommes sont fraîches.|Estas manzanas son frescas.|Estas maçãs são frescas.|De här äpplena är färska.
`);
C("holiday",11,`
Is er buiten nog een tafel vrij?|[Ist>Sind] draußen noch ein Tisch frei?|Est-ce qu'il y [a>ont] encore une table libre dehors?|¿[Hay>Está] una mesa libre fuera?|[Há>Hão] uma mesa livre lá fora?|[Finns>Finnas] det ett ledigt bord ute?
Ik neem een stuk taart.|Ich nehme ein Stück Kuchen.|Je prends une part de gâteau.|Tomo un trozo de tarta.|Quero uma fatia de bolo.|Jag tar en bit tårta.
`);
C("holiday",12,`
Zitten er noten in dit gerecht?|[Sind>Ist] Nüsse in diesem Gericht?|Est-ce qu'il y [a>ont] des fruits à coque dans ce plat?|¿Este plato [lleva>llevan] frutos secos?|Este prato [tem>têm] frutos secos?|[Finns>Finnas] det nötter i den här rätten?
Ik ben allergisch voor melk.|Ich bin allergisch gegen Milch.|Je suis allergique au lait.|Soy alérgico a la leche.~Soy alérgica a la leche.|Sou alérgico ao leite.~Sou alérgica ao leite.|Jag är allergisk mot mjölk.
`);
C("holiday",13,`
Hoe laat gaat het museum open?|Um wie viel Uhr [öffnet>öffnen] das Museum?|À quelle heure [ouvre>ouvrent] le musée?|¿A qué hora [abre>abren] el museo?|A que horas [abre>abrem] o museu?|Vilken tid [öppnar>öppna] museet?
De rondleiding duurt een uur.|Die Führung dauert eine Stunde.|La visite guidée dure une heure.|La visita guiada dura una hora.|A visita guiada dura uma hora.|Den guidade turen tar en timme.
`);
C("holiday",14,`
Ik ben mijn portemonnee kwijt.|Ich habe meinen Geldbeutel [verloren>verlieren].|J'ai [perdu>perdre] mon portefeuille.|He [perdido>perder] mi cartera.|[Perdi>Perdeu] a minha carteira.|Jag har [tappat>tappa] min plånbok.
Kunt u mij helpen?|Können Sie mir helfen?|Pouvez-vous m'aider?|¿Puede ayudarme?|Pode ajudar-me?|Kan ni hjälpa mig?
`);
C("holiday",15,`
Hoe laat moeten we uitchecken?|Um wie viel Uhr [müssen>muss] wir auschecken?|À quelle heure [devons-nous>devez-nous] libérer la chambre?|¿A qué hora [tenemos>tienen] que salir de la habitación?|A que horas [temos>têm] de fazer o check-out?|Vilken tid [måste>kan] vi checka ut?
De taxi komt om zeven uur.|Das Taxi kommt um sieben Uhr.|Le taxi arrive à sept heures.|El taxi llega a las siete.|O táxi chega às sete.|Taxin kommer klockan sju.
`);
C("work",1,`
Ik werk als monteur.|Ich [arbeite>arbeitet] als Mechaniker.~Ich arbeite als Mechanikerin.|Je [travaille>travailles] comme mécanicien.~Je travaille comme mécanicienne.|[Trabajo>Trabajas] de mecánico.~Trabajo de mecánica.|[Trabalho>Trabalhas] como mecânico.~Trabalho como mecânica.|Jag [arbetar>arbeta] som mekaniker.
Wat is jouw beroep?|Was bist du von Beruf?|Quel est ton métier?|¿A qué te dedicas?|Qual é a tua profissão?|Vad arbetar du med?
`);
C("work",2,`
De collega is in de kantine.|Der Kollege [ist>sind] in der Kantine.|Le collègue [est>sont] à la cantine.|El compañero [está>están] en el comedor.|O colega [está>estão] na cantina.|Kollegan [är>var] i matsalen.
Mijn werkbank staat bij het raam.|Meine Werkbank steht am Fenster.|Mon établi est près de la fenêtre.|Mi banco de trabajo está junto a la ventana.|A minha bancada está junto à janela.|Min arbetsbänk står vid fönstret.
`);
C("work",3,`
Mijn dienst begint om acht uur.|Meine Schicht [beginnt>beginnen] um acht Uhr.|Mon service [commence>commencent] à huit heures.|Mi turno [empieza>empiezan] a las ocho.|O meu turno [começa>começam] às oito.|Mitt pass [börjar>börja] klockan åtta.
Morgen ben ik vrij.|Morgen habe ich frei.|Demain, je suis en congé.|Mañana tengo el día libre.~Mañana libro.|Amanhã estou de folga.|I morgon är jag ledig.
`);
C("work",4,`
Is de eerste taak klaar?|[Ist>Sind] die erste Aufgabe fertig?|La première tâche est-elle [terminée>terminé]?|¿Está [terminada>terminado] la primera tarea?|A primeira tarefa está [terminada>terminado]?|[Är>Var] den första uppgiften klar?
Wat is de volgende stap?|Was ist der nächste Schritt?|Quelle est la prochaine étape?|¿Cuál es el siguiente paso?|Qual é o próximo passo?|Vad är nästa steg?
`);
C("work",5,`
De band is beschadigd.|Der Reifen [ist>sind] beschädigt.|Le pneu est [endommagé>endommagée].|El neumático está [dañado>dañada].|O pneu está [danificado>danificada].|Däcket är [skadat>skadad].
Het onderdeel is niet beschikbaar.|Das Ersatzteil ist nicht verfügbar.|La pièce n'est pas disponible.|La pieza no está disponible.|A peça não está disponível.|Reservdelen finns inte tillgänglig.
`);
C("work",6,`
Er zijn vijf dozen in het magazijn.|Es [gibt>geben] fünf Kartons im Lager.|Il y [a>ont] cinq cartons dans l'entrepôt.|[Hay>Está] cinco cajas en el almacén.|[Há>Hão] cinco caixas no armazém.|Det [finns>finnas] fem kartonger på lagret.
De voorraad is bijna op.|Der Bestand ist fast aufgebraucht.|Le stock est presque épuisé.|Las existencias están casi agotadas.|O stock está quase esgotado.|Lagret är nästan slut.
`);
C("work",7,`
De levering komt morgen aan.|Die Lieferung [kommt>kommen] morgen an.|La livraison [arrive>arrivent] demain.|La entrega [llega>llegan] mañana.|A entrega [chega>chegam] amanhã.|Leveransen [kommer>komma] i morgon.
Het adres klopt niet.|Die Adresse stimmt nicht.|L'adresse est incorrecte.|La dirección no es correcta.|A morada não está correta.|Adressen stämmer inte.
`);
C("work",8,`
Waarmee kan ik u helpen?|Womit [kann>können] ich Ihnen helfen?|Comment [puis-je>peut-je] vous aider?|¿En qué [puedo>puede] ayudarle?|Em que [posso>pode] ajudá-lo?~Em que posso ajudá-la?|Hur [kan>kunna] jag hjälpa er?
Ik heb uw verzoek ontvangen.|Ich habe Ihre Anfrage erhalten.|J'ai reçu votre demande.|He recibido su solicitud.|Recebi o seu pedido.|Jag har fått er förfrågan.
`);
C("work",9,`
Komt vrijdag u goed uit?|[Passt>Passen] Ihnen Freitag?|Vendredi vous [convient-il>conviennent-il]?|¿Le [viene>vienen] bien el viernes?|[Dá>Dão] jeito na sexta-feira?|[Passar>Passa] fredag er?
Wilt u uw naam herhalen?|Können Sie Ihren Namen wiederholen?|Pouvez-vous répéter votre nom?|¿Puede repetir su nombre?|Pode repetir o seu nome?|Kan ni upprepa ert namn?
`);
C("work",10,`
Waar hangt de handleiding?|Wo [hängt>hängen] die Anleitung?|Où [est>sont] le manuel?|¿Dónde [está>están] el manual?|Onde [está>estão] o manual?|Var [finns>finnas] manualen?
De nooduitgang is links.|Der Notausgang ist links.|La sortie de secours est à gauche.|La salida de emergencia está a la izquierda.|A saída de emergência fica à esquerda.|Nödutgången är till vänster.
`);
C("work",11,`
De bijlage ontbreekt.|Der Anhang [fehlt>fehlen].|La pièce jointe [manque>manquent].|[Falta>Faltan] el archivo adjunto.|[Falta>Faltam] o anexo.|Bilagan [saknas>sakna].
Ik heb het document opgeslagen.|Ich habe das Dokument gespeichert.|J'ai enregistré le document.|He guardado el documento.|Guardei o documento.|Jag har sparat dokumentet.
`);
C("work",12,`
Het bedrag klopt niet.|Der Betrag [stimmt>stimmen] nicht.|Le montant n'est pas [correct>correcte].|El importe no es [correcto>correcta].|O montante não está [correto>correta].|Beloppet [stämmer>stämma] inte.
De bestelling is bevestigd.|Die Bestellung ist bestätigt.|La commande est confirmée.|El pedido está confirmado.|A encomenda está confirmada.|Beställningen är bekräftad.
`);
C("work",13,`
Wat vind je van het voorstel?|Was [hältst>hält] du von dem Vorschlag?|Qu'est-ce que tu [penses>pense] de la proposition?|¿Qué [opinas>opina] de la propuesta?|O que [achas>acha] da proposta?|Vad [tycker>tycka] du om förslaget?
De vergadering begint over tien minuten.|Die Besprechung beginnt in zehn Minuten.|La réunion commence dans dix minutes.|La reunión empieza en diez minutos.|A reunião começa daqui a dez minutos.|Mötet börjar om tio minuter.
`);
C("work",14,`
Ik heb twee jaar ervaring.|Ich [habe>hat] zwei Jahre Erfahrung.|[J'ai>J'a] deux ans d'expérience.|[Tengo>Tienes] dos años de experiencia.|[Tenho>Tens] dois anos de experiência.|Jag [har>ha] två års erfarenhet.
Ik ben vanaf maandag beschikbaar.|Ich bin ab Montag verfügbar.|Je suis disponible à partir de lundi.|Estoy disponible a partir del lunes.|Estou disponível a partir de segunda-feira.|Jag är tillgänglig från måndag.
`);
C("work",15,`
Het probleem is nog niet opgelost.|Das Problem ist noch nicht [gelöst>lösen].|Le problème n'est pas encore [résolu>résolue].|El problema aún no está [resuelto>resuelta].|O problema ainda não está [resolvido>resolvida].|Problemet är ännu inte [löst>lösa].
De volgende dienst neemt het over.|Die nächste Schicht übernimmt das.|L'équipe suivante prend le relais.|El turno siguiente toma el relevo.|O turno seguinte assume o trabalho.|Nästa arbetspass tar över.
`);
C("leisure",1,`
Wat doe je graag in je vrije tijd?|Was [machst>macht] du gern in deiner Freizeit?|Qu'est-ce que tu [aimes>aime] faire pendant ton temps libre?|¿Qué te [gusta>gustan] hacer en tu tiempo libre?|O que [gostas>gosta] de fazer nos tempos livres?|Vad [gillar>gilla] du att göra på fritiden?
Mijn hobby is fotografie.|Mein Hobby ist Fotografie.|Mon loisir, c'est la photographie.|Mi afición es la fotografía.|O meu passatempo é a fotografia.|Min hobby är fotografering.
`);
C("leisure",2,`
Heb je zaterdag tijd?|[Hast>Hat] du am Samstag Zeit?|Est-ce que tu [as>a] du temps samedi?|¿[Tienes>Tiene] tiempo el sábado?|[Tens>Tem] tempo no sábado?|[Har>Ha] du tid på lördag?
Zullen we om zes uur afspreken?|Wollen wir uns um sechs Uhr treffen?|On se retrouve à six heures?|¿Quedamos a las seis?|Encontramo-nos às seis?|Ska vi träffas klockan sex?
`);
C("leisure",3,`
Wie heeft de wedstrijd gewonnen?|Wer [hat>haben] das Spiel gewonnen?|Qui [a>ont] gagné le match?|¿Quién [ha>han] ganado el partido?|Quem [ganhou>ganharam] o jogo?|Vem [vann>vinner] matchen?
Het team traint vandaag.|Die Mannschaft trainiert heute.|L'équipe s'entraîne aujourd'hui.|El equipo entrena hoy.|A equipa treina hoje.|Laget tränar i dag.
`);
C("leisure",4,`
Hoe lang duurt de wandeling?|Wie lange [dauert>dauern] die Wanderung?|Combien de temps [dure>durent] la randonnée?|¿Cuánto [dura>duran] la caminata?|Quanto tempo [dura>duram] a caminhada?|Hur lång tid [tar>ta] vandringen?
Het pad loopt door het bos.|Der Weg führt durch den Wald.|Le sentier traverse la forêt.|El sendero atraviesa el bosque.|O trilho atravessa a floresta.|Leden går genom skogen.
`);
C("leisure",5,`
Hoe ver is het naar de stad?|Wie weit [ist>sind] es bis zur Stadt?|À quelle distance se [trouve>trouvent] la ville?|¿A qué distancia [está>están] la ciudad?|A que distância [fica>ficam] a cidade?|Hur långt [är>var] det till staden?
Het fietspad loopt langs het meer.|Der Radweg führt am See entlang.|La piste cyclable longe le lac.|El carril bici bordea el lago.|A ciclovia passa junto ao lago.|Cykelbanan går längs sjön.
`);
C("leisure",6,`
Het zwembad is vandaag gesloten.|Das Schwimmbad ist heute [geschlossen>offen].|La piscine est [fermée>fermé] aujourd'hui.|La piscina está [cerrada>cerrado] hoy.|A piscina está [fechada>fechado] hoje.|Simbassängen är [stängd>öppen] i dag.
Ik wil graag een surfles volgen.|Ich möchte gern eine Surfstunde nehmen.|Je voudrais prendre un cours de surf.|Quisiera tomar una clase de surf.|Gostaria de ter uma aula de surf.|Jag skulle vilja ta en surflektion.
`);
C("leisure",7,`
Wanneer begint het concert?|Wann [beginnt>beginnen] das Konzert?|Quand [commence>commencent] le concert?|¿Cuándo [empieza>empiezan] el concierto?|Quando [começa>começam] o concerto?|När [börjar>börja] konserten?
Mijn broer speelt gitaar.|Mein Bruder spielt Gitarre.|Mon frère joue de la guitare.|Mi hermano toca la guitarra.|O meu irmão toca guitarra.|Min bror spelar gitarr.
`);
C("leisure",8,`
Is de film met ondertiteling?|[Ist>Sind] der Film untertitelt?|Le film est-il [sous-titré>sous-titrée]?|¿La película está [subtitulada>subtitulado]?|O filme está [legendado>legendada]?|[Är>Var] filmen textad?
De voorstelling begint om negen uur.|Die Vorstellung beginnt um neun Uhr.|La séance commence à neuf heures.|La sesión empieza a las nueve.|A sessão começa às nove.|Föreställningen börjar klockan nio.
`);
C("leisure",9,`
Het is jouw beurt.|Du [bist>ist] dran.|C'est à [toi>moi] de jouer.|Te [toca>tocan] a ti.|É a [tua>minha] vez.|Det är [din>min] tur.
We hebben nog geen winnaar.|Wir haben noch keinen Gewinner.|Nous n'avons pas encore de gagnant.|Todavía no tenemos ganador.|Ainda não temos vencedor.|Vi har ingen vinnare än.
`);
C("leisure",10,`
Wat wil je drinken?|Was [möchtest>möchte] du trinken?|Qu'est-ce que tu [veux>veut] boire?|¿Qué [quieres>quiere] beber?|O que [queres>quer] beber?|Vad [vill>vilja] du dricka?
We zitten op het terras.|Wir sitzen auf der Terrasse.|Nous sommes assis en terrasse.~Nous sommes assises en terrasse.|Estamos sentados en la terraza.~Estamos sentadas en la terraza.|Estamos sentados na esplanada.~Estamos sentadas na esplanada.|Vi sitter på uteserveringen.
`);
C("leisure",11,`
Het park is open tot acht uur.|Der Park ist bis acht Uhr [offen>geschlossen].|Le parc est [ouvert>ouverte] jusqu'à huit heures.|El parque está [abierto>abierta] hasta las ocho.|O parque está [aberto>aberta] até às oito.|Parken är [öppen>öppet] till klockan åtta.
De broodjes zitten in de mand.|Die belegten Brötchen sind im Korb.|Les sandwichs sont dans le panier.|Los bocadillos están en la cesta.|As sandes estão no cesto.|Smörgåsarna ligger i korgen.
`);
C("leisure",12,`
Zijn er nog kaartjes beschikbaar?|[Sind>Ist] noch Eintrittskarten verfügbar?|Y a-t-il encore des billets [disponibles>disponible]?|¿[Quedan>Queda] entradas?|Ainda [há>hão] bilhetes?|[Finns>Finnas] det biljetter kvar?
Het festival duurt drie dagen.|Das Festival dauert drei Tage.|Le festival dure trois jours.|El festival dura tres días.|O festival dura três dias.|Festivalen varar i tre dagar.
`);
C("leisure",13,`
De oven is al warm.|Der Backofen ist schon [warm>kalt].|Le four est déjà [chaud>chaude].|El horno ya está [caliente>calientes].|O forno já está [quente>quentes].|Ugnen är redan [varm>varmt].
We gebruiken twee eieren.|Wir verwenden zwei Eier.|Nous utilisons deux œufs.|Usamos dos huevos.|Usamos dois ovos.|Vi använder två ägg.
`);
C("leisure",14,`
De planten hebben water nodig.|Die Pflanzen [brauchen>braucht] Wasser.|Les plantes [ont>a] besoin d'eau.|Las plantas [necesitan>necesita] agua.|As plantas [precisam>precisa] de água.|Växterna [behöver>behöva] vatten.
De tomaten zijn rijp.|Die Tomaten sind reif.|Les tomates sont mûres.|Los tomates están maduros.|Os tomates estão maduros.|Tomaterna är mogna.
`);
C("leisure",15,`
Wat gaan we zondag doen?|Was [werden>wird] wir am Sonntag machen?|Qu'est-ce que nous [allons>allez] faire dimanche?|¿Qué [vamos>van] a hacer el domingo?|O que [vamos>vão] fazer no domingo?|Vad [ska>skulle] vi göra på söndag?
Als het mooi weer is, gaan we wandelen.|Wenn das Wetter schön ist, gehen wir wandern.|S'il fait beau, nous irons nous promener.|Si hace buen tiempo, iremos a pasear.|Se estiver bom tempo, vamos passear.|Om vädret är fint går vi på en promenad.
`);
})(window.OctunoMultilingual);
