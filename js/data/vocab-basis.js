/* Vokabeln A1–B1.
   Eine Zeile = ein Wort:
   Deutsch|Englisch|Spanisch|Satz Deutsch|Satz Englisch|Satz Spanisch
   - Mehrere richtige Lösungen mit "/" trennen (die erste wird angezeigt).
   - Im englischen und spanischen Satz steht das gesuchte Wort zwischen *Sternchen*. */
(function (root) {
  const V = root.VOCAB = root.VOCAB || { units: [] };
  V.unit = (id, level, title, icon, lines) => V.units.push({ id, level, title, icon, lines });

  /* ---------- A1 ---------- */
  V.unit('a1-1', 'A1', 'Begrüßung', '👋', `
hallo|hello/hi|hola|Hallo, ich bin Ana.|*Hello*, I am Ana.|*Hola*, soy Ana.
danke|thank you/thanks|gracias|Danke für deine Hilfe.|*Thank you* for your help.|*Gracias* por tu ayuda.
bitte (Bitte um etwas)|please|por favor|Ein Wasser, bitte.|A water, *please*.|Un agua, *por favor*.
Guten Morgen|good morning|buenos días|Guten Morgen, wie geht es dir?|*Good morning*, how are you?|*Buenos días*, ¿cómo estás?
Gute Nacht|good night|buenas noches|Gute Nacht, bis morgen.|*Good night*, see you tomorrow.|*Buenas noches*, hasta mañana.
tschüss|bye/goodbye|adiós|Tschüss, bis bald!|*Bye*, see you soon!|*Adiós*, ¡hasta pronto!
ja|yes|sí|Ja, ich spreche ein bisschen Deutsch.|*Yes*, I speak a little German.|*Sí*, hablo un poco de alemán.
nein|no|no|Nein, heute nicht.|*No*, not today.|*No*, hoy no.
der Name|the name|el nombre|Mein Name ist Pablo.|My *name* is Pablo.|Mi *nombre* es Pablo.
Entschuldigung|excuse me/sorry|perdón/disculpe|Entschuldigung, wo ist der Bahnhof?|*Excuse me*, where is the station?|*Perdón*, ¿dónde está la estación?`);

  V.unit('a1-2', 'A1', 'Menschen & Familie', '👨‍👩‍👧', `
die Frau|the woman|la mujer|Die Frau liest ein Buch.|The *woman* is reading a book.|La *mujer* lee un libro.
der Mann|the man|el hombre|Der Mann trinkt Kaffee.|The *man* drinks coffee.|El *hombre* bebe café.
das Kind|the child/the kid|el niño|Das Kind spielt im Garten.|The *child* is playing in the garden.|El *niño* juega en el jardín.
die Mutter|the mother|la madre|Meine Mutter arbeitet viel.|My *mother* works a lot.|Mi *madre* trabaja mucho.
der Vater|the father|el padre|Sein Vater ist Lehrer.|His *father* is a teacher.|Su *padre* es profesor.
der Bruder|the brother|el hermano|Ich habe einen Bruder.|I have a *brother*.|Tengo un *hermano*.
die Schwester|the sister|la hermana|Meine Schwester wohnt in Madrid.|My *sister* lives in Madrid.|Mi *hermana* vive en Madrid.
der Freund (Kumpel)|the friend|el amigo|Pedro ist ein guter Freund.|Pedro is a good *friend*.|Pedro es un buen *amigo*.
die Familie|the family|la familia|Meine Familie ist groß.|My *family* is big.|Mi *familia* es grande.
die Leute|the people|la gente|Die Leute hier sind nett.|The *people* here are nice.|La *gente* aquí es simpática.`);

  V.unit('a1-3', 'A1', 'Essen & Trinken', '🍞', `
das Wasser|the water|el agua|Ich trinke viel Wasser.|I drink a lot of *water*.|Bebo mucha *agua*.
das Brot|the bread|el pan|Wir kaufen frisches Brot.|We buy fresh *bread*.|Compramos *pan* fresco.
der Kaffee|the coffee|el café|Ein Kaffee mit Milch, bitte.|A *coffee* with milk, please.|Un *café* con leche, por favor.
die Milch|the milk|la leche|Die Milch ist kalt.|The *milk* is cold.|La *leche* está fría.
der Apfel|the apple|la manzana|Der Apfel ist rot.|The *apple* is red.|La *manzana* es roja.
das Fleisch|the meat|la carne|Ich esse kein Fleisch.|I don't eat *meat*.|No como *carne*.
der Fisch (Essen)|the fish|el pescado|Der Fisch ist sehr gut.|The *fish* is very good.|El *pescado* está muy bueno.
essen|to eat|comer|Wir essen um zwei Uhr.|We *eat* at two o'clock.|*Comemos* a las dos.
trinken|to drink|beber/tomar|Was möchtest du trinken?|What would you like to *drink*?|¿Qué quieres *beber*?
die Rechnung (Restaurant)|the bill/the check|la cuenta|Die Rechnung, bitte.|The *bill*, please.|La *cuenta*, por favor.`);

  V.unit('a1-4', 'A1', 'Zahlen & Zeit', '🕒', `
eins|one|uno|Es ist ein Uhr.|It is *one* o'clock.|Es la *una*.
zwei|two|dos|Ich habe zwei Katzen.|I have *two* cats.|Tengo *dos* gatos.
fünf|five|cinco|Es sind fünf Euro.|It is *five* euros.|Son *cinco* euros.
zehn|ten|diez|Der Kurs beginnt um zehn.|The course starts at *ten*.|El curso empieza a las *diez*.
hundert|a hundred/one hundred/hundred|cien|Das kostet hundert Euro.|That costs a *hundred* euros.|Eso cuesta *cien* euros.
heute|today|hoy|Heute ist Montag.|*Today* is Monday.|*Hoy* es lunes.
morgen (der nächste Tag)|tomorrow|mañana|Ich komme morgen.|I am coming *tomorrow*.|Vengo *mañana*.
gestern|yesterday|ayer|Gestern war ich zu Hause.|*Yesterday* I was at home.|*Ayer* estuve en casa.
die Woche|the week|la semana|Eine Woche hat sieben Tage.|A *week* has seven days.|Una *semana* tiene siete días.
das Jahr|the year|el año|Dieses Jahr lerne ich Spanisch.|This *year* I am learning Spanish.|Este *año* aprendo español.`);

  V.unit('a1-5', 'A1', 'Wichtige Verben', '🏃', `
haben|to have|tener|Ich habe ein Auto.|I *have* a car.|*Tengo* un coche.
gehen|to go|ir|Ich gehe zur Arbeit.|I *go* to work.|*Voy* al trabajo.
machen|to do/to make|hacer|Was machst du heute?|What are you *doing* today?|¿Qué *haces* hoy?
sprechen|to speak/to talk|hablar|Sie spricht drei Sprachen.|She *speaks* three languages.|Ella *habla* tres idiomas.
wohnen/leben|to live|vivir|Wir wohnen in Berlin.|We *live* in Berlin.|*Vivimos* en Berlín.
arbeiten|to work|trabajar|Ich arbeite von Montag bis Freitag.|I *work* from Monday to Friday.|*Trabajo* de lunes a viernes.
wollen|to want|querer|Ich will Spanisch lernen.|I *want* to learn Spanish.|*Quiero* aprender español.
können|can/to be able to|poder|Kannst du mir helfen?|*Can* you help me?|¿*Puedes* ayudarme?
sehen|to see|ver|Ich sehe das Meer.|I *see* the sea.|*Veo* el mar.
kaufen|to buy|comprar|Sie kauft einen Apfel.|She *buys* an apple.|Ella *compra* una manzana.`);

  V.unit('a1-6', 'A1', 'Zuhause', '🏠', `
das Haus|the house|la casa|Das Haus ist alt.|The *house* is old.|La *casa* es vieja.
die Wohnung|the apartment/the flat|el piso/el apartamento|Die Wohnung hat drei Zimmer.|The *apartment* has three rooms.|El *piso* tiene tres habitaciones.
die Tür|the door|la puerta|Mach bitte die Tür zu.|Please close the *door*.|Cierra la *puerta*, por favor.
das Fenster|the window|la ventana|Das Fenster ist offen.|The *window* is open.|La *ventana* está abierta.
der Tisch|the table|la mesa|Das Buch liegt auf dem Tisch.|The book is on the *table*.|El libro está en la *mesa*.
der Stuhl|the chair|la silla|Dieser Stuhl ist bequem.|This *chair* is comfortable.|Esta *silla* es cómoda.
das Bett|the bed|la cama|Die Katze schläft im Bett.|The cat is sleeping in the *bed*.|El gato duerme en la *cama*.
die Küche|the kitchen|la cocina|Meine Mutter ist in der Küche.|My mother is in the *kitchen*.|Mi madre está en la *cocina*.
das Badezimmer|the bathroom|el baño|Wo ist das Badezimmer?|Where is the *bathroom*?|¿Dónde está el *baño*?
der Schlüssel|the key|la llave|Ich finde den Schlüssel nicht.|I can't find the *key*.|No encuentro la *llave*.`);

  V.unit('a1-7', 'A1', 'Eigenschaften & Farben', '🎨', `
groß|big/large|grande|Die Stadt ist sehr groß.|The city is very *big*.|La ciudad es muy *grande*.
klein|small/little|pequeño|Der Hund ist klein.|The dog is *small*.|El perro es *pequeño*.
gut|good|bueno|Das ist ein gutes Buch.|That is a *good* book.|Es un libro *bueno*.
schlecht|bad|malo|Das Wetter ist schlecht.|The weather is *bad*.|El tiempo es *malo*.
neu|new|nuevo|Mein Handy ist neu.|My phone is *new*.|Mi móvil es *nuevo*.
teuer|expensive|caro|Das Hotel ist teuer.|The hotel is *expensive*.|El hotel es *caro*.
billig|cheap|barato|Der Markt ist billig.|The market is *cheap*.|El mercado es *barato*.
rot|red|rojo|Das Auto ist rot.|The car is *red*.|El coche es *rojo*.
blau|blue|azul|Der Himmel ist blau.|The sky is *blue*.|El cielo es *azul*.
müde|tired|cansado|Pablo ist heute müde.|Pablo is *tired* today.|Pablo está *cansado* hoy.`);

  V.unit('a1-8', 'A1', 'Unterwegs in der Stadt', '🗺️', `
die Straße|the street|la calle|Die Straße ist lang.|The *street* is long.|La *calle* es larga.
links|left/on the left|a la izquierda|Die Bank ist links.|The bank is on the *left*.|El banco está *a la izquierda*.
rechts|right/on the right|a la derecha|Das Museum ist rechts.|The museum is on the *right*.|El museo está *a la derecha*.
geradeaus|straight ahead|todo recto|Gehen Sie geradeaus.|Go *straight ahead*.|Siga *todo recto*.
der Bahnhof|the train station/the station|la estación|Der Bahnhof ist nicht weit.|The *train station* isn't far.|La *estación* no está lejos.
der Zug|the train|el tren|Der Zug fährt um neun ab.|The *train* leaves at nine.|El *tren* sale a las nueve.
das Auto|the car|el coche/el carro|Wir fahren mit dem Auto.|We go by *car*.|Vamos en *coche*.
der Laden|the shop/the store|la tienda|Der Laden ist geschlossen.|The *shop* is closed.|La *tienda* está cerrada.
nah|near/close|cerca|Das Hotel ist nah am Strand.|The hotel is *near* the beach.|El hotel está *cerca* de la playa.
weit|far|lejos|Ist der Flughafen weit?|Is the airport *far*?|¿Está *lejos* el aeropuerto?`);

  /* ---------- A2 ---------- */
  V.unit('a2-1', 'A2', 'Alltag & Routine', '⏰', `
aufstehen|to get up|levantarse|Ich stehe um sieben auf.|I *get up* at seven.|Me *levanto* a las siete.
duschen|to take a shower/to shower|ducharse|Er duscht jeden Morgen.|He *takes a shower* every morning.|Se *ducha* cada mañana.
frühstücken|to have breakfast|desayunar|Wir frühstücken zusammen.|We *have breakfast* together.|*Desayunamos* juntos.
anfangen|to start/to begin|empezar/comenzar|Der Film fängt um acht an.|The film *starts* at eight.|La película *empieza* a las ocho.
zurückkommen|to come back/to return|volver/regresar|Wann kommst du zurück?|When are you *coming back*?|¿Cuándo *vuelves*?
schlafen gehen|to go to bed|acostarse|Die Kinder gehen früh schlafen.|The children *go to bed* early.|Los niños se *acuestan* temprano.
immer|always|siempre|Sie kommt immer zu spät.|She is *always* late.|*Siempre* llega tarde.
manchmal|sometimes|a veces|Manchmal koche ich abends.|*Sometimes* I cook in the evening.|*A veces* cocino por la noche.
nie|never|nunca|Ich trinke nie Alkohol.|I *never* drink alcohol.|*Nunca* bebo alcohol.
aufräumen|to tidy up/to clean up|ordenar|Ich muss mein Zimmer aufräumen.|I have to *tidy up* my room.|Tengo que *ordenar* mi habitación.`);

  V.unit('a2-2', 'A2', 'Reisen', '✈️', `
die Reise|the trip/the journey|el viaje|Die Reise war wunderbar.|The *trip* was wonderful.|El *viaje* fue maravilloso.
der Flughafen|the airport|el aeropuerto|Wir treffen uns am Flughafen.|We are meeting at the *airport*.|Nos vemos en el *aeropuerto*.
der Koffer|the suitcase|la maleta|Mein Koffer ist zu schwer.|My *suitcase* is too heavy.|Mi *maleta* pesa demasiado.
der Reisepass|the passport|el pasaporte|Hast du deinen Reisepass dabei?|Do you have your *passport* with you?|¿Llevas tu *pasaporte*?
die Fahrkarte|the ticket|el billete/el boleto|Ich möchte eine Fahrkarte nach Sevilla.|I would like a *ticket* to Seville.|Quiero un *billete* para Sevilla.
buchen|to book|reservar|Wir haben ein Zimmer gebucht.|We have *booked* a room.|Hemos *reservado* una habitación.
der Strand|the beach|la playa|Der Strand war fast leer.|The *beach* was almost empty.|La *playa* estaba casi vacía.
der Berg|the mountain|la montaña|Im Winter fahren wir in die Berge.|In winter we go to the *mountains*.|En invierno vamos a la *montaña*.
ankommen|to arrive|llegar|Der Bus kommt um sechs an.|The bus *arrives* at six.|El autobús *llega* a las seis.
die Verspätung|the delay|el retraso|Der Flug hat eine Stunde Verspätung.|The flight has a one-hour *delay*.|El vuelo tiene una hora de *retraso*.`);

  V.unit('a2-3', 'A2', 'Einkaufen & Kleidung', '👕', `
das Hemd|the shirt|la camisa|Dieses Hemd gefällt mir.|I like this *shirt*.|Me gusta esta *camisa*.
die Hose|the trousers/the pants|el pantalón/los pantalones|Die Hose ist mir zu kurz.|The *trousers* are too short for me.|El *pantalón* me queda corto.
die Schuhe|the shoes|los zapatos|Ich brauche neue Schuhe.|I need new *shoes*.|Necesito *zapatos* nuevos.
die Jacke|the jacket|la chaqueta|Nimm eine Jacke mit.|Take a *jacket* with you.|Llévate una *chaqueta*.
anprobieren|to try on|probarse|Kann ich es anprobieren?|Can I *try* it *on*?|¿Puedo *probármelo*?
die Größe|the size|la talla|Welche Größe haben Sie?|What *size* are you?|¿Qué *talla* tiene?
der Preis|the price|el precio|Der Preis ist zu hoch.|The *price* is too high.|El *precio* es demasiado alto.
bezahlen|to pay|pagar|Kann ich mit Karte bezahlen?|Can I *pay* by card?|¿Puedo *pagar* con tarjeta?
das Angebot (Sonderangebot)|the special offer/the offer|la oferta|Heute gibt es ein Angebot.|There is a *special offer* today.|Hoy hay una *oferta*.
umtauschen|to exchange|cambiar|Ich möchte diese Schuhe umtauschen.|I would like to *exchange* these shoes.|Quiero *cambiar* estos zapatos.`);

  V.unit('a2-4', 'A2', 'Körper & Gesundheit', '🩺', `
der Kopf|the head|la cabeza|Mir tut der Kopf weh.|My *head* hurts.|Me duele la *cabeza*.
die Hand|the hand|la mano|Gib mir deine Hand.|Give me your *hand*.|Dame la *mano*.
das Bein|the leg|la pierna|Er hat sich das Bein gebrochen.|He broke his *leg*.|Se rompió la *pierna*.
der Rücken|the back|la espalda|Mein Rücken tut weh.|My *back* hurts.|Me duele la *espalda*.
krank|sick/ill|enfermo|Er ist seit Montag krank.|He has been *sick* since Monday.|Está *enfermo* desde el lunes.
der Arzt|the doctor|el médico|Du solltest zum Arzt gehen.|You should go to the *doctor*.|Deberías ir al *médico*.
die Apotheke|the pharmacy|la farmacia|Gibt es hier eine Apotheke?|Is there a *pharmacy* here?|¿Hay una *farmacia* por aquí?
das Fieber|the fever|la fiebre|Das Kind hat Fieber.|The child has a *fever*.|El niño tiene *fiebre*.
gesund|healthy|sano|Er ist jung und gesund.|He is young and *healthy*.|Es joven y *sano*.
sich ausruhen|to rest|descansar|Du musst dich ausruhen.|You have to *rest*.|Tienes que *descansar*.`);

  V.unit('a2-5', 'A2', 'Arbeit & Schule', '💼', `
der Chef|the boss|el jefe|Mein Chef ist sehr fair.|My *boss* is very fair.|Mi *jefe* es muy justo.
der Kollege|the colleague/the coworker|el compañero/el colega|Mein Kollege hilft mir oft.|My *colleague* often helps me.|Mi *compañero* me ayuda a menudo.
das Büro|the office|la oficina|Das Büro ist im dritten Stock.|The *office* is on the third floor.|La *oficina* está en el tercer piso.
die Besprechung|the meeting|la reunión|Die Besprechung dauert eine Stunde.|The *meeting* takes an hour.|La *reunión* dura una hora.
das Gehalt|the salary|el sueldo/el salario|Das Gehalt ist gut.|The *salary* is good.|El *sueldo* es bueno.
lernen|to learn|aprender|Ich lerne jeden Tag etwas Neues.|I *learn* something new every day.|*Aprendo* algo nuevo cada día.
die Prüfung|the exam/the test|el examen|Die Prüfung war leicht.|The *exam* was easy.|El *examen* fue fácil.
die Frage|the question|la pregunta|Ich habe eine Frage.|I have a *question*.|Tengo una *pregunta*.
die Antwort|the answer|la respuesta|Niemand kennt die Antwort.|Nobody knows the *answer*.|Nadie sabe la *respuesta*.
schwierig|difficult/hard|difícil|Diese Aufgabe ist schwierig.|This task is *difficult*.|Esta tarea es *difícil*.`);

  V.unit('a2-6', 'A2', 'Wetter & Natur', '🌦️', `
der Regen|the rain|la lluvia|Ich mag den Regen nicht.|I don't like the *rain*.|No me gusta la *lluvia*.
die Sonne|the sun|el sol|Die Sonne scheint.|The *sun* is shining.|Brilla el *sol*.
der Schnee|the snow|la nieve|In den Bergen liegt Schnee.|There is *snow* in the mountains.|Hay *nieve* en las montañas.
der Wind|the wind|el viento|Heute weht viel Wind.|There is a lot of *wind* today.|Hoy hace mucho *viento*.
heiß|hot|caliente|Vorsicht, die Suppe ist heiß.|Careful, the soup is *hot*.|Cuidado, la sopa está *caliente*.
kalt|cold|frío|Das Wasser ist kalt.|The water is *cold*.|El agua está *fría*.
der Baum|the tree|el árbol|Der Baum ist hundert Jahre alt.|The *tree* is a hundred years old.|El *árbol* tiene cien años.
der Fluss|the river|el río|Wir schwimmen im Fluss.|We swim in the *river*.|Nadamos en el *río*.
der Wald|the forest|el bosque|Im Wald ist es ruhig.|It is quiet in the *forest*.|En el *bosque* hay silencio.
das Tier|the animal|el animal|Welches Tier magst du am liebsten?|Which *animal* do you like best?|¿Qué *animal* te gusta más?`);

  V.unit('a2-7', 'A2', 'Verbindungswörter & Fragen', '🔗', `
weil|because|porque|Ich bleibe hier, weil es regnet.|I am staying here *because* it is raining.|Me quedo aquí *porque* llueve.
aber|but|pero|Es ist klein, aber schön.|It is small *but* nice.|Es pequeño, *pero* bonito.
wenn/falls|if|si|Wenn du willst, gehen wir.|*If* you want, we can go.|*Si* quieres, nos vamos.
wann|when|cuándo|Wann fährt der Zug ab?|*When* does the train leave?|¿*Cuándo* sale el tren?
warum|why|por qué|Warum lernst du Spanisch?|*Why* are you learning Spanish?|¿*Por qué* aprendes español?
wie viel|how much|cuánto|Wie viel kostet das?|*How much* does it cost?|¿*Cuánto* cuesta?
auch|also/too|también|Ich komme auch.|I am coming *too*.|Yo *también* voy.
vielleicht|maybe/perhaps|quizás/tal vez|Vielleicht morgen.|*Maybe* tomorrow.|*Quizás* mañana.
danach/dann|then/afterwards|después/luego|Wir essen, und danach gehen wir.|We eat, and *then* we leave.|Comemos y *después* nos vamos.
während|while|mientras|Ich höre Musik, während ich koche.|I listen to music *while* I cook.|Escucho música *mientras* cocino.`);

  /* ---------- B1 ---------- */
  V.unit('b1-1', 'B1', 'Gefühle & Beziehungen', '💛', `
sich freuen|to be glad/to be happy|alegrarse|Ich freue mich, dich zu sehen.|I *am glad* to see you.|Me *alegro* de verte.
sich Sorgen machen|to worry|preocuparse|Mach dir keine Sorgen.|Don't *worry*.|No te *preocupes*.
vermissen|to miss|echar de menos/extrañar|Ich vermisse meine Familie.|I *miss* my family.|*Echo de menos* a mi familia.
enttäuscht|disappointed|decepcionado|Er war sehr enttäuscht.|He was very *disappointed*.|Estaba muy *decepcionado*.
das Vertrauen|the trust|la confianza|Vertrauen braucht Zeit.|*Trust* takes time.|La *confianza* necesita tiempo.
sich streiten|to argue|discutir|Sie streiten sich oft über Geld.|They often *argue* about money.|*Discuten* a menudo por dinero.
verzeihen|to forgive|perdonar|Kannst du mir verzeihen?|Can you *forgive* me?|¿Puedes *perdonarme*?
stolz|proud|orgulloso|Ich bin stolz auf dich.|I am *proud* of you.|Estoy *orgulloso* de ti.
die Angst|the fear|el miedo|Sie hat keine Angst vor dem Fliegen.|She has no *fear* of flying.|No tiene *miedo* a volar.
sich verlieben|to fall in love|enamorarse|Sie haben sich in Rom verliebt.|They *fell in love* in Rome.|Se *enamoraron* en Roma.`);

  V.unit('b1-2', 'B1', 'Meinung & Diskussion', '💬', `
die Meinung|the opinion|la opinión|Meiner Meinung nach ist das falsch.|In my *opinion*, that is wrong.|En mi *opinión*, eso es falso.
zustimmen|to agree|estar de acuerdo|Ich stimme dir zu.|I *agree* with you.|*Estoy de acuerdo* contigo.
der Vorteil|the advantage|la ventaja|Das hat einen großen Vorteil.|That has a big *advantage*.|Eso tiene una gran *ventaja*.
der Nachteil|the disadvantage|la desventaja|Der einzige Nachteil ist der Preis.|The only *disadvantage* is the price.|La única *desventaja* es el precio.
jedoch|however|sin embargo|Es ist teuer, jedoch lohnt es sich.|It is expensive; *however*, it is worth it.|Es caro; *sin embargo*, vale la pena.
obwohl|although/even though|aunque|Obwohl es spät ist, arbeitet er.|*Although* it is late, he is working.|*Aunque* es tarde, está trabajando.
deshalb|therefore/that's why|por eso|Ich war krank, deshalb blieb ich zu Hause.|I was ill, and *therefore* I stayed at home.|Estaba enfermo, *por eso* me quedé en casa.
überzeugen|to convince|convencer|Du hast mich überzeugt.|You have *convinced* me.|Me has *convencido*.
vorschlagen|to suggest|proponer/sugerir|Ich schlage eine Pause vor.|I *suggest* a break.|*Propongo* un descanso.
das Beispiel|the example|el ejemplo|Kannst du mir ein Beispiel geben?|Can you give me an *example*?|¿Puedes darme un *ejemplo*?`);

  V.unit('b1-3', 'B1', 'Wohnen & Verträge', '📝', `
die Miete|the rent|el alquiler|Die Miete ist wieder gestiegen.|The *rent* has gone up again.|El *alquiler* ha vuelto a subir.
der Vertrag|the contract|el contrato|Lies den Vertrag, bevor du unterschreibst.|Read the *contract* before you sign.|Lee el *contrato* antes de firmar.
unterschreiben|to sign|firmar|Wo muss ich unterschreiben?|Where do I have to *sign*?|¿Dónde tengo que *firmar*?
umziehen (Wohnung)|to move|mudarse|Wir ziehen im Mai um.|We are *moving* in May.|Nos *mudamos* en mayo.
der Nachbar|the neighbour/the neighbor|el vecino|Der Nachbar ist sehr laut.|The *neighbour* is very noisy.|El *vecino* es muy ruidoso.
reparieren|to repair/to fix|reparar/arreglar|Jemand muss die Heizung reparieren.|Someone has to *repair* the heating.|Alguien tiene que *reparar* la calefacción.
kaputt|broken|roto|Die Waschmaschine ist kaputt.|The washing machine is *broken*.|El vaso está *roto*.
sich beschweren|to complain|quejarse|Er beschwert sich über den Lärm.|He *complains* about the noise.|Se *queja* del ruido.
die Versicherung|the insurance|el seguro|Die Versicherung zahlt den Schaden.|The *insurance* pays for the damage.|El *seguro* paga los daños.
das Formular|the form|el formulario|Füllen Sie bitte dieses Formular aus.|Please fill in this *form*.|Rellene este *formulario*, por favor.`);

  V.unit('b1-4', 'B1', 'Medien & Technik', '📱', `
die Nachrichten|the news|las noticias|Hast du die Nachrichten gesehen?|Have you seen the *news*?|¿Has visto las *noticias*?
der Bildschirm|the screen|la pantalla|Der Bildschirm ist zu dunkel.|The *screen* is too dark.|La *pantalla* está demasiado oscura.
herunterladen|to download|descargar|Du kannst die App kostenlos herunterladen.|You can *download* the app for free.|Puedes *descargar* la aplicación gratis.
das Passwort|the password|la contraseña|Ich habe mein Passwort vergessen.|I have forgotten my *password*.|He olvidado mi *contraseña*.
aufladen (Akku)|to charge|cargar|Ich muss mein Handy aufladen.|I need to *charge* my phone.|Tengo que *cargar* el móvil.
die Verbindung|the connection|la conexión|Die Verbindung ist sehr langsam.|The *connection* is very slow.|La *conexión* es muy lenta.
teilen|to share|compartir|Teile den Link mit deinen Freunden.|*Share* the link with your friends.|*Comparte* el enlace con tus amigos.
löschen|to delete|borrar/eliminar|Ich habe die Datei gelöscht.|I have *deleted* the file.|He *borrado* el archivo.
die Werbung|the advertising|la publicidad|Es gibt zu viel Werbung.|There is too much *advertising*.|Hay demasiada *publicidad*.
das Gerät|the device|el dispositivo/el aparato|Schalten Sie das Gerät aus.|Switch off the *device*.|Apague el *dispositivo*.`);

  V.unit('b1-5', 'B1', 'Ziele & Erfahrungen', '🎯', `
das Ziel|the goal/the aim|el objetivo/la meta|Mein Ziel ist es, fließend zu sprechen.|My *goal* is to speak fluently.|Mi *objetivo* es hablar con fluidez.
erreichen|to achieve/to reach|lograr/alcanzar|Sie hat viel erreicht.|She has *achieved* a lot.|Ha *logrado* mucho.
die Erfahrung|the experience|la experiencia|Er hat viel Erfahrung.|He has a lot of *experience*.|Tiene mucha *experiencia*.
versuchen|to try|intentar/tratar de|Ich versuche, jeden Tag zu üben.|I *try* to practise every day.|*Intento* practicar cada día.
scheitern|to fail|fracasar|Das Projekt ist gescheitert.|The project *failed*.|El proyecto *fracasó*.
der Erfolg|the success|el éxito|Das Konzert war ein Erfolg.|The concert was a *success*.|El concierto fue un *éxito*.
sich bewerben (Stelle)|to apply|solicitar/postularse|Sie bewirbt sich um die Stelle.|She is *applying* for the job.|Ella va a *solicitar* el puesto.
die Fähigkeit|the skill/the ability|la habilidad|Geduld ist eine wichtige Fähigkeit.|Patience is an important *skill*.|La paciencia es una *habilidad* importante.
aufgeben|to give up|rendirse|Gib niemals auf!|Never *give up*!|¡No te *rindas* nunca!
sich gewöhnen an|to get used to|acostumbrarse a|Ich gewöhne mich an die Hitze.|I am *getting used to* the heat.|Me estoy *acostumbrando* al calor.`);

  V.unit('b1-6', 'B1', 'Umwelt & Gesellschaft', '🌍', `
die Umwelt|the environment|el medio ambiente|Wir müssen die Umwelt schützen.|We must protect the *environment*.|Debemos proteger el *medio ambiente*.
schützen|to protect|proteger|Der Helm schützt den Kopf.|The helmet *protects* the head.|El casco *protege* la cabeza.
der Müll|the rubbish/the garbage/the trash|la basura|Bring bitte den Müll raus.|Please take out the *rubbish*.|Saca la *basura*, por favor.
die Gesellschaft|the society|la sociedad|Die Gesellschaft verändert sich.|*Society* is changing.|La *sociedad* está cambiando.
das Gesetz|the law|la ley|Das neue Gesetz gilt ab Januar.|The new *law* applies from January.|La nueva *ley* se aplica desde enero.
die Regierung|the government|el gobierno|Die Regierung hat Hilfe versprochen.|The *government* has promised help.|El *gobierno* ha prometido ayuda.
die Armut|the poverty|la pobreza|Armut ist ein weltweites Problem.|*Poverty* is a global problem.|La *pobreza* es un problema mundial.
verschwenden|to waste|desperdiciar/malgastar|Wir dürfen kein Wasser verschwenden.|We must not *waste* water.|No debemos *desperdiciar* agua.
zunehmen (mehr werden)|to increase|aumentar|Der Verkehr nimmt zu.|Traffic is *increasing*.|El tráfico está *aumentando*.
die Zukunft|the future|el futuro|Niemand kennt die Zukunft.|Nobody knows the *future*.|Nadie conoce el *futuro*.`);
})(typeof window !== 'undefined' ? window : globalThis);
