/* Alltagsgespräche. Zeile: P oder U|Deutsch|Englisch|Spanisch|Italienisch. P = Gesprächspartner, U = du.
   Bei U sind mehrere Formulierungen mit " // " möglich. */
(function (root) {
  const d = (id, level, group, title, icon, who, text) => root.DIALOGE.push({
    id, level, group, title, icon, who,
    lines: text.trim().split('\n').map(l => { const [r, de, en, es, it] = l.split('|'); return { r, de, en: en.split(' // '), es: es.split(' // '), it: it.split(' // ') }; })
  });

  d('d-wiegehts', 'A1', 'Alltag', 'Wie geht’s?', '🙂', 'Marta', `
P|Hallo! Wie geht es dir?|Hi! How are you?|¡Hola! ¿Cómo estás?|Ciao! Come stai?
U|Gut, danke. Und dir?|Fine, thanks. And you? // I'm fine, thank you. And you?|Bien, gracias. ¿Y tú?|Bene, grazie. E tu?
P|Auch gut, aber ich bin ein bisschen müde.|I'm fine too, but I'm a little tired.|También bien, pero estoy un poco cansada.|Anch'io sto bene, ma sono un po' stanca.
U|Warum bist du müde?|Why are you tired?|¿Por qué estás cansada?|Perché sei stanca?
P|Ich arbeite viel. Und was machst du heute?|I work a lot. And what are you doing today?|Trabajo mucho. ¿Y qué haces hoy?|Lavoro molto. E che cosa fai oggi?
U|Heute lerne ich und dann koche ich.|Today I study and then I cook. // Today I'm studying and then I'm cooking.|Hoy estudio y luego cocino.|Oggi studio e poi cucino.
P|Sehr schön! Bis bald!|Very nice! See you soon!|¡Qué bien! ¡Hasta pronto!|Che bello! A presto!
U|Bis bald! Schönen Tag!|See you soon! Have a nice day!|¡Hasta pronto! ¡Buen día! // ¡Hasta pronto! ¡Que tengas un buen día!|A presto! Buona giornata!`);
  d('d-baecker', 'A1', 'Alltag', 'Beim Bäcker', '🥖', 'Verkäuferin', `
P|Guten Morgen! Was darf es sein?|Good morning! What can I get you?|¡Buenos días! ¿Qué le pongo?|Buongiorno! Che cosa le do?
U|Ein Brot und zwei Äpfel, bitte.|A loaf of bread and two apples, please. // One loaf of bread and two apples, please.|Un pan y dos manzanas, por favor.|Un pane e due mele, per favore.
P|Noch etwas?|Anything else?|¿Algo más?|Altro?
U|Ja, einen Kaffee ohne Zucker.|Yes, a coffee without sugar. // Yes, one coffee without sugar.|Sí, un café sin azúcar.|Sì, un caffè senza zucchero.
P|Gern. Zum Mitnehmen?|Of course. To take away?|Claro. ¿Para llevar?|Certo. Da portare via?
U|Ja, zum Mitnehmen. Was kostet das?|Yes, to take away. How much is it?|Sí, para llevar. ¿Cuánto cuesta? // Sí, para llevar. ¿Cuánto es?|Sì, da portare via. Quanto costa? // Sì, da portare via. Quant'è?
P|Das macht sechs Euro.|That is six euros.|Son seis euros.|Sono sei euro.
U|Hier bitte. Schönen Tag!|Here you are. Have a nice day!|Aquí tiene. ¡Buen día! // Aquí tiene. ¡Que tenga un buen día!|Ecco a lei. Buona giornata!`);
  d('d-markt', 'A1', 'Alltag', 'Im Supermarkt', '🛒', 'Mitarbeiter', `
P|Hallo, suchen Sie etwas?|Hello, are you looking for something?|Hola, ¿busca algo?|Buongiorno, cerca qualcosa?
U|Ja, wo ist die Milch?|Yes, where is the milk?|Sí, ¿dónde está la leche?|Sì, dov'è il latte?
P|Die Milch ist hinten rechts.|The milk is at the back on the right.|La leche está al fondo a la derecha.|Il latte è in fondo a destra.
U|Haben Sie auch Eier?|Do you have eggs too? // Do you also have eggs?|¿Tiene huevos también? // ¿También tiene huevos?|Avete anche le uova? // Avete anche delle uova?
P|Ja, neben dem Käse.|Yes, next to the cheese.|Sí, al lado del queso.|Sì, accanto al formaggio.
U|Danke. Kann ich mit Karte bezahlen?|Thank you. Can I pay by card?|Gracias. ¿Puedo pagar con tarjeta?|Grazie. Posso pagare con la carta?
P|Natürlich. Brauchen Sie eine Tüte?|Of course. Do you need a bag?|Claro. ¿Necesita una bolsa?|Certo. Ha bisogno di una borsa?
U|Nein danke, ich habe eine Tasche.|No thanks, I have a bag. // No, thank you, I have a bag.|No, gracias, tengo una bolsa.|No, grazie, ho una borsa.`);
  d('d-wetter', 'A1', 'Alltag', 'Übers Wetter reden', '☀️', 'Nachbar', `
P|Guten Morgen! Schönes Wetter heute.|Good morning! Nice weather today.|¡Buenos días! Hoy hace buen tiempo.|Buongiorno! Oggi fa bel tempo.
U|Ja, die Sonne scheint.|Yes, the sun is shining.|Sí, hace sol.|Sì, c'è il sole. // Sì, splende il sole.
P|Gestern war es sehr kalt.|Yesterday it was very cold.|Ayer hizo mucho frío.|Ieri faceva molto freddo.
U|Ja, und es hat viel geregnet.|Yes, and it rained a lot.|Sí, y llovió mucho.|Sì, e ha piovuto molto.
P|Und morgen? Wissen Sie das?|And tomorrow? Do you know?|¿Y mañana? ¿Lo sabe?|E domani? Lo sa?
U|Morgen ist es warm.|Tomorrow it will be warm. // It will be warm tomorrow.|Mañana hace calor. // Mañana va a hacer calor.|Domani fa caldo. // Domani farà caldo.
P|Sehr gut! Dann gehe ich an den Strand.|Very good! Then I'm going to the beach.|¡Muy bien! Entonces voy a la playa.|Benissimo! Allora vado in spiaggia.
U|Gute Idee! Viel Spaß!|Good idea! Have fun!|¡Buena idea! ¡Que se divierta!|Buona idea! Buon divertimento!`);
  d('d-familie', 'A1', 'Alltag', 'Über die Familie', '👨‍👩‍👧', 'Elena', `
P|Hast du Geschwister?|Do you have any brothers or sisters?|¿Tienes hermanos?|Hai fratelli o sorelle?
U|Ja, ich habe einen Bruder und eine Schwester.|Yes, I have a brother and a sister.|Sí, tengo un hermano y una hermana.|Sì, ho un fratello e una sorella.
P|Wie alt ist dein Bruder?|How old is your brother?|¿Cuántos años tiene tu hermano?|Quanti anni ha tuo fratello?
U|Er ist zwanzig Jahre alt.|He is twenty years old. // He is twenty.|Tiene veinte años.|Ha vent'anni.
P|Und wo wohnen deine Eltern?|And where do your parents live?|¿Y dónde viven tus padres?|E dove abitano i tuoi genitori?
U|Meine Eltern wohnen in Berlin.|My parents live in Berlin.|Mis padres viven en Berlín.|I miei genitori abitano a Berlino.
P|Hast du auch Haustiere?|Do you have any pets too?|¿También tienes animales?|Hai anche animali?
U|Ja, einen Hund und zwei Katzen.|Yes, a dog and two cats. // Yes, one dog and two cats.|Sí, un perro y dos gatos.|Sì, un cane e due gatti.`);
  d('d-restaurant', 'A2', 'Alltag', 'Im Restaurant', '🍝', 'Kellner', `
P|Guten Abend! Haben Sie reserviert?|Good evening! Do you have a reservation?|¡Buenas noches! ¿Tiene una reserva?|Buonasera! Ha una prenotazione?
U|Nein. Haben Sie einen Tisch für zwei Personen?|No. Do you have a table for two?|No. ¿Tiene una mesa para dos personas? // No. ¿Tiene una mesa para dos?|No. Avete un tavolo per due persone? // No. Avete un tavolo per due?
P|Ja, am Fenster. Was möchten Sie trinken?|Yes, by the window. What would you like to drink?|Sí, junto a la ventana. ¿Qué quiere beber?|Sì, vicino alla finestra. Che cosa vuole bere?
U|Ein Wasser und ein Glas Wein, bitte.|A water and a glass of wine, please.|Un agua y una copa de vino, por favor.|Un'acqua e un bicchiere di vino, per favore.
P|Und was möchten Sie essen?|And what would you like to eat?|¿Y qué quiere comer?|E che cosa vuole mangiare?
U|Ich nehme den Fisch. Was empfehlen Sie als Nachtisch?|I'll have the fish. What do you recommend for dessert?|Quiero el pescado. ¿Qué recomienda de postre? // Tomo el pescado. ¿Qué recomienda de postre?|Prendo il pesce. Che cosa consiglia come dolce?
P|Der Kuchen ist sehr lecker.|The cake is delicious.|La tarta está muy rica.|La torta è molto buona.
U|Dann nehme ich den Kuchen. Und die Rechnung, bitte.|Then I'll have the cake. And the bill, please.|Entonces quiero la tarta. Y la cuenta, por favor. // Entonces tomo la tarta. Y la cuenta, por favor.|Allora prendo la torta. E il conto, per favore.`);
  d('d-verabreden', 'A2', 'Alltag', 'Sich mit Freunden verabreden', '📅', 'Pablo', `
P|Hast du am Samstag Zeit?|Do you have time on Saturday?|¿Tienes tiempo el sábado?|Hai tempo sabato?
U|Ja, am Nachmittag habe ich Zeit.|Yes, I have time in the afternoon. // Yes, I'm free in the afternoon.|Sí, por la tarde tengo tiempo. // Sí, tengo tiempo por la tarde.|Sì, nel pomeriggio ho tempo. // Sì, ho tempo nel pomeriggio.
P|Wollen wir ins Kino gehen?|Shall we go to the cinema?|¿Vamos al cine?|Andiamo al cinema?
U|Gern! Um wie viel Uhr treffen wir uns?|I'd love to! What time shall we meet? // Sure! What time shall we meet?|¡Con mucho gusto! ¿A qué hora nos vemos? // ¡Claro! ¿A qué hora quedamos?|Volentieri! A che ora ci vediamo?
P|Um fünf vor dem Kino?|At five in front of the cinema?|¿A las cinco delante del cine?|Alle cinque davanti al cinema?
U|Geht auch um sechs? Ich muss noch einkaufen.|Is six okay too? I still have to go shopping. // Would six work? I still have to go shopping.|¿Puede ser a las seis? Todavía tengo que comprar. // ¿Puede ser a las seis? Todavía tengo que hacer la compra.|Va bene anche alle sei? Devo ancora fare la spesa.
P|Kein Problem, um sechs.|No problem, at six.|Sin problema, a las seis.|Nessun problema, alle sei.
U|Super, bis Samstag!|Great, see you on Saturday!|¡Genial, hasta el sábado!|Perfetto, a sabato!`);
  d('d-kleidung', 'A2', 'Alltag', 'Kleidung kaufen', '👕', 'Verkäuferin', `
P|Kann ich Ihnen helfen?|Can I help you?|¿Puedo ayudarle?|Posso aiutarla?
U|Ja, ich suche eine blaue Jacke.|Yes, I'm looking for a blue jacket.|Sí, busco una chaqueta azul.|Sì, cerco una giacca blu.
P|Welche Größe brauchen Sie?|What size do you need?|¿Qué talla necesita?|Di che taglia ha bisogno?
U|Ich weiß nicht. Kann ich diese anprobieren?|I don't know. Can I try this one on?|No sé. ¿Puedo probarme esta? // No lo sé. ¿Puedo probarme esta?|Non lo so. Posso provare questa?
P|Natürlich. Und, passt sie?|Of course. So, does it fit?|Claro. ¿Le queda bien?|Certo. Va bene?
U|Sie ist zu groß. Haben Sie sie auch kleiner?|It's too big. Do you have a smaller one?|Es demasiado grande. ¿La tiene más pequeña? // Me queda grande. ¿La tiene más pequeña?|È troppo grande. Ce l'ha più piccola?
P|Ja, hier. Sie kostet fünfzig Euro.|Yes, here you are. It costs fifty euros.|Sí, aquí tiene. Cuesta cincuenta euros.|Sì, ecco. Costa cinquanta euro.
U|Perfekt, ich nehme sie.|Perfect, I'll take it.|Perfecto, me la llevo.|Perfetto, la prendo.`);
  d('d-tag', 'A2', 'Alltag', 'Wie war dein Tag?', '🏠', 'Ana', `
P|Da bist du ja! Wie war dein Tag?|There you are! How was your day?|¡Por fin! ¿Qué tal tu día?|Eccoti! Com'è andata la giornata?
U|Lang, aber gut. Ich habe viel gearbeitet.|Long, but good. I worked a lot.|Largo, pero bueno. He trabajado mucho. // Largo, pero bien. Trabajé mucho.|Lunga, ma buona. Ho lavorato molto.
P|Hast du schon gegessen?|Have you eaten yet?|¿Ya has comido?|Hai già mangiato?
U|Nein, ich habe großen Hunger.|No, I'm very hungry.|No, tengo mucha hambre.|No, ho molta fame.
P|Ich habe eine Suppe gekocht.|I made some soup.|He hecho una sopa.|Ho preparato una zuppa.
U|Toll, danke! Und was hast du heute gemacht?|Great, thanks! And what did you do today?|¡Genial, gracias! ¿Y qué has hecho hoy? // ¡Genial, gracias! ¿Y tú qué has hecho hoy?|Fantastico, grazie! E tu che cosa hai fatto oggi? // Fantastico, grazie! E che cosa hai fatto oggi?
P|Ich habe meine Schwester besucht.|I visited my sister.|He visitado a mi hermana.|Sono stata da mia sorella.
U|Wie schön! Wie geht es ihr?|How nice! How is she?|¡Qué bien! ¿Cómo está?|Che bello! Come sta?`);
  d('d-hobby', 'A2', 'Alltag', 'Über Hobbys reden', '🎸', 'Leo', `
P|Was machst du gern in deiner Freizeit?|What do you like doing in your free time?|¿Qué te gusta hacer en tu tiempo libre?|Che cosa ti piace fare nel tempo libero?
U|Ich höre gern Musik und koche gern.|I like listening to music and cooking. // I like to listen to music and cook.|Me gusta escuchar música y cocinar.|Mi piace ascoltare musica e cucinare. // Mi piace ascoltare la musica e cucinare.
P|Machst du auch Sport?|Do you do any sport?|¿También haces deporte?|Fai anche sport?
U|Ja, ich spiele jeden Sonntag Fußball.|Yes, I play football every Sunday.|Sí, juego al fútbol todos los domingos. // Sí, juego al fútbol cada domingo.|Sì, gioco a calcio ogni domenica. // Sì, gioco a calcio tutte le domeniche.
P|Ich schwimme lieber. Und im Winter?|I prefer swimming. And in winter?|Yo prefiero nadar. ¿Y en invierno?|Io preferisco nuotare. E d'inverno?
U|Im Winter lese ich viel oder schaue Filme.|In winter I read a lot or watch films. // In winter I read a lot or watch movies.|En invierno leo mucho o veo películas.|D'inverno leggo molto o guardo film.
P|Spielst du ein Instrument?|Do you play an instrument?|¿Tocas algún instrumento?|Suoni uno strumento?
U|Noch nicht, aber ich möchte Gitarre lernen.|Not yet, but I would like to learn the guitar. // Not yet, but I'd like to learn to play the guitar.|Todavía no, pero quiero aprender a tocar la guitarra. // Todavía no, pero me gustaría aprender a tocar la guitarra.|Non ancora, ma vorrei imparare a suonare la chitarra.`);
  d('d-nachbar', 'A2', 'Alltag', 'Der neue Nachbar', '🚪', 'Nachbarin', `
P|Hallo, ich bin Laura. Wohnen Sie auch hier?|Hello, I'm Laura. Do you live here too?|Hola, soy Laura. ¿También vive aquí?|Buongiorno, sono Laura. Abita qui anche lei?
U|Ja, ich bin Ihr neuer Nachbar.|Yes, I'm your new neighbour. // Yes, I'm your new neighbor.|Sí, soy su nuevo vecino. // Sí, soy su nueva vecina.|Sì, sono il suo nuovo vicino. // Sì, sono la sua nuova vicina.
P|Willkommen! Gefällt Ihnen die Wohnung?|Welcome! Do you like the flat?|¡Bienvenido! ¿Le gusta el piso?|Benvenuto! Le piace l'appartamento?
U|Ja, sie ist klein, aber sehr ruhig.|Yes, it's small but very quiet.|Sí, es pequeño, pero muy tranquilo.|Sì, è piccolo, ma molto tranquillo.
P|Brauchen Sie etwas?|Do you need anything?|¿Necesita algo?|Ha bisogno di qualcosa?
U|Können Sie mir einen Hammer leihen?|Can you lend me a hammer? // Could you lend me a hammer?|¿Puede prestarme un martillo? // ¿Me puede prestar un martillo?|Può prestarmi un martello? // Mi può prestare un martello?
P|Natürlich. Kommen Sie doch morgen auf einen Kaffee!|Of course. Come over for a coffee tomorrow!|Claro. ¡Venga mañana a tomar un café!|Certo. Venga domani a prendere un caffè!
U|Sehr gern, vielen Dank!|I'd love to, thank you very much! // With pleasure, thank you very much!|¡Con mucho gusto, muchas gracias!|Molto volentieri, grazie mille!`);
  d('d-taxi', 'A2', 'Reisen', 'Im Taxi', '🚕', 'Taxifahrer', `
P|Guten Tag! Wohin möchten Sie?|Hello! Where would you like to go?|¡Buenas tardes! ¿Adónde va?|Buongiorno! Dove vuole andare?
U|Zum Flughafen, bitte. Ich habe es eilig.|To the airport, please. I'm in a hurry.|Al aeropuerto, por favor. Tengo prisa.|All'aeroporto, per favore. Ho fretta.
P|Wann geht Ihr Flug?|When is your flight?|¿A qué hora sale su vuelo?|A che ora parte il suo volo?
U|In zwei Stunden. Wie lange dauert die Fahrt?|In two hours. How long does the journey take? // In two hours. How long does it take?|En dos horas. ¿Cuánto dura el viaje? // Dentro de dos horas. ¿Cuánto dura el viaje?|Tra due ore. Quanto dura il viaggio?
P|Etwa dreißig Minuten. Es gibt viel Verkehr.|About thirty minutes. There is a lot of traffic.|Unos treinta minutos. Hay mucho tráfico.|Circa trenta minuti. C'è molto traffico.
U|Das ist in Ordnung. Was kostet es?|That's fine. How much does it cost? // That's okay. How much is it?|Está bien. ¿Cuánto cuesta?|Va bene. Quanto costa?
P|Ungefähr vierzig Euro.|About forty euros.|Unos cuarenta euros.|Circa quaranta euro.
U|Gut. Halten Sie bitte hier an.|Good. Stop here, please. // Good. Please stop here.|Bien. Pare aquí, por favor.|Bene. Si fermi qui, per favore.`);
  d('d-apotheke', 'A2', 'Alltag', 'In der Apotheke', '💊', 'Apothekerin', `
P|Guten Tag, was kann ich für Sie tun?|Hello, what can I do for you?|Buenas tardes, ¿en qué puedo ayudarle?|Buongiorno, come posso aiutarla?
U|Ich habe Husten und Halsschmerzen.|I have a cough and a sore throat.|Tengo tos y me duele la garganta. // Tengo tos y dolor de garganta.|Ho la tosse e mi fa male la gola. // Ho la tosse e mal di gola.
P|Seit wann?|Since when?|¿Desde cuándo?|Da quando?
U|Seit gestern. Ich habe kein Fieber.|Since yesterday. I don't have a fever.|Desde ayer. No tengo fiebre.|Da ieri. Non ho la febbre. // Da ieri. Non ho febbre.
P|Ich gebe Ihnen einen Saft und Tabletten.|I'll give you some syrup and tablets.|Le doy un jarabe y unas pastillas.|Le do uno sciroppo e delle pastiglie.
U|Wie oft muss ich sie nehmen?|How often do I have to take them?|¿Cada cuánto tengo que tomarlas? // ¿Cuántas veces al día tengo que tomarlas?|Quante volte al giorno devo prenderle? // Ogni quanto devo prenderle?
P|Das steht auf der Packung. Gute Besserung!|It says so on the package. Get well soon!|Está escrito en la caja. ¡Que se mejore!|È scritto sulla scatola. Buona guarigione!
U|Vielen Dank, auf Wiedersehen.|Thank you very much, goodbye.|Muchas gracias, adiós.|Grazie mille, arrivederci.`);
  d('d-telefon', 'B1', 'Alltag', 'Einen Termin am Telefon machen', '📞', 'Praxis', `
P|Zahnarztpraxis Rossi, guten Tag.|Rossi dental practice, good morning.|Clínica dental Rossi, buenos días.|Studio dentistico Rossi, buongiorno.
U|Guten Tag, ich möchte einen Termin vereinbaren.|Good morning, I would like to make an appointment. // Hello, I'd like to make an appointment.|Buenos días, quiero pedir una cita. // Buenos días, me gustaría pedir una cita.|Buongiorno, vorrei prendere un appuntamento.
P|Ist es dringend?|Is it urgent?|¿Es urgente?|È urgente?
U|Ja, ich habe seit zwei Tagen Zahnschmerzen.|Yes, I've had toothache for two days. // Yes, I have had a toothache for two days.|Sí, me duele una muela desde hace dos días. // Sí, me duele un diente desde hace dos días.|Sì, ho mal di denti da due giorni. // Sì, mi fa male un dente da due giorni.
P|Können Sie morgen um neun Uhr kommen?|Can you come tomorrow at nine o'clock?|¿Puede venir mañana a las nueve?|Può venire domani alle nove?
U|Morgens muss ich arbeiten. Geht es auch später?|I have to work in the morning. Is later possible? // In the morning I have to work. Could it be later?|Por la mañana tengo que trabajar. ¿Puede ser más tarde?|La mattina devo lavorare. È possibile più tardi? // Di mattina devo lavorare. È possibile più tardi?
P|Um vier Uhr ist noch etwas frei.|There is a free slot at four o'clock.|A las cuatro hay un hueco.|Alle quattro c'è ancora un posto libero.
U|Das passt gut. Vielen Dank und bis morgen.|That's perfect. Thank you very much and see you tomorrow. // That works well. Thank you and see you tomorrow.|Me va bien. Muchas gracias y hasta mañana.|Va benissimo. Grazie mille e a domani. // Va bene. Grazie mille e a domani.`);
  d('d-friseur', 'B1', 'Alltag', 'Beim Friseur', '💇', 'Friseur', `
P|Hallo! Wie hätten Sie es gern?|Hello! How would you like it?|¡Hola! ¿Cómo lo quiere?|Buongiorno! Come li vuole?
U|Nur die Spitzen, bitte. Nicht zu kurz.|Just a trim, please. Not too short.|Solo las puntas, por favor. No demasiado corto.|Solo le punte, per favore. Non troppo corti.
P|Und an den Seiten?|And at the sides?|¿Y a los lados?|E ai lati?
U|An den Seiten können Sie mehr abschneiden.|You can cut more at the sides. // You can take more off at the sides.|A los lados puede cortar más.|Ai lati può tagliare di più.
P|Gern. Wohnen Sie hier in der Nähe?|Sure. Do you live near here?|Claro. ¿Vive cerca de aquí?|Certo. Abita qui vicino?
U|Ja, ich bin letzten Monat umgezogen.|Yes, I moved last month.|Sí, me mudé el mes pasado.|Sì, mi sono trasferito il mese scorso. // Sì, mi sono trasferita il mese scorso. // Sì, ho traslocato il mese scorso.
P|So, fertig. Gefällt es Ihnen?|There, all done. Do you like it?|Ya está. ¿Le gusta?|Ecco fatto. Le piace?
U|Ja, es ist genau richtig. Danke!|Yes, it's just right. Thank you! // Yes, it's perfect. Thank you!|Sí, está perfecto. ¡Gracias! // Sí, es justo lo que quería. ¡Gracias!|Sì, è perfetto. Grazie! // Sì, va benissimo. Grazie!`);
  d('d-handwerker', 'B1', 'Alltag', 'Die Heizung ist kaputt', '🔧', 'Vermieter', `
P|Hallo, was gibt es?|Hello, what's the matter?|Hola, ¿qué pasa?|Pronto, che cosa succede?
U|Die Heizung funktioniert seit gestern nicht mehr.|The heating hasn't worked since yesterday. // The heating has not been working since yesterday.|La calefacción no funciona desde ayer.|Il riscaldamento non funziona da ieri.
P|Haben Sie schon den Schalter geprüft?|Have you checked the switch yet?|¿Ya ha comprobado el interruptor?|Ha già controllato l'interruttore?
U|Ja, aber es passiert nichts. Die Wohnung ist sehr kalt.|Yes, but nothing happens. The flat is very cold. // Yes, but nothing happens. The apartment is very cold.|Sí, pero no pasa nada. El piso está muy frío. // Sí, pero no pasa nada. La casa está muy fría.|Sì, ma non succede niente. L'appartamento è molto freddo. // Sì, ma non succede niente. La casa è molto fredda.
P|Ich schicke heute noch jemanden.|I'll send someone today.|Hoy mismo mando a alguien.|Mando qualcuno oggi stesso.
U|Um wie viel Uhr kommt er ungefähr?|Around what time is he coming? // About what time will he come?|¿A qué hora viene más o menos?|A che ora viene, più o meno? // Verso che ora viene?
P|Zwischen drei und fünf. Sind Sie zu Hause?|Between three and five. Will you be at home?|Entre las tres y las cinco. ¿Está en casa?|Tra le tre e le cinque. È in casa?
U|Ja, ich warte auf ihn. Danke für Ihre Hilfe.|Yes, I'll wait for him. Thank you for your help.|Sí, lo espero. Gracias por su ayuda.|Sì, lo aspetto. Grazie per il suo aiuto.`);
  d('d-sorry', 'B1', 'Alltag', 'Sich entschuldigen', '🤝', 'Marta', `
P|Ich habe eine Stunde auf dich gewartet!|I waited for you for an hour!|¡Te he esperado una hora!|Ti ho aspettato per un'ora!
U|Es tut mir leid, ich habe den Bus verpasst.|I'm sorry, I missed the bus.|Lo siento, he perdido el autobús. // Lo siento, perdí el autobús.|Mi dispiace, ho perso l'autobus.
P|Warum hast du nicht angerufen?|Why didn't you call?|¿Por qué no has llamado?|Perché non hai chiamato?
U|Mein Handy war leer. Ich hätte früher losgehen sollen.|My phone was dead. I should have left earlier. // My phone battery was dead. I should have left earlier.|Mi móvil no tenía batería. Debería haber salido antes.|Il mio cellulare era scarico. Sarei dovuto partire prima. // Il mio cellulare era scarico. Sarei dovuta partire prima. // Il mio cellulare era scarico. Avrei dovuto partire prima.
P|Ich war wirklich sauer.|I was really angry.|Estaba muy enfadada.|Ero davvero arrabbiata.
U|Das verstehe ich. Darf ich dich zum Essen einladen?|I understand. Can I take you out for dinner? // I understand that. May I invite you to dinner?|Lo entiendo. ¿Puedo invitarte a comer? // Lo entiendo. ¿Te puedo invitar a comer?|Lo capisco. Posso invitarti a cena? // Lo capisco. Ti posso invitare a cena?
P|Na gut. Aber nächstes Mal bist du pünktlich!|All right. But next time you'll be on time!|Está bien. ¡Pero la próxima vez sé puntual!|Va bene. Ma la prossima volta sii puntuale!
U|Versprochen! Das passiert nicht wieder.|I promise! It won't happen again.|¡Te lo prometo! No volverá a pasar. // ¡Prometido! No volverá a pasar.|Te lo prometto! Non succederà più. // Promesso! Non succederà più.`);
  d('d-arbeit', 'B1', 'Alltag', 'Mittagspause mit Kollegen', '🥪', 'Kollege', `
P|Kommst du mit in die Pause?|Are you coming on a break with us?|¿Vienes con nosotros al descanso?|Vieni in pausa con noi?
U|Ja, ich mache das nur schnell fertig.|Yes, I'll just finish this quickly.|Sí, termino esto rápido. // Sí, solo termino esto.|Sì, finisco solo questo. // Sì, finisco questo velocemente.
P|Was isst du heute?|What are you having today?|¿Qué comes hoy?|Che cosa mangi oggi?
U|Ich habe Nudeln von gestern mitgebracht.|I brought some pasta from yesterday. // I've brought pasta from yesterday.|He traído pasta de ayer.|Ho portato la pasta di ieri.
P|Wie war dein Wochenende?|How was your weekend?|¿Qué tal el fin de semana?|Com'è andato il fine settimana?
U|Sehr ruhig. Ich habe ausgeschlafen und meine Eltern besucht.|Very quiet. I slept in and visited my parents.|Muy tranquilo. Dormí mucho y visité a mis padres. // Muy tranquilo. He dormido mucho y he visitado a mis padres.|Molto tranquillo. Ho dormito molto e ho visitato i miei genitori. // Molto tranquillo. Ho dormito tanto e sono andato dai miei genitori. // Molto tranquillo. Ho dormito tanto e sono andata dai miei genitori.
P|Das klingt gut. Ich musste leider arbeiten.|That sounds good. Unfortunately I had to work.|Suena bien. Por desgracia, yo tuve que trabajar.|Che bello. Purtroppo io ho dovuto lavorare.
U|Du Armer! Dann hast du bald frei, oder?|Poor you! You'll have some time off soon, won't you? // Poor you! You have some time off soon, right?|¡Pobre! Entonces pronto tienes vacaciones, ¿no? // ¡Pobre! Entonces pronto tienes días libres, ¿no?|Poverino! Allora presto sei in vacanza, no? // Poverino! Allora presto hai qualche giorno libero, no?`);
  d('d-wohnung', 'B2', 'Alltag', 'Wohnung besichtigen', '🔑', 'Maklerin', `
P|Das ist das Wohnzimmer. Es ist sehr hell.|This is the living room. It's very bright.|Este es el salón. Es muy luminoso.|Questo è il soggiorno. È molto luminoso.
U|Schön. Wie hoch ist die Miete mit Nebenkosten?|Nice. How much is the rent including bills? // Nice. How much is the rent with bills included?|Qué bonito. ¿Cuánto es el alquiler con los gastos? // Bonito. ¿Cuánto es el alquiler con gastos incluidos?|Bello. Quant'è l'affitto con le spese? // Bello. Quanto costa l'affitto con le spese?
P|Achthundert Euro im Monat.|Eight hundred euros a month.|Ochocientos euros al mes.|Ottocento euro al mese.
U|Ist die Straße nachts laut?|Is the street noisy at night?|¿La calle es ruidosa por la noche? // ¿Es ruidosa la calle por la noche?|La strada è rumorosa di notte? // Di notte la strada è rumorosa?
P|Nein, hier wohnen vor allem Familien.|No, it's mainly families who live here.|No, aquí viven sobre todo familias.|No, qui abitano soprattutto famiglie.
U|Wann könnte ich einziehen, wenn ich mich entscheide?|When could I move in if I decide to take it? // When could I move in if I took it?|¿Cuándo podría mudarme si me decido?|Quando potrei trasferirmi se mi decido? // Quando potrei entrare se mi decido?
P|Ab dem ersten Mai. Es gibt noch andere Interessenten.|From the first of May. There are other people interested.|A partir del uno de mayo. Hay más interesados.|Dal primo maggio. Ci sono altri interessati.
U|Ich denke darüber nach und melde mich morgen.|I'll think about it and get back to you tomorrow.|Lo pienso y le llamo mañana. // Me lo pienso y le digo algo mañana.|Ci penso e la chiamo domani. // Ci penso e le faccio sapere domani.`);
  d('d-party', 'B2', 'Alltag', 'Smalltalk auf der Party', '🎉', 'Tom', `
P|Hallo, ich glaube, wir kennen uns noch nicht.|Hi, I don't think we've met.|Hola, creo que no nos conocemos.|Ciao, credo che non ci conosciamo.
U|Stimmt. Ich bin ein Freund von Ana. Und du?|That's right. I'm a friend of Ana's. And you? // True. I'm a friend of Ana. And you?|Es verdad. Soy un amigo de Ana. ¿Y tú? // Es verdad. Soy una amiga de Ana. ¿Y tú?|È vero. Sono un amico di Ana. E tu? // È vero. Sono un'amica di Ana. E tu?
P|Ich arbeite mit ihr zusammen. Was machst du beruflich?|I work with her. What do you do for a living?|Trabajo con ella. ¿A qué te dedicas?|Lavoro con lei. Di che cosa ti occupi?
U|Ich arbeite in der Technik. Es wird nie langweilig.|I work in engineering. It never gets boring. // I work in technology. It never gets boring.|Trabajo en el sector técnico. Nunca es aburrido. // Trabajo en el sector técnico. Nunca me aburro.|Lavoro nel settore tecnico. Non ci si annoia mai. // Lavoro nel settore tecnico. Non mi annoio mai.
P|Klingt spannend! Warst du schon einmal in Spanien?|Sounds exciting! Have you ever been to Spain?|¡Suena interesante! ¿Has estado alguna vez en España?|Sembra interessante! Sei mai stato in Spagna?
U|Ja, letztes Jahr. Am liebsten würde ich dort wohnen.|Yes, last year. I would love to live there.|Sí, el año pasado. Me encantaría vivir allí.|Sì, l'anno scorso. Mi piacerebbe tanto vivere lì. // Sì, l'anno scorso. Mi piacerebbe molto vivere lì.
P|Das kann ich verstehen. Möchtest du noch etwas trinken?|I can understand that. Would you like another drink?|Lo entiendo. ¿Quieres beber algo más?|Ti capisco. Vuoi ancora qualcosa da bere?
U|Gern, ich komme mit. Es war schön, dich kennenzulernen.|Sure, I'll come with you. It was nice meeting you. // Sure, I'll come with you. It was nice to meet you.|Claro, voy contigo. Ha sido un placer conocerte.|Volentieri, vengo con te. È stato un piacere conoscerti.`);
})(typeof window !== 'undefined' ? window : globalThis);
