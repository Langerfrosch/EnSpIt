/* Gespräche. Zeile mit P = Gesprächspartner, U = du. Aufbau: P|Deutsch|Englisch|Spanisch
   Bei U sind mehrere Formulierungen mit " // " möglich. */
(function (root) {
  const D = root.DIALOGE = [];
  const d = (id, level, group, title, icon, who, text) => D.push({
    id, level, group, title, icon, who,
    lines: text.trim().split('\n').map(l => { const [r, de, en, es] = l.split('|'); return { r, de, en: en.split(' // '), es: es.split(' // ') }; })
  });

  d('d-cafe', 'A1', 'Alltag', 'Im Café', '☕', 'Kellnerin', `
P|Guten Morgen! Was möchten Sie?|Good morning! What would you like?|¡Buenos días! ¿Qué desea?
U|Einen Kaffee mit Milch, bitte.|A coffee with milk, please. // I would like a coffee with milk, please.|Un café con leche, por favor. // Quiero un café con leche, por favor.
P|Möchten Sie etwas essen?|Would you like something to eat?|¿Quiere algo de comer?
U|Nein, danke.|No, thank you. // No, thanks.|No, gracias.
P|Sehr gut. Hier ist Ihr Kaffee.|Very good. Here is your coffee.|Muy bien. Aquí tiene su café.
U|Danke. Die Rechnung, bitte.|Thank you. The bill, please. // Thanks. The check, please.|Gracias. La cuenta, por favor.
P|Das macht zwei Euro.|That is two euros.|Son dos euros.
U|Hier bitte. Auf Wiedersehen!|Here you are. Goodbye!|Aquí tiene. ¡Adiós!`);
  d('d-kennen', 'A1', 'Alltag', 'Sich kennenlernen', '👋', 'Lucía', `
P|Hallo! Ich bin Lucía. Wie heißt du?|Hi! I'm Lucía. What's your name?|¡Hola! Soy Lucía. ¿Cómo te llamas?
U|Ich heiße Alex. Freut mich.|My name is Alex. Nice to meet you. // I'm Alex. Nice to meet you.|Me llamo Alex. Mucho gusto. // Soy Alex. Encantado.
P|Freut mich auch! Woher kommst du?|Nice to meet you too! Where are you from?|¡Igualmente! ¿De dónde eres?
U|Ich komme aus Deutschland. Und du?|I'm from Germany. And you? // I come from Germany. And you?|Soy de Alemania. ¿Y tú?
P|Aus Valencia. Sprichst du viele Sprachen?|From Valencia. Do you speak many languages?|De Valencia. ¿Hablas muchos idiomas?
U|Ich spreche Deutsch und lerne gerade eine neue Sprache.|I speak German and I'm learning a new language.|Hablo alemán y estoy aprendiendo un idioma nuevo.
P|Du sprichst sehr gut! Wir sehen uns morgen.|You speak very well! See you tomorrow.|¡Hablas muy bien! Nos vemos mañana.
U|Danke! Bis morgen.|Thank you! See you tomorrow. // Thanks! See you tomorrow.|¡Gracias! Hasta mañana.`);
  d('d-weg', 'A2', 'Reisen', 'Nach dem Weg fragen', '🗺️', 'Passant', `
P|Guten Tag, kann ich Ihnen helfen?|Hello, can I help you?|Buenas tardes, ¿puedo ayudarle?
U|Ja, bitte. Wo ist der Bahnhof?|Yes, please. Where is the train station? // Yes, please. Where is the station?|Sí, por favor. ¿Dónde está la estación?
P|Gehen Sie geradeaus und dann links.|Go straight ahead and then left.|Siga todo recto y luego a la izquierda.
U|Ist es weit?|Is it far?|¿Está lejos?
P|Nein, nur zehn Minuten zu Fuß.|No, only ten minutes on foot.|No, solo diez minutos a pie.
U|Können Sie bitte langsamer sprechen?|Can you speak more slowly, please? // Could you speak more slowly, please?|¿Puede hablar más despacio, por favor?
P|Natürlich! Geradeaus, dann links. Zehn Minuten.|Of course! Straight ahead, then left. Ten minutes.|¡Claro! Todo recto, luego a la izquierda. Diez minutos.
U|Vielen Dank für Ihre Hilfe.|Thank you very much for your help.|Muchas gracias por su ayuda.`);
  d('d-hotel', 'A2', 'Reisen', 'Im Hotel einchecken', '🛎️', 'Rezeption', `
P|Willkommen! Haben Sie eine Reservierung?|Welcome! Do you have a reservation?|¡Bienvenido! ¿Tiene una reserva?
U|Ja, ich habe ein Zimmer für zwei Nächte gebucht.|Yes, I have booked a room for two nights. // Yes, I booked a room for two nights.|Sí, he reservado una habitación para dos noches.
P|Perfekt. Ihren Reisepass, bitte.|Perfect. Your passport, please.|Perfecto. Su pasaporte, por favor.
U|Hier ist er. Um wie viel Uhr gibt es Frühstück?|Here it is. What time is breakfast?|Aquí está. ¿A qué hora es el desayuno?
P|Von sieben bis zehn.|From seven to ten.|De siete a diez.
U|Gibt es WLAN im Zimmer?|Is there wifi in the room?|¿Hay wifi en la habitación?
P|Ja, das Passwort steht auf der Karte.|Yes, the password is on the card.|Sí, la contraseña está en la tarjeta.
U|Perfekt, vielen Dank.|Perfect, thank you very much.|Perfecto, muchas gracias.`);
  d('d-arzt', 'B1', 'Alltag', 'Beim Arzt', '🩺', 'Ärztin', `
P|Guten Tag. Was fehlt Ihnen?|Good afternoon. What seems to be the problem?|Buenas tardes. ¿Qué le pasa?
U|Mir tut seit drei Tagen der Kopf weh.|My head has been hurting for three days. // I have had a headache for three days.|Me duele la cabeza desde hace tres días.
P|Haben Sie auch Fieber?|Do you also have a fever?|¿Tiene fiebre también?
U|Ja, gestern hatte ich Fieber.|Yes, yesterday I had a fever. // Yes, I had a fever yesterday.|Sí, ayer tuve fiebre. // Sí, ayer tenía fiebre.
P|Nehmen Sie schon Medikamente?|Are you already taking any medication?|¿Ya toma algún medicamento?
U|Nein, noch nicht. Muss ich zu Hause bleiben?|No, not yet. Do I have to stay at home?|No, todavía no. ¿Tengo que quedarme en casa?
P|Ja, Sie sollten sich ein paar Tage ausruhen.|Yes, you should rest for a few days.|Sí, debería descansar unos días.
U|In Ordnung. Vielen Dank, Frau Doktor.|All right. Thank you very much, doctor.|De acuerdo. Muchas gracias, doctora.`);
  d('d-flirt1', 'A2', 'Flirten', 'In der Bar ansprechen', '🍸', 'Sofía', `
P|Hallo, ist hier noch frei?|Hi, is this seat free?|Hola, ¿está libre este sitio?
U|Ja, natürlich. Setz dich!|Yes, of course. Sit down! // Yes, of course. Have a seat!|Sí, claro. ¡Siéntate!
P|Danke. Bist du oft hier?|Thanks. Do you come here often?|Gracias. ¿Vienes mucho por aquí?
U|Manchmal. Du hast ein schönes Lächeln.|Sometimes. You have a beautiful smile.|A veces. Tienes una sonrisa preciosa. // A veces. Tienes una sonrisa muy bonita.
P|Oh, danke! Du bist sehr charmant.|Oh, thank you! You're very charming.|¡Ay, gracias! Eres muy encantador.
U|Darf ich dich auf etwas zu trinken einladen?|Can I buy you a drink? // May I invite you for a drink?|¿Puedo invitarte a tomar algo? // ¿Te puedo invitar a algo?
P|Gern! Ein Glas Wein.|I'd love that! A glass of wine.|¡Con mucho gusto! Una copa de vino.
U|Erzähl mir mehr von dir.|Tell me more about you. // Tell me more about yourself.|Cuéntame más de ti. // Cuéntame más sobre ti.`);
  d('d-flirt2', 'B1', 'Flirten', 'Ein Date ausmachen', '🌹', 'Marcos', `
P|Es war schön, mit dir zu reden.|It was nice talking to you.|Me ha gustado mucho hablar contigo.
U|Mir auch. Würdest du gern einmal mit mir ausgehen?|Me too. Would you like to go out with me sometime?|A mí también. ¿Te gustaría salir conmigo algún día?
P|Sehr gern! Wann hast du Zeit?|I'd love to! When are you free?|¡Me encantaría! ¿Cuándo tienes tiempo?
U|Hast du am Samstagabend Zeit?|Are you free on Saturday evening? // Do you have time on Saturday evening?|¿Estás libre el sábado por la noche? // ¿Tienes tiempo el sábado por la noche?
P|Ja, perfekt. Was machen wir?|Yes, perfect. What shall we do?|Sí, perfecto. ¿Qué hacemos?
U|Wir könnten zusammen essen gehen.|We could go out for dinner together. // We could have dinner together.|Podríamos cenar juntos. // Podríamos ir a cenar juntos.
P|Gute Idee! Ich gebe dir meine Nummer.|Good idea! I'll give you my number.|¡Buena idea! Te doy mi número.
U|Super, ich schreibe dir morgen. Ich freue mich!|Great, I'll text you tomorrow. I'm looking forward to it! // Great, I'll write to you tomorrow. I'm looking forward to it!|Genial, te escribo mañana. ¡Tengo muchas ganas!`);
  d('d-flirt3', 'B1', 'Flirten', 'Freundlich ablehnen', '🙅', 'Unbekannter', `
P|Hallo, darf ich dich auf einen Drink einladen?|Hi, can I buy you a drink?|Hola, ¿te puedo invitar a una copa?
U|Das ist nett, aber nein, danke.|That's nice, but no, thank you. // That's kind of you, but no, thanks.|Es muy amable, pero no, gracias. // Qué amable, pero no, gracias.
P|Schade. Vielleicht deine Nummer?|What a pity. Maybe your number?|Qué pena. ¿Quizás tu número?
U|Es tut mir leid, ich habe einen Partner.|I'm sorry, I have a partner. // Sorry, I'm in a relationship.|Lo siento, tengo pareja.
P|Verstehe. Dann einen schönen Abend!|I understand. Have a nice evening then!|Entiendo. ¡Que pases una buena noche!
U|Danke für dein Verständnis. Dir auch!|Thanks for understanding. You too!|Gracias por entenderlo. ¡Igualmente!`);
  d('d-standup', 'B1', 'Software', 'Daily Stand-up', '🧑‍💻', 'Teamleiter', `
P|Guten Morgen! Woran hast du gestern gearbeitet?|Good morning! What did you work on yesterday?|¡Buenos días! ¿En qué trabajaste ayer?
U|Gestern habe ich einen Fehler in der Datenbank behoben.|Yesterday I fixed a bug in the database. // Yesterday I fixed an error in the database.|Ayer solucioné un error en la base de datos. // Ayer corregí un error en la base de datos.
P|Super. Und was machst du heute?|Great. And what are you doing today?|Genial. ¿Y qué haces hoy?
U|Heute schreibe ich Tests für die neue Funktion.|Today I'm writing tests for the new function. // Today I will write tests for the new feature.|Hoy escribo pruebas para la nueva función. // Hoy voy a escribir pruebas para la nueva función.
P|Gibt es etwas, das dich blockiert?|Is anything blocking you?|¿Hay algo que te bloquee?
U|Ja, ich brauche Zugriff auf den Server.|Yes, I need access to the server.|Sí, necesito acceso al servidor.
P|Ich kümmere mich darum.|I'll take care of it.|Yo me encargo.
U|Danke. Danach kannst du meinen Code überprüfen.|Thanks. After that you can review my code. // Thank you. Then you can review my code.|Gracias. Después puedes revisar mi código.`);
  d('d-incident', 'B2', 'Software', 'Die Pipeline ist kaputt', '🚨', 'Kollegin', `
P|Die Pipeline ist seit heute Morgen rot. Weißt du, warum?|The pipeline has been red since this morning. Do you know why?|El pipeline está en rojo desde esta mañana. ¿Sabes por qué?
U|Ja, ein Test schlägt seit dem letzten Commit fehl.|Yes, a test has been failing since the last commit.|Sí, una prueba falla desde el último commit.
P|Können wir trotzdem bereitstellen?|Can we deploy anyway?|¿Podemos desplegar de todos modos?
U|Nein, das wäre zu riskant.|No, that would be too risky.|No, sería demasiado arriesgado.
P|Was schlägst du vor?|What do you suggest?|¿Qué propones?
U|Ich schlage vor, die Änderung rückgängig zu machen.|I suggest reverting the change. // I suggest undoing the change.|Propongo revertir el cambio. // Propongo deshacer el cambio.
P|Einverstanden. Wie lange dauert das?|Agreed. How long will that take?|De acuerdo. ¿Cuánto tardará?
U|Höchstens zehn Minuten. Ich sage dir Bescheid.|Ten minutes at most. I'll let you know.|Diez minutos como máximo. Te aviso.`);
  d('d-bau', 'B2', 'Rohrleitungsbau', 'Auf der Baustelle', '🦺', 'Bauleiter', `
P|Wie läuft es mit dem dritten Abschnitt?|How is the third section going?|¿Cómo va el tercer tramo?
U|Der Graben ist fertig und die Rohre sind ausgerichtet.|The trench is finished and the pipes are aligned. // The trench is ready and the pipes are aligned.|La zanja está terminada y los tubos están alineados. // La zanja está lista y los tubos están alineados.
P|Wann können wir mit dem Schweißen anfangen?|When can we start welding?|¿Cuándo podemos empezar a soldar?
U|Morgen früh, wenn es nicht regnet.|Tomorrow morning, if it doesn't rain.|Mañana por la mañana, si no llueve.
P|Und die Druckprüfung?|And the pressure test?|¿Y la prueba de presión?
U|Wir müssen zuerst die Schweißnähte prüfen.|First we have to check the welds. // We have to check the welds first.|Primero tenemos que revisar las soldaduras.
P|Richtig. Sicherheit geht vor.|Right. Safety comes first.|Correcto. La seguridad es lo primero.
U|Ich schicke Ihnen heute Abend den Bericht.|I will send you the report this evening. // I'll send you the report tonight.|Le envío el informe esta noche. // Le enviaré el informe esta noche.`);
  d('d-sps', 'B1', 'Elektrotechnik', 'Inbetriebnahme der SPS', '🤖', 'Techniker', `
P|Die Anlage startet nicht. Was sagt die SPS?|The system won't start. What does the PLC say?|La instalación no arranca. ¿Qué dice el PLC?
U|Ein Eingang hat kein Signal.|One input has no signal. // An input has no signal.|Una entrada no tiene señal.
P|Hast du den Sensor geprüft?|Have you checked the sensor?|¿Has revisado el sensor?
U|Ja, aber eine Klemme war locker.|Yes, but a terminal was loose. // Yes, but one terminal was loose.|Sí, pero un borne estaba flojo.
P|Und das Netzwerk? Der DP/DP-Koppler zeigt einen Fehler.|And the network? The DP/DP coupler shows an error.|¿Y la red? El acoplador DP/DP muestra un error.
U|Ich prüfe zuerst den Stecker und den Abschlusswiderstand.|I will check the connector and the terminating resistor first. // First I'll check the connector and the terminating resistor.|Primero reviso el conector y la resistencia de terminación.
P|Gut. Schalte vorher den Hauptschalter aus.|Good. Turn off the main switch first.|Bien. Antes apaga el interruptor principal.
U|Natürlich, Sicherheit geht vor.|Of course, safety comes first.|Claro, la seguridad es lo primero.`);
  d('d-angebot', 'B2', 'Beruf', 'Ein Angebot besprechen', '🧾', 'Kundin', `
P|Danke für das Angebot. Der Preis ist leider zu hoch.|Thank you for the quote. Unfortunately, the price is too high.|Gracias por el presupuesto. Por desgracia, el precio es demasiado alto.
U|Wir können Ihnen einen Rabatt von fünf Prozent geben.|We can give you a discount of five percent. // We can give you a five percent discount.|Podemos hacerle un descuento del cinco por ciento.
P|Das klingt gut. Wie lang ist die Lieferzeit?|That sounds good. How long is the delivery time?|Suena bien. ¿Cuál es el plazo de entrega?
U|Die Lieferzeit beträgt sechs Wochen.|The delivery time is six weeks.|El plazo de entrega es de seis semanas.
P|Und wie sind die Zahlungsbedingungen?|And what are the payment terms?|¿Y cuáles son las condiciones de pago?
U|Wir verlangen eine Anzahlung von dreißig Prozent.|We require a down payment of thirty percent. // We require a thirty percent down payment.|Pedimos un anticipo del treinta por ciento.
P|Einverstanden. Und die Gewährleistung?|Agreed. And the warranty?|De acuerdo. ¿Y la garantía?
U|Die Gewährleistung beträgt zwei Jahre. Ich schicke Ihnen morgen den Vertrag.|The warranty is two years. I will send you the contract tomorrow.|La garantía es de dos años. Mañana le envío el contrato.`);
  d('d-job', 'C1', 'Beruf', 'Vorstellungsgespräch', '💼', 'Personalchef', `
P|Erzählen Sie mir etwas über sich.|Tell me a little about yourself.|Hábleme un poco de usted.
U|Ich habe fünf Jahre Erfahrung als Entwickler.|I have five years of experience as a developer.|Tengo cinco años de experiencia como desarrollador.
P|Warum möchten Sie bei uns arbeiten?|Why would you like to work for us?|¿Por qué le gustaría trabajar con nosotros?
U|Weil ich mehr Verantwortung übernehmen möchte.|Because I would like to take on more responsibility. // Because I want to take on more responsibility.|Porque me gustaría asumir más responsabilidad. // Porque quiero asumir más responsabilidad.
P|Was ist Ihre größte Schwäche?|What is your greatest weakness?|¿Cuál es su mayor debilidad?
U|Früher fiel es mir schwer, Aufgaben zu delegieren.|I used to find it hard to delegate tasks. // I used to find it difficult to delegate tasks.|Antes me costaba delegar tareas.
P|Haben Sie noch Fragen?|Do you have any questions?|¿Tiene alguna pregunta?
U|Ja, wie sieht ein typischer Arbeitstag aus?|Yes, what does a typical working day look like? // Yes, what does a typical day look like?|Sí, ¿cómo es un día de trabajo típico? // Sí, ¿cómo es un día típico?`);
  d('d-vertrag', 'C1', 'Beruf', 'Vertrag verhandeln', '🖋️', 'Einkäuferin', `
P|Die Haftungsklausel können wir so nicht akzeptieren.|We cannot accept the liability clause as it stands.|No podemos aceptar la cláusula de responsabilidad tal como está.
U|Welche Änderung schlagen Sie vor?|What change do you suggest? // What change would you suggest?|¿Qué cambio propone? // ¿Qué cambio sugiere?
P|Wir bestehen auf einer unbegrenzten Haftung.|We insist on unlimited liability.|Insistimos en una responsabilidad ilimitada.
U|Das ist für uns leider nicht tragbar.|Unfortunately, that is not acceptable for us. // Unfortunately, that is unacceptable to us.|Por desgracia, eso no es aceptable para nosotros.
P|Dann stecken wir in einer Sackgasse.|Then we have reached a deadlock.|Entonces estamos en un punto muerto.
U|Wir könnten uns auf eine Obergrenze einigen.|We could agree on an upper limit. // We could agree on a cap.|Podríamos acordar un límite máximo. // Podríamos ponernos de acuerdo en un límite.
P|Daran ließe sich arbeiten. Woran denken Sie?|That might work. What do you have in mind?|Eso podría funcionar. ¿En qué está pensando?
U|An den doppelten Auftragswert, vorausgesetzt, die Laufzeit beträgt zwei Jahre.|Twice the contract value, provided the term is two years. // Double the contract value, provided that the term is two years.|En el doble del valor del pedido, siempre que la duración sea de dos años.`);
  d('d-krise', 'C2', 'Beruf', 'Schlechte Nachrichten überbringen', '🌩️', 'Vorstand', `
P|Man munkelt, das Projekt sei gescheitert. Stimmt das?|Rumour has it that the project has failed. Is that true?|Se rumorea que el proyecto ha fracasado. ¿Es cierto?
U|Gescheitert wäre übertrieben, aber wir liegen weit zurück.|Failed would be an exaggeration, but we are far behind. // To say it has failed would be an exaggeration, but we are far behind.|Decir que ha fracasado sería exagerado, pero vamos muy retrasados.
P|Warum erfahre ich das erst jetzt?|Why am I only finding this out now?|¿Por qué me entero ahora?
U|Ich hätte Sie früher informieren müssen. Das war mein Fehler.|I should have informed you earlier. That was my mistake. // I should have told you sooner. That was my mistake.|Debería haberle informado antes. Fue culpa mía. // Debería haberle informado antes. Fue un error mío.
P|Und wie wollen Sie das wieder aufholen?|And how do you intend to catch up?|¿Y cómo piensa recuperar el tiempo?
U|Wäre der Lieferant zuverlässiger gewesen, hätten wir kein Problem. Deshalb wechseln wir ihn.|Had the supplier been more reliable, we would not have a problem. That is why we are replacing them. // If the supplier had been more reliable, we would not have a problem. That is why we are replacing it.|De haber sido más fiable el proveedor, no tendríamos ningún problema. Por eso lo cambiamos. // Si el proveedor hubiera sido más fiable, no tendríamos ningún problema. Por eso lo cambiamos.
P|Hut ab vor Ihrer Offenheit. Sie haben drei Wochen.|Hats off to your honesty. You have three weeks.|Chapó por su franqueza. Tiene tres semanas.
U|Das versteht sich von selbst. Ich halte Sie auf dem Laufenden.|That goes without saying. I will keep you posted. // That goes without saying. I will keep you informed.|Eso se da por hecho. Le mantendré al tanto. // Ni que decir tiene. Le mantendré informado.`);
  d('d-flirt4', 'C1', 'Flirten', 'Charmant und schlagfertig', '🥂', 'Elena', `
P|Du siehst aus, als hättest du dich verlaufen.|You look as if you were lost.|Tienes cara de haberte perdido.
U|Im Gegenteil, ich glaube, ich bin genau richtig.|On the contrary, I think I am in exactly the right place. // On the contrary, I think I'm exactly where I should be.|Al contrario, creo que estoy justo donde debo estar. // Al contrario, creo que estoy en el lugar perfecto.
P|Na, der Spruch war nicht schlecht. Übst du das?|Well, that line wasn't bad. Do you practise that?|Vaya, esa frase no ha estado mal. ¿La ensayas?
U|Nur vor dem Spiegel, und der hat nie gelacht.|Only in front of the mirror, and it has never laughed. // Only in front of the mirror, and it never laughed.|Solo delante del espejo, y nunca se ha reído. // Solo delante del espejo, y nunca se rio.
P|Ich habe wenigstens gelächelt.|At least I smiled.|Yo al menos he sonreído.
U|Dann hat sich der Abend schon gelohnt.|Then the evening has already been worth it.|Entonces la noche ya ha valido la pena. // Entonces ya ha merecido la pena la noche.
P|Und was machst du, wenn ich jetzt gehe?|And what will you do if I leave now?|¿Y qué harás si me voy ahora?
U|Dann würde ich es mein Leben lang bereuen, nicht nach deiner Nummer gefragt zu haben.|Then I would regret all my life not having asked for your number. // Then I would regret not asking for your number for the rest of my life.|Entonces me arrepentiría toda la vida de no haberte pedido el número.`);
  d('d-debatte', 'C1', 'Alltag', 'Diskussion: Homeoffice', '⚖️', 'Elena', `
P|Ich finde, alle sollten ins Büro zurückkehren.|I think everyone should return to the office.|Creo que todos deberían volver a la oficina.
U|Da bin ich anderer Meinung.|I don't agree with that. // I disagree.|No estoy de acuerdo. // No estoy de acuerdo con eso.
P|Warum? Im Büro arbeitet man besser zusammen.|Why? People work together better in the office.|¿Por qué? En la oficina se colabora mejor.
U|Einerseits ja, andererseits verliert man viel Zeit auf dem Weg.|On the one hand yes, on the other hand you lose a lot of time commuting.|Por un lado sí, por otro lado se pierde mucho tiempo en el camino.
P|Aber was ist mit dem Teamgeist?|But what about team spirit?|¿Pero qué pasa con el espíritu de equipo?
U|Das hängt eher von den Leuten ab als vom Ort.|That depends more on the people than on the place.|Eso depende más de las personas que del lugar.
P|Da hast du recht.|You have a point there.|En eso tienes razón.
U|Vielleicht ist ein Kompromiss die beste Lösung.|Maybe a compromise is the best solution. // Perhaps a compromise is the best solution.|Quizás un compromiso sea la mejor solución. // Tal vez un compromiso sea la mejor solución.`);
})(typeof window !== 'undefined' ? window : globalThis);
