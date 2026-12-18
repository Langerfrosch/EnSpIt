/* Kurze Geschichten mit Verständnisfragen. Zeile: Deutsch|Englisch|Spanisch. Fragen: Frage|richtig|falsch|falsch */
(function (root) {
  const S = root.STORIES = [], s = (id, level, icon, title, lines, qs) => S.push({ id, level, icon, title, lines: lines.trim().split('\n').map(l => { const [de, en, es] = l.split('|'); return { de, en, es }; }), qs: qs.trim().split('\n').map(l => l.split('|')) });
  s('g1', 'A1', '🐈', 'Die Katze und der Fisch', `
Ana hat eine kleine Katze.|Ana has a small cat.|Ana tiene una gata pequeña.
Die Katze heißt Luna.|The cat is called Luna.|La gata se llama Luna.
Heute kauft Ana Fisch auf dem Markt.|Today Ana buys fish at the market.|Hoy Ana compra pescado en el mercado.
Sie legt den Fisch auf den Tisch.|She puts the fish on the table.|Pone el pescado en la mesa.
Dann klingelt das Telefon.|Then the phone rings.|Entonces suena el teléfono.
Ana spricht fünf Minuten mit ihrer Mutter.|Ana talks to her mother for five minutes.|Ana habla cinco minutos con su madre.
Der Fisch ist nicht mehr auf dem Tisch.|The fish is no longer on the table.|El pescado ya no está en la mesa.
Luna ist sehr glücklich.|Luna is very happy.|Luna está muy contenta.`, `
Was kauft Ana?|Fisch|Brot|eine Katze
Mit wem spricht Ana?|mit ihrer Mutter|mit Luna|mit einer Freundin
Wo ist der Fisch am Ende wohl?|im Bauch der Katze|im Kühlschrank|auf dem Markt`);
  s('g2', 'A1', '☕', 'Der erste Tag', `
Pablo arbeitet heute zum ersten Mal in einem Café.|Today Pablo is working in a café for the first time.|Hoy Pablo trabaja en un café por primera vez.
Er ist ein bisschen nervös.|He is a little nervous.|Está un poco nervioso.
Eine Frau möchte einen Kaffee ohne Zucker.|A woman wants a coffee without sugar.|Una mujer quiere un café sin azúcar.
Pablo bringt einen Tee mit viel Zucker.|Pablo brings a tea with a lot of sugar.|Pablo trae un té con mucho azúcar.
Die Frau lacht und trinkt den Tee.|The woman laughs and drinks the tea.|La mujer se ríe y bebe el té.
Der Tee ist sehr gut, sagt sie.|The tea is very good, she says.|El té está muy bueno, dice ella.
Jetzt ist Pablo nicht mehr nervös.|Now Pablo is not nervous anymore.|Ahora Pablo ya no está nervioso.`, `
Was möchte die Frau?|Kaffee ohne Zucker|Tee mit Zucker|Kaffee mit Milch
Wie reagiert die Frau?|Sie lacht.|Sie ist wütend.|Sie geht weg.
Wie oft hat Pablo schon im Café gearbeitet?|noch nie|eine Woche|ein Jahr`);
  s('g3', 'A2', '🧳', 'Der falsche Koffer', `
Letzte Woche bin ich nach Sevilla geflogen.|Last week I flew to Seville.|La semana pasada volé a Sevilla.
Am Flughafen habe ich meinen blauen Koffer genommen.|At the airport I took my blue suitcase.|En el aeropuerto cogí mi maleta azul.
Im Hotel habe ich den Koffer geöffnet.|At the hotel I opened the suitcase.|En el hotel abrí la maleta.
Darin waren nur Bücher und ein roter Hut.|There were only books and a red hat inside.|Dentro solo había libros y un sombrero rojo.
Das war nicht mein Koffer!|That was not my suitcase!|¡No era mi maleta!
Ich habe die Telefonnummer auf dem Koffer angerufen.|I called the phone number on the suitcase.|Llamé al número de teléfono de la maleta.
Eine Frau namens Carmen hat geantwortet.|A woman named Carmen answered.|Contestó una mujer llamada Carmen.
Sie hatte meinen Koffer.|She had my suitcase.|Ella tenía mi maleta.
Wir haben uns in einem Café getroffen und zwei Stunden geredet.|We met in a café and talked for two hours.|Nos encontramos en un café y hablamos dos horas.
Morgen gehen wir zusammen essen.|Tomorrow we are going out for dinner together.|Mañana vamos a cenar juntos.`, `
Was war im falschen Koffer?|Bücher und ein Hut|Kleidung und Schuhe|nichts
Wie hat der Erzähler Carmen gefunden?|über die Telefonnummer am Koffer|am Flughafen|im Hotel
Was passiert morgen?|Sie gehen zusammen essen.|Er fliegt nach Hause.|Carmen kauft einen Koffer.`);
  s('g4', 'A2', '⚡', 'Kein Strom', `
Am Montag um acht Uhr war die Fabrik dunkel.|On Monday at eight o'clock the factory was dark.|El lunes a las ocho la fábrica estaba a oscuras.
Der Chef hat die Elektrikerin Laura angerufen.|The boss called Laura, the electrician.|El jefe llamó a Laura, la electricista.
Laura hat zuerst den Hauptschalter geprüft.|Laura checked the main switch first.|Laura revisó primero el interruptor principal.
Der Schalter war in Ordnung.|The switch was fine.|El interruptor estaba bien.
Dann hat sie den Schaltschrank geöffnet.|Then she opened the control cabinet.|Después abrió el armario eléctrico.
Eine Klemme war locker.|A terminal was loose.|Un borne estaba flojo.
Sie hat die Anlage ausgeschaltet und die Klemme festgezogen.|She switched off the system and tightened the terminal.|Apagó la instalación y apretó el borne.
Nach zehn Minuten war das Licht wieder an.|After ten minutes the light was on again.|Después de diez minutos, la luz volvió.
Der Chef hat ihr einen Kaffee gebracht.|The boss brought her a coffee.|El jefe le trajo un café.`, `
Was war das Problem?|eine lockere Klemme|der Hauptschalter|eine kaputte Lampe
Was hat Laura vor der Reparatur gemacht?|die Anlage ausgeschaltet|Kaffee getrunken|den Chef angerufen
Wie lange hat es gedauert?|zehn Minuten|acht Stunden|einen Tag`);
  s('g5', 'B1', '💌', 'Die Nachricht', `
Marcos hatte Lucía vor einem Monat auf einer Party kennengelernt.|Marcos had met Lucía at a party a month ago.|Marcos había conocido a Lucía en una fiesta hacía un mes.
Seitdem schrieb er ihr jeden Tag, aber nie das, was er wirklich dachte.|Since then he wrote to her every day, but never what he really thought.|Desde entonces le escribía cada día, pero nunca lo que pensaba de verdad.
Eines Abends schrieb er seinem besten Freund: „Ich glaube, ich bin in Lucía verliebt.“|One evening he wrote to his best friend: "I think I'm in love with Lucía."|Una noche escribió a su mejor amigo: «Creo que estoy enamorado de Lucía».
Als er auf Senden drückte, sah er den Namen oben.|When he pressed send, he saw the name at the top.|Cuando pulsó enviar, vio el nombre arriba.
Er hatte die Nachricht an Lucía geschickt.|He had sent the message to Lucía.|Había mandado el mensaje a Lucía.
Zehn Minuten lang passierte nichts.|For ten minutes nothing happened.|Durante diez minutos no pasó nada.
Dann kam eine Antwort: „Endlich! Ich dachte schon, du sagst es nie.“|Then a reply came: "Finally! I thought you would never say it."|Entonces llegó una respuesta: «¡Por fin! Pensaba que no lo ibas a decir nunca».`, `
Wem wollte Marcos schreiben?|seinem besten Freund|Lucía|seiner Mutter
Wie reagiert Lucía?|Sie freut sich.|Sie ist enttäuscht.|Sie antwortet nicht.
Wo haben sie sich kennengelernt?|auf einer Party|bei der Arbeit|im Internet`);
  s('g6', 'B1', '🐛', 'Der Fehler am Freitag', `
Es war Freitag, vier Uhr, und alle wollten nach Hause gehen.|It was Friday, four o'clock, and everyone wanted to go home.|Era viernes, las cuatro, y todos querían irse a casa.
„Nur noch eine kleine Änderung“, sagte Tom und startete die Pipeline.|"Just one more small change," said Tom and started the pipeline.|«Solo un pequeño cambio más», dijo Tom, e inició el pipeline.
Fünf Minuten später funktionierte die Webseite nicht mehr.|Five minutes later the website no longer worked.|Cinco minutos después, la página web ya no funcionaba.
Das Team suchte zwei Stunden lang nach der Ursache.|The team looked for the cause for two hours.|El equipo buscó la causa durante dos horas.
Am Ende fanden sie ein einziges falsches Zeichen.|In the end they found a single wrong character.|Al final encontraron un solo carácter equivocado.
Tom machte die Änderung rückgängig, und alles lief wieder.|Tom reverted the change, and everything worked again.|Tom revirtió el cambio y todo volvió a funcionar.
Seitdem gibt es im Team eine neue Regel: Am Freitag wird nichts mehr bereitgestellt.|Since then the team has had a new rule: nothing is deployed on Fridays.|Desde entonces hay una nueva regla en el equipo: los viernes no se despliega nada.`, `
Was hat den Ausfall verursacht?|ein einziges falsches Zeichen|ein Stromausfall|ein Hacker
Wie wurde das Problem gelöst?|Die Änderung wurde rückgängig gemacht.|Der Server wurde ersetzt.|Die Kunden haben geholfen.
Was ist die neue Regel?|Freitags wird nichts bereitgestellt.|Freitags ist frei.|Tom darf nicht mehr programmieren.`);
  s('g7', 'B2', '🧾', 'Das Angebot', `
Die Firma Keller hatte sich um einen großen Auftrag beworben.|The company Keller had bid for a large contract.|La empresa Keller se había presentado a un gran encargo.
Der Kunde fand das Angebot zu teuer und verlangte einen Rabatt von zwanzig Prozent.|The customer found the quote too expensive and demanded a discount of twenty percent.|El cliente consideraba el presupuesto demasiado caro y exigía un descuento del veinte por ciento.
Frau Keller hätte zustimmen können, aber sie tat es nicht.|Ms Keller could have agreed, but she didn't.|La señora Keller podría haber aceptado, pero no lo hizo.
Stattdessen fragte sie, was ein Tag Stillstand den Kunden kosten würde.|Instead, she asked what one day of downtime would cost the customer.|En cambio, preguntó cuánto le costaría al cliente un día de parada.
Der Kunde rechnete kurz und wurde still.|The customer did a quick calculation and went quiet.|El cliente hizo un cálculo rápido y se quedó callado.
Ein einziger Tag war teurer als der ganze Unterschied im Preis.|A single day was more expensive than the whole difference in price.|Un solo día costaba más que toda la diferencia de precio.
Am nächsten Morgen lag der unterschriebene Vertrag auf dem Tisch, ohne Rabatt.|The next morning the signed contract was on the table, without a discount.|A la mañana siguiente el contrato firmado estaba sobre la mesa, sin descuento.`, `
Was verlangte der Kunde?|einen Rabatt|eine Garantie|mehr Zeit
Womit überzeugte Frau Keller den Kunden?|mit den Kosten eines Stillstands|mit einem Geschenk|mit einem niedrigeren Preis
Wie endete die Verhandlung?|Vertrag ohne Rabatt|kein Vertrag|Vertrag mit Rabatt`);
  s('g8', 'B2', '🌧️', 'Wenn es nicht geregnet hätte', `
Wenn es an diesem Tag nicht geregnet hätte, wäre ich zu Fuß nach Hause gegangen.|If it hadn't rained that day, I would have walked home.|Si ese día no hubiera llovido, habría vuelto a casa a pie.
Stattdessen stellte ich mich in einer kleinen Buchhandlung unter.|Instead, I took shelter in a small bookshop.|En vez de eso, me refugié en una pequeña librería.
Die Besitzerin bot mir einen Tee an und empfahl mir ein Buch über Portugal.|The owner offered me a tea and recommended a book about Portugal.|La dueña me ofreció un té y me recomendó un libro sobre Portugal.
Ich las es in einer Nacht.|I read it in one night.|Lo leí en una noche.
Drei Monate später kündigte ich meine Stelle und zog nach Lissabon.|Three months later I quit my job and moved to Lisbon.|Tres meses después dejé mi trabajo y me mudé a Lisboa.
Manchmal frage ich mich, wo ich heute wäre, wenn die Sonne geschienen hätte.|Sometimes I wonder where I would be today if the sun had been shining.|A veces me pregunto dónde estaría hoy si hubiera hecho sol.`, `
Warum ging der Erzähler in die Buchhandlung?|wegen des Regens|um ein Buch zu kaufen|um die Besitzerin zu treffen
Was tat er drei Monate später?|Er zog nach Lissabon.|Er kaufte die Buchhandlung.|Er schrieb ein Buch.
Worüber denkt er manchmal nach?|wie sein Leben ohne den Regen wäre|ob er zurückgehen soll|was Tee kostet`);
  s('g9', 'C1', '📜', 'Das Kleingedruckte', `
Kaum hatte der Anwalt den Vertrag überflogen, legte er die Stirn in Falten.|Hardly had the lawyer skimmed the contract when he frowned.|Apenas el abogado hubo hojeado el contrato, frunció el ceño.
Auf Seite siebzehn verbarg sich eine Klausel, die niemand bemerkt hatte.|Hidden on page seventeen was a clause that nobody had noticed.|En la página diecisiete se escondía una cláusula que nadie había advertido.
Demnach haftete der Lieferant unbegrenzt für jeden Schaden, selbst wenn ihn keine Schuld traf.|According to it, the supplier was liable without limit for any damage, even if it was not at fault.|Según ella, el proveedor respondía sin límite de cualquier daño, aunque no tuviera la culpa.
Die Gegenseite beteuerte, es handle sich um ein Versehen.|The other side insisted that it was an oversight.|La otra parte aseguró que se trataba de un descuido.
Ob das stimmte, ließ sich nicht mehr klären.|Whether that was true could no longer be established.|Si era cierto o no, ya no se podía aclarar.
Fest steht, dass seither kein Vertrag mehr unterschrieben wird, ohne dass ihn zwei Personen gelesen haben.|What is certain is that since then no contract has been signed without two people having read it.|Lo cierto es que desde entonces no se firma ningún contrato sin que lo hayan leído dos personas.`, `
Was stand in der Klausel?|unbegrenzte Haftung|ein höherer Preis|eine kürzere Frist
Was sagte die Gegenseite?|Es sei ein Versehen.|Es sei Absicht.|Es sei üblich.
Was hat sich seitdem geändert?|Zwei Personen lesen jeden Vertrag.|Es gibt keine Verträge mehr.|Der Anwalt wurde entlassen.`);
  s('g11', 'C1', '🤖', 'Wer haftet?', `
Als die Maschine zum ersten Mal selbst entschied, applaudierten alle.|When the machine made its own decision for the first time, everyone applauded.|Cuando la máquina decidió por sí misma por primera vez, todos aplaudieron.
Beim zweiten Mal stand die ganze Fabrik still.|The second time, the whole factory came to a standstill.|La segunda vez, toda la fábrica se paró.
Der Hersteller verwies auf den Programmierer, der Programmierer auf den Betreiber.|The manufacturer pointed to the programmer, the programmer to the operator.|El fabricante señaló al programador, y el programador, al operador.
Der Betreiber wiederum berief sich auf den Vertrag, in dem das Wort „Entscheidung“ gar nicht vorkam.|The operator, in turn, invoked the contract, in which the word "decision" did not appear at all.|El operador, a su vez, se remitió al contrato, en el que la palabra «decisión» ni siquiera aparecía.
Es dauerte zwei Jahre, bis ein Gericht die naheliegende Frage stellte.|It took two years for a court to ask the obvious question.|Pasaron dos años hasta que un tribunal hizo la pregunta evidente.
Warum hatte niemand einen Schalter vorgesehen, mit dem man die Maschine anhalten konnte?|Why had nobody planned a switch to stop the machine?|¿Por qué nadie había previsto un interruptor para parar la máquina?`, `
Was passierte beim zweiten Mal?|Die Fabrik stand still.|Alle applaudierten.|Die Maschine wurde verkauft.
Was fehlte im Vertrag?|das Wort „Entscheidung“|die Unterschrift|der Preis
Worauf zielte die Frage des Gerichts?|auf einen fehlenden Schalter|auf die Kosten|auf den Namen des Programmierers`);
  s('g12', 'C1', '🏡', 'Die Erbschaft', `
Die Großmutter hinterließ den drei Geschwistern ein Haus und einen Brief.|The grandmother left the three siblings a house and a letter.|La abuela dejó a los tres hermanos una casa y una carta.
Den Brief, so stand auf dem Umschlag, dürften sie erst öffnen, wenn sie sich geeinigt hätten.|According to the envelope, they were only allowed to open the letter once they had reached an agreement.|La carta, decía el sobre, solo podrían abrirla cuando se hubieran puesto de acuerdo.
Monatelang stritten sie darüber, ob sie verkaufen, vermieten oder behalten sollten.|For months they argued about whether to sell, rent out or keep it.|Durante meses discutieron si vender, alquilar o conservar la casa.
Schließlich beschlossen sie, jeden Sommer zusammen dort zu verbringen.|Finally they decided to spend every summer there together.|Al final decidieron pasar juntos allí todos los veranos.
Im Brief stand nur ein Satz: „Genau das hatte ich gehofft.“|There was only one sentence in the letter: "That is exactly what I had hoped for."|En la carta había una sola frase: «Es justo lo que esperaba».`, `
Wann durften sie den Brief öffnen?|nach einer Einigung|sofort|nach dem Verkauf
Was beschlossen die Geschwister?|jeden Sommer dort zu verbringen|das Haus zu verkaufen|das Haus zu vermieten
Was wollte die Großmutter?|dass sie zusammenkommen|dass sie reich werden|dass sie den Brief vergessen`);
  s('g13', 'C2', '🗝️', 'Was er verschwieg', `
Hätte man ihn gefragt, er hätte es ohne Zögern zugegeben.|Had anyone asked him, he would have admitted it without hesitation.|De haberle preguntado alguien, lo habría admitido sin vacilar.
Doch es fragte niemand, und so wurde aus dem Schweigen mit den Jahren eine Lüge.|But nobody asked, and so over the years the silence turned into a lie.|Pero nadie preguntó, y así, con los años, el silencio se convirtió en mentira.
Nicht, dass er sich etwas darauf eingebildet hätte; im Gegenteil, jedes Lob beschämte ihn.|Not that he took any pride in it; on the contrary, every word of praise shamed him.|No es que se enorgulleciera de ello; al contrario, cada elogio lo avergonzaba.
Das berühmte Bild, das seinen Namen trug, hatte in Wahrheit seine Schwester gemalt.|The famous painting that bore his name had in truth been painted by his sister.|El famoso cuadro que llevaba su nombre lo había pintado, en realidad, su hermana.
Als er es endlich aussprach, lachte die alte Frau nur.|When he finally said it out loud, the old woman merely laughed.|Cuando por fin lo dijo, la anciana solo se rio.
„Das weiß ich doch“, sagte sie, „was glaubst du, warum ich unten rechts eine Schwalbe versteckt habe?“|"I know that," she said, "why do you think I hid a swallow in the bottom right corner?"|«Ya lo sé», dijo ella, «¿por qué crees que escondí una golondrina abajo a la derecha?».`, `
Wer hat das Bild gemalt?|seine Schwester|er selbst|ein Unbekannter
Warum schwieg er so lange?|Niemand fragte ihn.|Er wollte berühmt werden.|Er hatte es vergessen.
Was zeigt die Schwalbe?|Die Schwester hatte das Bild heimlich gekennzeichnet.|Das Bild ist eine Fälschung.|Er mochte Vögel.`);
  s('g14', 'C2', '🌊', 'Der Leuchtturm', `
Seit der Leuchtturm automatisch lief, gab es für den Wärter streng genommen nichts mehr zu tun.|Since the lighthouse had become automatic, there was, strictly speaking, nothing left for the keeper to do.|Desde que el faro funcionaba solo, el farero, en rigor, ya no tenía nada que hacer.
Dennoch stieg er jeden Abend die zweihundert Stufen hinauf, als hinge die Welt davon ab.|Nevertheless, he climbed the two hundred steps every evening as if the world depended on it.|Aun así, cada noche subía los doscientos escalones como si el mundo dependiera de ello.
Die Behörde ließ ihn gewähren, sei es aus Respekt, sei es aus Nachlässigkeit.|The authorities let him be, whether out of respect or out of negligence.|Las autoridades lo dejaban hacer, ya fuera por respeto, ya fuera por dejadez.
In der Nacht des großen Sturms fiel der Strom aus, und mit ihm das Licht.|On the night of the great storm the power failed, and with it the light.|La noche de la gran tormenta se fue la luz, y con ella la del faro.
Vierzehn Schiffe fanden dennoch den Weg in den Hafen.|Fourteen ships nevertheless found their way into the harbour.|Aun así, catorce barcos encontraron el camino al puerto.
Oben stand ein alter Mann mit einer Lampe in der Hand, der streng genommen nichts mehr zu tun hatte.|At the top stood an old man with a lamp in his hand who, strictly speaking, had nothing left to do.|Arriba estaba un viejo con una lámpara en la mano que, en rigor, ya no tenía nada que hacer.`, `
Warum hatte der Wärter nichts mehr zu tun?|Der Turm lief automatisch.|Er war krank.|Es gab keine Schiffe mehr.
Wie fanden die Schiffe den Hafen?|durch die Lampe des Wärters|durch das automatische Licht|durch Zufall
Welche Wirkung hat der letzte Satz?|Er ist ironisch: Der Mann war unersetzlich.|Er sagt, dass der Mann faul war.|Er beschreibt das Wetter.`);
  s('g10', 'C2', '🕰️', 'Der Uhrmacher', `
Man sagte dem alten Uhrmacher nach, er könne am Ticken hören, ob ein Mensch glücklich sei.|It was said of the old watchmaker that he could tell from the ticking whether a person was happy.|Del viejo relojero se decía que, por el tictac, sabía si una persona era feliz.
Er selbst tat solche Gerüchte mit einem Achselzucken ab.|He himself dismissed such rumours with a shrug.|Él mismo despachaba esos rumores encogiéndose de hombros.
Eines Tages brachte ihm eine Frau eine Uhr, die seit Jahren stillstand.|One day a woman brought him a watch that had not worked for years.|Un día una mujer le llevó un reloj que llevaba años parado.
„Ich möchte nicht, dass Sie sie reparieren“, sagte sie, „ich möchte wissen, warum sie stehen blieb.“|"I don't want you to repair it," she said, "I want to know why it stopped."|«No quiero que lo repare», dijo ella, «quiero saber por qué se paró».
Er öffnete das Gehäuse, schwieg lange und reichte ihr die Uhr unverändert zurück.|He opened the case, was silent for a long time and handed the watch back to her unchanged.|Abrió la caja, guardó un largo silencio y le devolvió el reloj tal como estaba.
„Ihr fehlt nichts“, sagte er, „man hat nur vergessen, sie aufzuziehen.“|"There is nothing wrong with it," he said, "someone simply forgot to wind it."|«No le pasa nada», dijo, «solo se olvidaron de darle cuerda».`, `
Was möchte die Frau?|den Grund wissen|eine Reparatur|eine neue Uhr
Was fehlte der Uhr?|nichts, sie war nur nicht aufgezogen|eine Feder|das Glas
Wie steht der Uhrmacher zu den Gerüchten?|Er nimmt sie nicht ernst.|Er ist stolz darauf.|Er hat sie erfunden.`);
})(typeof window !== 'undefined' ? window : globalThis);
