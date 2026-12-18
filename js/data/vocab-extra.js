/* Gespräche, Flirten, Software und Wortschatz-Pakete.
   Pakete brauchen keine Sätze: Deutsch|Englisch|Spanisch genügt. */
(function (root) {
  const V = root.VOCAB;

  /* ---------- Gespräche führen ---------- */
  V.unit('ge-1', 'TALK', 'Ins Gespräch kommen', '🗨️', `
Wie geht's?|how are you?/how's it going?|¿qué tal?/¿cómo estás?|Hallo Marta, wie geht's?|Hi Marta, *how are you?*|Hola Marta, *¿qué tal?*
Freut mich (Kennenlernen)|nice to meet you|encantado/mucho gusto|Ich bin Leo. Freut mich.|I'm Leo. *Nice to meet you*.|Soy Leo. *Encantado*.
Woher kommst du?|where are you from?|¿de dónde eres?|Und du, woher kommst du?|And you, *where are you from?*|Y tú, *¿de dónde eres?*
Was machst du beruflich?|what do you do for a living?|¿a qué te dedicas?|Was machst du beruflich, Ana?|*What do you do for a living*, Ana?|*¿A qué te dedicas*, Ana?
übrigens|by the way|por cierto|Übrigens, ich heiße Max.|*By the way*, my name is Max.|*Por cierto*, me llamo Max.
wirklich?|really?|¿de verdad?/¿en serio?|Wirklich? Das wusste ich nicht.|*Really?* I didn't know that.|*¿De verdad?* No lo sabía.
Was hast du gesagt?|what did you say?|¿qué has dicho?/¿qué dijiste?|Entschuldigung, was hast du gesagt?|Sorry, *what did you say?*|Perdona, *¿qué has dicho?*
langsamer|more slowly/slower|más despacio|Kannst du langsamer sprechen?|Can you speak *more slowly*?|¿Puedes hablar *más despacio*?
Was bedeutet das?|what does that mean?|¿qué significa eso?|Das Wort kenne ich nicht. Was bedeutet das?|I don't know that word. *What does that mean?*|No conozco esa palabra. *¿Qué significa eso?*
Wir sehen uns!|see you!/see you later!|¡nos vemos!|Ich muss los. Wir sehen uns!|I have to go. *See you!*|Me tengo que ir. *¡Nos vemos!*`);

  V.unit('ge-2', 'TALK', 'Gespräche am Laufen halten', '🎙️', `
Erzähl mir mehr|tell me more|cuéntame más|Das klingt spannend. Erzähl mir mehr.|That sounds exciting. *Tell me more*.|Suena interesante. *Cuéntame más*.
Das kommt darauf an|it depends|depende|Das kommt auf den Tag an.|*It depends* on the day.|*Depende* del día.
Du hast recht|you're right|tienes razón|Du hast recht, es ist zu spät.|*You're right*, it's too late.|*Tienes razón*, es demasiado tarde.
Ich meine …|I mean|quiero decir/o sea|Um neun, ich meine, um zehn.|At nine, *I mean*, at ten.|A las nueve, *quiero decir*, a las diez.
ehrlich gesagt|to be honest/honestly|la verdad/sinceramente|Ehrlich gesagt mag ich es nicht.|*To be honest*, I don't like it.|*La verdad*, no me gusta.
Das stimmt|that's true|es verdad/es cierto|Das stimmt, daran habe ich nicht gedacht.|*That's true*, I didn't think of that.|*Es verdad*, no lo había pensado.
Macht nichts|never mind/it doesn't matter|no importa/no pasa nada|Du bist spät, aber das macht nichts.|You are late, but *never mind*.|Llegas tarde, pero *no importa*.
zum Beispiel|for example/for instance|por ejemplo|Ich mag Sport, zum Beispiel Tennis.|I like sport, *for example* tennis.|Me gusta el deporte, *por ejemplo* el tenis.
Wie dem auch sei|anyway|en fin/de todos modos|Wie dem auch sei, reden wir über etwas anderes.|*Anyway*, let's talk about something else.|*En fin*, hablemos de otra cosa.
Was hältst du davon?|what do you think?|¿qué te parece?|Wir gehen morgen hin. Was hältst du davon?|We go there tomorrow. *What do you think?*|Vamos mañana. *¿Qué te parece?*`);

  /* ---------- Flirten ---------- */
  V.unit('fl-1', 'FLIRT', 'Ansprechen & Komplimente', '😊', `
das Lächeln|the smile|la sonrisa|Du hast ein schönes Lächeln.|You have a beautiful *smile*.|Tienes una *sonrisa* preciosa.
hübsch|pretty/good-looking|guapo/bonito|Du siehst heute sehr hübsch aus.|You look very *pretty* today.|Hoy estás muy *guapa*.
das Kompliment|the compliment|el cumplido/el piropo|Danke für das Kompliment.|Thank you for the *compliment*.|Gracias por el *cumplido*.
flirten|to flirt|coquetear/ligar|Flirtest du mit mir?|Are you *flirting* with me?|¿Estás *coqueteando* conmigo?
Darf ich mich setzen?|may I sit down?|¿puedo sentarme?|Hallo! Darf ich mich setzen?|Hello! *May I sit down?*|¡Hola! *¿Puedo sentarme?*
jemanden einladen (ausgeben)|to treat someone/to invite|invitar|Darf ich dich auf einen Kaffee einladen?|Can I *invite* you for a coffee?|¿Puedo *invitarte* a un café?
charmant|charming|encantador|Du bist wirklich charmant.|You are really *charming*.|Eres realmente *encantador*.
witzig|funny|gracioso/divertido|Ich finde dich witzig.|I think you are *funny*.|Me pareces *gracioso*.
schüchtern|shy|tímido|Am Anfang bin ich etwas schüchtern.|I am a bit *shy* at first.|Al principio soy un poco *tímido*.
die Augen|the eyes|los ojos|Deine Augen gefallen mir.|I like your *eyes*.|Me gustan tus *ojos*.`);

  V.unit('fl-2', 'FLIRT', 'Verabreden', '🌹', `
das Date|the date|la cita|Unser erstes Date war perfekt.|Our first *date* was perfect.|Nuestra primera *cita* fue perfecta.
mit jemandem ausgehen|to go out with someone|salir con alguien|Möchtest du mit mir ausgehen?|Would you like to *go out with me*?|¿Quieres *salir conmigo*?
die Telefonnummer|the phone number|el número de teléfono|Gibst du mir deine Telefonnummer?|Can I have your *phone number*?|¿Me das tu *número de teléfono*?
Hast du Lust …?|do you feel like/do you fancy|¿te apetece?|Hast du Lust auf ein Eis?|*Do you feel like* an ice cream?|*¿Te apetece* un helado?
ledig/Single|single|soltero|Bist du Single?|Are you *single*?|¿Estás *soltera*?
vergeben (in einer Beziehung)|taken/in a relationship|en pareja|Es tut mir leid, ich bin vergeben.|I'm sorry, I'm *taken*.|Lo siento, estoy *en pareja*.
Du gefällst mir|I like you|me gustas|Ich glaube, du gefällst mir.|I think *I like you*.|Creo que *me gustas*.
der Kuss|the kiss|el beso|Sie gab ihm einen Kuss.|She gave him a *kiss*.|Ella le dio un *beso*.
abholen|to pick up|recoger/pasar a buscar|Ich hole dich um acht ab.|I'll *pick* you *up* at eight.|Te voy a *recoger* a las ocho.
kein Interesse haben|not to be interested|no estar interesado|Danke, aber ich habe kein Interesse.|Thanks, but I'm *not interested*.|Gracias, pero *no estoy interesada*.`);

  V.unit('fl-3', 'FLIRT', 'Gefühle zeigen', '💌', `
Ich denke an dich|I'm thinking of you|pienso en ti|Guten Morgen, ich denke an dich.|Good morning, *I'm thinking of you*.|Buenos días, *pienso en ti*.
Du fehlst mir|I miss you|te echo de menos/te extraño|Du fehlst mir, komm bald zurück.|*I miss you*, come back soon.|*Te echo de menos*, vuelve pronto.
Ich liebe dich|I love you|te quiero/te amo|Ich liebe dich mehr als gestern.|*I love you* more than yesterday.|*Te quiero* más que ayer.
umarmen|to hug|abrazar|Darf ich dich umarmen?|Can I *hug* you?|¿Puedo *abrazarte*?
Schatz (Kosename)|darling/honey|cariño|Gute Nacht, Schatz.|Good night, *darling*.|Buenas noches, *cariño*.
verliebt|in love|enamorado|Ich glaube, ich bin verliebt.|I think I'm *in love*.|Creo que estoy *enamorado*.
eifersüchtig|jealous|celoso|Sei nicht eifersüchtig.|Don't be *jealous*.|No seas *celoso*.
gemeinsam haben|to have in common|tener en común|Wir haben viel gemeinsam.|We *have* a lot *in common*.|*Tenemos* mucho *en común*.
die Beziehung|the relationship|la relación|Ich suche eine ernste Beziehung.|I'm looking for a serious *relationship*.|Busco una *relación* seria.
Schluss machen|to break up|romper/terminar|Sie haben im Sommer Schluss gemacht.|They *broke up* in the summer.|*Rompieron* en verano.`);

  /* ---------- Software ---------- */
  V.unit('pr-6', 'PROG', 'Software benutzen & liefern', '🖱️', `
die Software|the software|el software|Die Software ist kostenlos.|The *software* is free.|El *software* es gratuito.
installieren|to install|instalar|Du musst zuerst das Update installieren.|First you have to *install* the update.|Primero tienes que *instalar* la actualización.
das Update|the update|la actualización|Das Update behebt drei Fehler.|The *update* fixes three bugs.|La *actualización* corrige tres errores.
die Einstellungen|the settings|los ajustes/la configuración|Öffne die Einstellungen.|Open the *settings*.|Abre los *ajustes*.
die Datei|the file|el archivo/el fichero|Die Datei ist beschädigt.|The *file* is damaged.|El *archivo* está dañado.
der Ordner|the folder|la carpeta|Der Ordner ist leer.|The *folder* is empty.|La *carpeta* está vacía.
die Benutzeroberfläche|the user interface|la interfaz de usuario|Die Benutzeroberfläche ist einfach.|The *user interface* is simple.|La *interfaz de usuario* es sencilla.
sich anmelden|to log in/to sign in|iniciar sesión|Ich kann mich nicht anmelden.|I can't *log in*.|No puedo *iniciar sesión*.
abstürzen|to crash|bloquearse/colgarse|Die App stürzt ständig ab.|The app keeps *crashing*.|La aplicación no deja de *bloquearse*.
der Entwickler|the developer|el desarrollador|Der Entwickler arbeitet von zu Hause.|The *developer* works from home.|El *desarrollador* trabaja desde casa.`);

  /* ---------- Wortschatz-Pakete (20 Wörter, ohne Sätze) ---------- */
  V.unit('wp-1', 'PLUS', 'Obst & Gemüse', '🥕', `
die Banane|the banana|el plátano/la banana
die Orange|the orange|la naranja
die Zitrone|the lemon|el limón
die Traube|the grape|la uva
die Erdbeere|the strawberry|la fresa
die Birne|the pear|la pera
der Pfirsich|the peach|el melocotón/el durazno
die Ananas|the pineapple|la piña
die Wassermelone|the watermelon|la sandía
die Kirsche|the cherry|la cereza
die Tomate|the tomato|el tomate
die Kartoffel|the potato|la patata/la papa
die Zwiebel|the onion|la cebolla
der Knoblauch|the garlic|el ajo
die Karotte|the carrot|la zanahoria
die Gurke|the cucumber|el pepino
der Salat (Kopfsalat)|the lettuce|la lechuga
der Pilz|the mushroom|la seta/el champiñón
die Bohnen|the beans|las judías/los frijoles
der Mais|the corn/the sweetcorn|el maíz`);
  V.unit('wp-2', 'PLUS', 'Lebensmittel & Küche', '🍳', `
das Ei|the egg|el huevo
der Käse|the cheese|el queso
die Butter|the butter|la mantequilla
der Reis|the rice|el arroz
die Nudeln|the pasta|la pasta
das Öl|the oil|el aceite
der Essig|the vinegar|el vinagre
das Salz|the salt|la sal
der Pfeffer|the pepper|la pimienta
der Zucker|the sugar|el azúcar
der Honig|the honey|la miel
das Hähnchen|the chicken|el pollo
der Schinken|the ham|el jamón
der Teller|the plate|el plato
das Glas (Trinkglas)|the glass|el vaso
die Gabel|the fork|el tenedor
das Messer|the knife|el cuchillo
der Löffel|the spoon|la cuchara
die Pfanne|the frying pan/the pan|la sartén
der Topf|the pot/the saucepan|la olla`);
  V.unit('wp-3', 'PLUS', 'Tiere', '🐾', `
der Hund|the dog|el perro
die Katze|the cat|el gato
das Pferd|the horse|el caballo
die Kuh|the cow|la vaca
das Schwein|the pig|el cerdo
das Schaf|the sheep|la oveja
die Ziege|the goat|la cabra
das Huhn|the hen|la gallina
der Vogel|the bird|el pájaro
die Maus|the mouse|el ratón
das Kaninchen|the rabbit|el conejo
der Bär|the bear|el oso
der Wolf|the wolf|el lobo
der Löwe|the lion|el león
der Affe|the monkey|el mono
die Schlange (Tier)|the snake|la serpiente
die Schildkröte|the turtle/the tortoise|la tortuga
die Biene|the bee|la abeja
die Spinne|the spider|la araña
der Hai|the shark|el tiburón`);
  V.unit('wp-4', 'PLUS', 'Körper & Gesicht', '👂', `
das Gesicht|the face|la cara
das Auge|the eye|el ojo
das Ohr|the ear|la oreja
die Nase|the nose|la nariz
der Mund|the mouth|la boca
der Zahn|the tooth|el diente
die Zunge|the tongue|la lengua
das Haar|the hair|el pelo/el cabello
der Hals|the neck|el cuello
die Schulter|the shoulder|el hombro
der Arm|the arm|el brazo
der Ellbogen|the elbow|el codo
der Finger|the finger|el dedo
der Bauch|the belly/the stomach|la barriga/el vientre
das Herz|the heart|el corazón
das Knie|the knee|la rodilla
der Fuß|the foot|el pie
die Haut|the skin|la piel
das Blut|the blood|la sangre
der Knochen|the bone|el hueso`);
  V.unit('wp-5', 'PLUS', 'Tage, Monate, Jahreszeiten', '📅', `
Montag|Monday|lunes
Dienstag|Tuesday|martes
Mittwoch|Wednesday|miércoles
Donnerstag|Thursday|jueves
Freitag|Friday|viernes
Samstag|Saturday|sábado
Sonntag|Sunday|domingo
Januar|January|enero
Februar|February|febrero
März|March|marzo
Juni|June|junio
Juli|July|julio
August|August|agosto
Oktober|October|octubre
Dezember|December|diciembre
der Frühling|spring|la primavera
der Sommer|summer|el verano
der Herbst|autumn/fall|el otoño
der Winter|winter|el invierno
der Feiertag|the holiday/the public holiday|el día festivo`);
  V.unit('wp-6', 'PLUS', 'Mehr Zahlen & Mengen', '🔢', `
drei|three|tres
vier|four|cuatro
sechs|six|seis
sieben|seven|siete
acht|eight|ocho
neun|nine|nueve
elf|eleven|once
zwölf|twelve|doce
fünfzehn|fifteen|quince
zwanzig|twenty|veinte
dreißig|thirty|treinta
fünfzig|fifty|cincuenta
tausend|a thousand/one thousand/thousand|mil
die Million|the million|el millón
die Hälfte|the half|la mitad
das Viertel|the quarter|el cuarto
viel|much/a lot|mucho
wenig|little|poco
genug|enough|suficiente/bastante
nichts|nothing|nada`);
  V.unit('wp-7', 'PLUS', 'Häufige Verben I', '⚡', `
geben|to give|dar
nehmen|to take|tomar/coger
sagen|to say|decir
wissen|to know|saber
kennen|to know|conocer
denken|to think|pensar
glauben|to believe|creer
brauchen|to need|necesitar
suchen|to look for/to search|buscar
finden|to find|encontrar
fragen|to ask|preguntar
antworten|to answer/to reply|responder/contestar
öffnen|to open|abrir
schließen|to close|cerrar
lesen|to read|leer
schreiben|to write|escribir
hören (zuhören)|to listen|escuchar
verstehen|to understand|entender/comprender
warten|to wait|esperar
helfen|to help|ayudar`);
  V.unit('wp-8', 'PLUS', 'Häufige Verben II', '💪', `
laufen/rennen|to run|correr
zu Fuß gehen|to walk|caminar/andar
springen|to jump|saltar
schwimmen|to swim|nadar
fliegen|to fly|volar
fahren (Auto)|to drive|conducir/manejar
tanzen|to dance|bailar
singen|to sing|cantar
spielen|to play|jugar
kochen|to cook|cocinar
putzen|to clean|limpiar
waschen|to wash|lavar
bringen|to bring|traer
tragen (Last)|to carry|llevar
verkaufen|to sell|vender
verlieren|to lose|perder
gewinnen|to win|ganar
vergessen|to forget|olvidar
sich erinnern|to remember|recordar/acordarse
träumen|to dream|soñar`);
  V.unit('wp-9', 'PLUS', 'Häufige Adjektive', '🌈', `
schön|beautiful|hermoso/bonito
hässlich|ugly|feo
alt|old|viejo
jung|young|joven
lang|long|largo
kurz|short|corto
hoch|high|alto
niedrig|low|bajo
schnell|fast/quick|rápido
langsam|slow|lento
stark|strong|fuerte
schwach|weak|débil
leicht (einfach)|easy|fácil
schwer (Gewicht)|heavy|pesado
voll|full|lleno
leer|empty|vacío
sauber|clean|limpio
schmutzig|dirty|sucio
reich|rich|rico
arm|poor|pobre`);
  V.unit('wp-10', 'PLUS', 'Berufe', '👷', `
der Lehrer|the teacher|el profesor/el maestro
der Krankenpfleger|the nurse|el enfermero
der Ingenieur|the engineer|el ingeniero
der Anwalt|the lawyer|el abogado
der Polizist|the police officer/the policeman|el policía
der Feuerwehrmann|the firefighter|el bombero
der Koch|the cook|el cocinero
der Kellner|the waiter|el camarero/el mesero
der Verkäufer|the sales assistant/the salesman|el vendedor
der Elektriker|the electrician|el electricista
der Klempner|the plumber|el fontanero/el plomero
der Maurer|the bricklayer|el albañil
der Mechaniker|the mechanic|el mecánico
der Friseur|the hairdresser|el peluquero
der Bauer|the farmer|el agricultor/el granjero
der Journalist|the journalist|el periodista
der Schauspieler|the actor|el actor
der Schriftsteller|the writer|el escritor
der Künstler|the artist|el artista
der Rentner|the pensioner/the retiree|el jubilado`);
  V.unit('wp-11', 'PLUS', 'Stadt & Gebäude', '🏙️', `
die Schule|the school|la escuela/el colegio
das Krankenhaus|the hospital|el hospital
die Kirche|the church|la iglesia
die Brücke|the bridge|el puente
der Platz|the square|la plaza
die Ampel|the traffic light|el semáforo
die Ecke|the corner|la esquina
der Gehweg|the pavement/the sidewalk|la acera
das Rathaus|the town hall/the city hall|el ayuntamiento
die Bibliothek|the library|la biblioteca
die Buchhandlung|the bookshop/the bookstore|la librería
die Bäckerei|the bakery|la panadería
der Supermarkt|the supermarket|el supermercado
das Kino|the cinema/the movie theater|el cine
das Schwimmbad|the swimming pool/the pool|la piscina
der Parkplatz|the car park/the parking lot|el aparcamiento/el estacionamiento
die Tankstelle|the petrol station/the gas station|la gasolinera
die Fabrik|the factory|la fábrica
der Turm|the tower|la torre
die Haltestelle|the stop/the bus stop|la parada`);
  V.unit('wp-12', 'PLUS', 'Haushalt & Möbel', '🛋️', `
das Sofa|the sofa/the couch|el sofá
der Schrank|the wardrobe/the closet|el armario
das Regal|the shelf|la estantería/el estante
die Lampe|the lamp|la lámpara
der Teppich|the carpet/the rug|la alfombra
der Spiegel|the mirror|el espejo
der Kühlschrank|the fridge/the refrigerator|la nevera/el frigorífico
der Backofen|the oven|el horno
die Waschmaschine|the washing machine|la lavadora
die Treppe|the stairs|la escalera/las escaleras
das Dach|the roof|el techo/el tejado
die Wand|the wall|la pared
der Fußboden|the floor|el suelo/el piso
die Decke (Bettdecke)|the blanket|la manta
das Kissen|the pillow/the cushion|la almohada
das Handtuch|the towel|la toalla
die Seife|the soap|el jabón
der Besen|the broom|la escoba
der Eimer|the bucket|el cubo/el balde
die Steckdose|the socket/the outlet|el enchufe`);
  V.unit('wp-13', 'PLUS', 'Kleidung', '🧢', `
das Kleid|the dress|el vestido
der Rock|the skirt|la falda
das T-Shirt|the T-shirt|la camiseta
der Pullover|the jumper/the sweater|el jersey/el suéter
der Mantel|the coat|el abrigo
der Hut|the hat|el sombrero
die Mütze|the cap|la gorra
die Socken|the socks|los calcetines
die Stiefel|the boots|las botas
der Gürtel|the belt|el cinturón
der Schal|the scarf|la bufanda
die Brille|the glasses|las gafas/los lentes
die Uhr (Armbanduhr)|the watch|el reloj
der Ring|the ring|el anillo
die Kette|the necklace|el collar
die Tasche (Handtasche)|the bag/the handbag|el bolso/la bolsa
der Geldbeutel|the wallet/the purse|la cartera
der Regenschirm|the umbrella|el paraguas
der Knopf|the button|el botón
die Unterwäsche|the underwear|la ropa interior`);
  V.unit('wp-14', 'PLUS', 'Natur & Landschaft', '🏞️', `
das Meer|the sea|el mar
der See|the lake|el lago
die Insel|the island|la isla
die Wüste|the desert|el desierto
das Tal|the valley|el valle
der Hügel|the hill|la colina
der Wasserfall|the waterfall|la cascada/la catarata
der Stein|the stone|la piedra
der Sand|the sand|la arena
die Blume|the flower|la flor
das Gras|the grass|la hierba/el césped
das Blatt|the leaf|la hoja
die Wurzel|the root|la raíz
der Himmel|the sky|el cielo
der Mond|the moon|la luna
der Stern|the star|la estrella
die Wolke|the cloud|la nube
der Sturm|the storm|la tormenta
das Feuer|the fire|el fuego
die Erde (Planet)|the earth|la tierra`);
  V.unit('wp-15', 'PLUS', 'Kleine wichtige Wörter', '🧷', `
und|and|y
oder|or|o
mit|with|con
ohne|without|sin
für|for|para
in|in|en
auf (oben drauf)|on/on top of|sobre/encima de
unter|under/below|debajo de/bajo
zwischen|between|entre
vor (räumlich)|in front of|delante de
hinter|behind|detrás de
neben|next to/beside|al lado de
gegenüber|opposite/across from|enfrente de
bis|until|hasta
seit|since|desde
gegen|against|contra
hier|here|aquí
dort|there|allí/ahí
jetzt|now|ahora
schon|already|ya`);
  V.unit('wp-16', 'PLUS', 'Zeit & Häufigkeit', '⌛', `
die Stunde|the hour|la hora
die Minute|the minute|el minuto
der Tag|the day|el día
der Monat|the month|el mes
das Jahrhundert|the century|el siglo
der Morgen|the morning|la mañana
der Nachmittag|the afternoon|la tarde
die Nacht|the night|la noche
das Wochenende|the weekend|el fin de semana
früh|early|temprano
spät|late|tarde
bald|soon|pronto
noch|still|todavía/aún
oft|often|a menudo
selten|rarely/seldom|raramente/rara vez
fast|almost/nearly|casi
plötzlich|suddenly|de repente
übermorgen|the day after tomorrow|pasado mañana
vorgestern|the day before yesterday|anteayer/antes de ayer
endlich|finally/at last|por fin`);
  V.unit('wp-17', 'PLUS', 'Freizeit & Sport', '⚽', `
der Fußball|football/soccer|el fútbol
das Spiel (Wettkampf)|the match/the game|el partido
die Mannschaft|the team|el equipo
das Tor (Fußball)|the goal|el gol
der Ball|the ball|el balón/la pelota
das Fahrrad|the bike/the bicycle|la bicicleta
das Fitnessstudio|the gym|el gimnasio
wandern|to hike|hacer senderismo
die Musik|the music|la música
das Lied|the song|la canción
die Gitarre|the guitar|la guitarra
der Film|the film/the movie|la película
das Buch|the book|el libro
die Zeitung|the newspaper|el periódico
das Foto|the photo/the picture|la foto
malen|to paint|pintar
das Spielzeug|the toy|el juguete
die Feier|the party|la fiesta
das Geschenk|the gift/the present|el regalo
der Urlaub|the holiday/the vacation|las vacaciones`);
  V.unit('wp-18', 'PLUS', 'Gefühle & Persönlichkeit', '🙂', `
glücklich|happy|feliz
traurig|sad|triste
wütend|angry|enfadado/enojado
nervös|nervous|nervioso
ruhig|calm/quiet|tranquilo
gelangweilt|bored|aburrido
überrascht|surprised|sorprendido
verwirrt|confused|confundido
einsam|lonely|solo/solitario
eifrig/fleißig|hard-working/diligent|trabajador
faul|lazy|perezoso/vago
intelligent|intelligent/smart/clever|inteligente
dumm|stupid|tonto/estúpido
ernst|serious|serio
ehrlich|honest|honesto/sincero
höflich|polite|educado/cortés
unhöflich|rude|maleducado/grosero
geduldig|patient|paciente
mutig|brave|valiente
freundlich|friendly/kind|amable`);
  V.unit('wp-19', 'PLUS', 'Werkzeug & Material', '🛠️', `
das Werkzeug|the tool|la herramienta
der Hammer|the hammer|el martillo
der Schraubenzieher|the screwdriver|el destornillador
die Säge|the saw|la sierra
die Zange|the pliers|los alicates
der Schraubenschlüssel|the spanner/the wrench|la llave inglesa
der Nagel|the nail|el clavo
die Bohrmaschine|the drill|el taladro
das Maßband|the tape measure|la cinta métrica
die Wasserwaage|the spirit level/the level|el nivel de burbuja/el nivel
die Leiter|the ladder|la escalera de mano/la escalera
die Schaufel|the shovel|la pala
das Holz|the wood|la madera
das Metall|the metal|el metal
das Eisen|the iron|el hierro
der Beton|the concrete|el hormigón/el concreto
das Kabel|the cable|el cable
der Kunststoff|the plastic|el plástico
der Schlauch|the hose|la manguera
die Farbe (Anstrich)|the paint|la pintura`);
  V.unit('wp-20', 'PLUS', 'Computer & Tech', '🖥️', `
der Computer|the computer|el ordenador/la computadora
die Tastatur|the keyboard|el teclado
der Laptop|the laptop|el portátil
der Drucker|the printer|la impresora
die Festplatte|the hard drive/the hard disk|el disco duro
das Netzwerk|the network|la red
der Link|the link|el enlace
die Webseite|the website|el sitio web/la página web
der Browser|the browser|el navegador
die Suche|the search|la búsqueda
kopieren|to copy|copiar
einfügen|to paste|pegar
ausschneiden|to cut|cortar
drücken/klicken|to press/to click|pulsar/hacer clic
das Symbol (Icon)|the icon|el icono
die Sicherungskopie|the backup|la copia de seguridad
die Cloud|the cloud|la nube
die künstliche Intelligenz|artificial intelligence|la inteligencia artificial
der Algorithmus|the algorithm|el algoritmo
die Bibliothek (Code)|the library|la biblioteca/la librería`);
  V.unit('wp-21', 'PLUS', 'Code-Vokabeln', '🧮', `
ganze Zahl|integer|el entero/el número entero
Kommentar|the comment|el comentario
Zeile|the line|la línea
Klammer|the bracket/the parenthesis|el paréntesis
Semikolon|the semicolon|el punto y coma
wahr|true|verdadero
falsch (Wahrheitswert)|false|falso
zurückgeben|to return|devolver
deklarieren|to declare|declarar
iterieren|to iterate|iterar
sortieren|to sort|ordenar
filtern|to filter|filtrar
refaktorieren|to refactor|refactorizar
der Syntaxfehler|the syntax error|el error de sintaxis
die Laufzeit (Programm)|the runtime|el tiempo de ejecución
der Haltepunkt|the breakpoint|el punto de interrupción
der Quellcode|the source code|el código fuente
die Programmiersprache|the programming language|el lenguaje de programación
die Eingabe|the input|la entrada
die Ausgabe|the output|la salida`);
  V.unit('wp-22', 'PLUS', 'Verben für Fortgeschrittene', '🚴', `
entscheiden|to decide|decidir
erlauben|to allow/to permit|permitir
verbieten|to forbid/to ban|prohibir
vermeiden|to avoid|evitar
beschreiben|to describe|describir
erklären|to explain|explicar
erfinden|to invent|inventar
leiden|to suffer|sufrir
lügen|to lie|mentir
stehlen|to steal|robar
verstecken|to hide|esconder/ocultar
wachsen|to grow|crecer
verschwinden|to disappear|desaparecer
erscheinen|to appear|aparecer
verbessern|to improve|mejorar
verschlechtern|to worsen|empeorar
leihen (verleihen)|to lend|prestar
zurückgeben (Sache)|to give back/to return|devolver
verdienen (Geld)|to earn|ganar
hinzufügen|to add|añadir/agregar`);
  V.unit('wp-23', 'PLUS', 'Abstrakte Nomen', '💭', `
die Wahrheit|the truth|la verdad
die Lüge|the lie|la mentira
die Freiheit|the freedom|la libertad
die Gerechtigkeit|the justice|la justicia
der Frieden|the peace|la paz
der Krieg|the war|la guerra
das Leben|life|la vida
der Tod|death|la muerte
die Liebe|love|el amor
der Hass|hate/hatred|el odio
die Hoffnung|hope|la esperanza
der Traum|the dream|el sueño
die Kraft|the strength|la fuerza
die Macht|the power|el poder
das Wissen|the knowledge|el conocimiento
die Entscheidung|the decision|la decisión
die Lösung|the solution|la solución
der Zweifel|the doubt|la duda
die Gewohnheit|the habit|la costumbre/el hábito
die Geduld|the patience|la paciencia`);
  V.unit('wp-24', 'PLUS', 'Geschäft & Büro', '📎', `
die Firma|the company|la empresa/la compañía
der Kunde|the customer/the client|el cliente
die Rechnung (Firma)|the invoice|la factura
das Budget|the budget|el presupuesto
der Arbeitgeber|the employer|el empleador
der Angestellte|the employee|el empleado
der Lebenslauf|the CV/the résumé|el currículum
das Vorstellungsgespräch|the job interview/the interview|la entrevista de trabajo/la entrevista
die Kündigung (durch Arbeitnehmer)|the resignation|la renuncia/la dimisión
die Gewerkschaft|the trade union/the union|el sindicato
der Termin|the appointment|la cita
der Bericht|the report|el informe
die Unterschrift|the signature|la firma
der Anhang|the attachment|el archivo adjunto
die Abteilung|the department|el departamento
die Überstunden|overtime|las horas extra
die Steuererklärung|the tax return|la declaración de la renta
der Wettbewerb|the competition|la competencia
liefern|to deliver|entregar
bestellen|to order|pedir`);
})(typeof window !== 'undefined' ? window : globalThis);
