/* Satzbaukasten: kombiniert Verb × Person × Satzmuster (Zeit) × Zeitangabe zu dreisprachigen Sätzen.
   Neue Verben: unten in VP eine Zeile ergänzen, dann node tests/test.js. */
(function (root) {
  const V = root.VERBEN, IT = root.SATZ_IT;
  /* id|Thema|Stufe|de: Grundform;du;er;Partizip;h/s (trennbar: an+rufen)|Rest|Rest verneint|en: Grundform;past;3. Form;-ing|Rest|es: Grundform|Rest */
  const VP = `
brot|A|A1|kaufen;kaufst;kauft;gekauft;h|Brot|kein Brot|buy;bought;bought;buying|bread|comprar|pan
kaffee|A|A1|trinken;trinkst;trinkt;getrunken;h|Kaffee|keinen Kaffee|drink;drank;drunk;drinking|coffee|beber|café
wasser|A|A1|trinken;trinkst;trinkt;getrunken;h|Wasser|kein Wasser|drink;drank;drunk;drinking|water|beber|agua
pizza|A|A1|essen;isst;isst;gegessen;h|Pizza|keine Pizza|eat;ate;eaten;eating|pizza|comer|pizza
gemuese|A|A1|essen;isst;isst;gegessen;h|Gemüse|kein Gemüse|eat;ate;eaten;eating|vegetables|comer|verduras
buch|A|A1|lesen;liest;liest;gelesen;h|ein Buch|kein Buch|read;read;read;reading|a book|leer|un libro
film|A|A1|schauen;schaust;schaut;geschaut;h|einen Film|keinen Film|watch;watched;watched;watching|a film|ver|una película
musik|A|A1|hören;hörst;hört;gehört;h|Musik|keine Musik|listen;listened;listened;listening|to music|escuchar|música
buero|A|A1|arbeiten;arbeitest;arbeitet;gearbeitet;h|im Büro|nicht im Büro|work;worked;worked;working|in the office|trabajar|en la oficina
vokabeln|A|A1|lernen;lernst;lernt;gelernt;h|Vokabeln|keine Vokabeln|learn;learned;learned;learning|vocabulary|aprender|vocabulario
reis|A|A1|kochen;kochst;kocht;gekocht;h|Reis|keinen Reis|cook;cooked;cooked;cooking|rice|cocinar|arroz
fussball|A|A1|spielen;spielst;spielt;gespielt;h|Fußball|keinen Fußball|play;played;played;playing|football|jugar|al fútbol
mail|A|A1|schreiben;schreibst;schreibt;geschrieben;h|eine E-Mail|keine E-Mail|write;wrote;written;writing|an email|escribir|un correo
kino|A|A1|gehen;gehst;geht;gegangen;s|ins Kino|nicht ins Kino|go;went;gone;going|to the cinema|ir|al cine
markt|A|A1|gehen;gehst;geht;gegangen;s|auf den Markt|nicht auf den Markt|go;went;gone;going|to the market|ir|al mercado
strand|A|A1|gehen;gehst;geht;gegangen;s|an den Strand|nicht an den Strand|go;went;gone;going|to the beach|ir|a la playa
hause|A|A2|kommen;kommst;kommt;gekommen;s|nach Hause|nicht nach Hause|come;came;come;coming|home|volver|a casa
hotel|A|A2|schlafen;schläfst;schläft;geschlafen;h|im Hotel|nicht im Hotel|sleep;slept;slept;sleeping|at the hotel|dormir|en el hotel
kueche|A|A2|putzen;putzt;putzt;geputzt;h|die Küche|die Küche nicht|clean;cleaned;cleaned;cleaning|the kitchen|limpiar|la cocina
auto|A|A2|waschen;wäschst;wäscht;gewaschen;h|das Auto|das Auto nicht|wash;washed;washed;washing|the car|lavar|el coche
club|A|A2|tanzen;tanzt;tanzt;getanzt;h|im Club|nicht im Club|dance;danced;danced;dancing|at the club|bailar|en el club
meer|A|A2|schwimmen;schwimmst;schwimmt;geschwommen;s|im Meer|nicht im Meer|swim;swam;swum;swimming|in the sea|nadar|en el mar
fenster|A|A2|öffnen;öffnest;öffnet;geöffnet;h|das Fenster|das Fenster nicht|open;opened;opened;opening|the window|abrir|la ventana
miete|A|A2|mieten;mietest;mietet;gemietet;h|ein Auto|kein Auto|rent;rented;rented;renting|a car|alquilar|un coche
zimmer|A|A2|buchen;buchst;bucht;gebucht;h|ein Zimmer|kein Zimmer|book;booked;booked;booking|a room|reservar|una habitación
fotos|A|A2|machen;machst;macht;gemacht;h|Fotos|keine Fotos|take;took;taken;taking|photos|hacer|fotos
museum|A|A2|besuchen;besuchst;besucht;besucht;h|das Museum|das Museum nicht|visit;visited;visited;visiting|the museum|visitar|el museo
nachbarn|A|A2|helfen;hilfst;hilft;geholfen;h|den Nachbarn|den Nachbarn nicht|help;helped;helped;helping|the neighbours|ayudar|a los vecinos
rechnung|A|A2|bezahlen;bezahlst;bezahlt;bezahlt;h|die Rechnung|die Rechnung nicht|pay;paid;paid;paying|the bill|pagar|la cuenta
schluessel|A|A2|suchen;suchst;sucht;gesucht;h|den Schlüssel|den Schlüssel nicht|look;looked;looked;looking|for the key|buscar|la llave
rad|A|A2|reparieren;reparierst;repariert;repariert;h|das Fahrrad|das Fahrrad nicht|repair;repaired;repaired;repairing|the bike|reparar|la bicicleta
sport|A|A2|trainieren;trainierst;trainiert;trainiert;h|im Fitnessstudio|nicht im Fitnessstudio|train;trained;trained;training|at the gym|entrenar|en el gimnasio
lied|A|A2|singen;singst;singt;gesungen;h|ein Lied|kein Lied|sing;sang;sung;singing|a song|cantar|una canción
buecher|A|B1|verkaufen;verkaufst;verkauft;verkauft;h|alte Bücher|keine alten Bücher|sell;sold;sold;selling|old books|vender|libros viejos
reise|A|B1|planen;planst;plant;geplant;h|die Reise|die Reise nicht|plan;planned;planned;planning|the trip|planear|el viaje
vertraege|A|B1|unterschreiben;unterschreibst;unterschreibt;unterschrieben;h|Verträge|keine Verträge|sign;signed;signed;signing|contracts|firmar|contratos
chef|A|B1|diskutieren;diskutierst;diskutiert;diskutiert;h|mit dem Chef|nicht mit dem Chef|argue;argued;argued;arguing|with the boss|discutir|con el jefe
treffen|A|B1|organisieren;organisierst;organisiert;organisiert;h|ein Treffen|kein Treffen|organise;organised;organised;organising|a meeting|organizar|una reunión
ergebnis|A|B1|präsentieren;präsentierst;präsentiert;präsentiert;h|die Ergebnisse|die Ergebnisse nicht|present;presented;presented;presenting|the results|presentar|los resultados
anruf|F|A2|an+rufen;rufst;ruft;angerufen;h|Marta|Marta nicht|call;called;called;calling|Marta|llamar|a Marta
essen|F|A2|ein+laden;lädst;lädt;eingeladen;h|Marta zum Essen|Marta nicht zum Essen|invite;invited;invited;inviting|Marta to dinner|invitar|a Marta a cenar
flirt|F|A2|flirten;flirtest;flirtet;geflirtet;h|mit Leo|nicht mit Leo|flirt;flirted;flirted;flirting|with Leo|coquetear|con Leo
tanz|F|A2|tanzen;tanzt;tanzt;getanzt;h|mit Leo|nicht mit Leo|dance;danced;danced;dancing|with Leo|bailar|con Leo
nachricht|F|A2|schicken;schickst;schickt;geschickt;h|Leo eine Nachricht|Leo keine Nachricht|send;sent;sent;sending|Leo a message|mandar|un mensaje a Leo
kuss|F|A2|küssen;küsst;küsst;geküsst;h|Leo|Leo nicht|kiss;kissed;kissed;kissing|Leo|besar|a Leo
reden|F|A2|sprechen;sprichst;spricht;gesprochen;h|mit Marta|nicht mit Marta|talk;talked;talked;talking|to Marta|hablar|con Marta
code|P|A2|schreiben;schreibst;schreibt;geschrieben;h|Code|keinen Code|write;wrote;written;writing|code|escribir|código
app|P|A2|testen;testest;testet;getestet;h|die App|die App nicht|test;tested;tested;testing|the app|probar|la aplicación
bug|P|A2|beheben;behebst;behebt;behoben;h|den Fehler|den Fehler nicht|fix;fixed;fixed;fixing|the bug|solucionar|el error
review|P|B1|überprüfen;überprüfst;überprüft;überprüft;h|den Code|den Code nicht|review;reviewed;reviewed;reviewing|the code|revisar|el código
update|P|A2|installieren;installierst;installiert;installiert;h|das Update|das Update nicht|install;installed;installed;installing|the update|instalar|la actualización
datei|P|A2|speichern;speicherst;speichert;gespeichert;h|die Datei|die Datei nicht|save;saved;saved;saving|the file|guardar|el archivo
dateien|P|A2|löschen;löschst;löscht;gelöscht;h|alte Dateien|keine alten Dateien|delete;deleted;deleted;deleting|old files|borrar|archivos viejos
pipeline|P|B1|starten;startest;startet;gestartet;h|die Pipeline|die Pipeline nicht|start;started;started;starting|the pipeline|iniciar|el pipeline
daten|P|B1|analysieren;analysierst;analysiert;analysiert;h|die Daten|die Daten nicht|analyse;analysed;analysed;analysing|the data|analizar|los datos
upload|P|B1|hoch+laden;lädst;lädt;hochgeladen;h|die Daten|die Daten nicht|upload;uploaded;uploaded;uploading|the data|subir|los datos
doku|P|B1|dokumentieren;dokumentierst;dokumentiert;dokumentiert;h|die Änderungen|die Änderungen nicht|document;documented;documented;documenting|the changes|documentar|los cambios
tests|P|B1|automatisieren;automatisierst;automatisiert;automatisiert;h|die Tests|die Tests nicht|automate;automated;automated;automating|the tests|automatizar|las pruebas
rohr|R|A2|schweißen;schweißt;schweißt;geschweißt;h|das Rohr|das Rohr nicht|weld;welded;welded;welding|the pipe|soldar|el tubo
druck|R|A2|messen;misst;misst;gemessen;h|den Druck|den Druck nicht|measure;measured;measured;measuring|the pressure|medir|la presión
naehte|R|B1|prüfen;prüfst;prüft;geprüft;h|die Schweißnähte|die Schweißnähte nicht|check;checked;checked;checking|the welds|revisar|las soldaduras
graben|R|B1|aus+heben;hebst;hebt;ausgehoben;h|den Graben|den Graben nicht|dig;dug;dug;digging|the trench|excavar|la zanja
ventil|R|A2|schließen;schließt;schließt;geschlossen;h|das Ventil|das Ventil nicht|close;closed;closed;closing|the valve|cerrar|la válvula
helm|R|A2|tragen;trägst;trägt;getragen;h|einen Helm|keinen Helm|wear;wore;worn;wearing|a helmet|llevar|un casco
rohre|R|B1|transportieren;transportierst;transportiert;transportiert;h|die Rohre|die Rohre nicht|transport;transported;transported;transporting|the pipes|transportar|los tubos
schrank|E|A2|verdrahten;verdrahtest;verdrahtet;verdrahtet;h|den Schaltschrank|den Schaltschrank nicht|wire;wired;wired;wiring|the control cabinet|cablear|el armario eléctrico
sicherung|E|A2|wechseln;wechselst;wechselt;gewechselt;h|die Sicherung|die Sicherung nicht|change;changed;changed;changing|the fuse|cambiar|el fusible
motor|E|A2|starten;startest;startet;gestartet;h|den Motor|den Motor nicht|start;started;started;starting|the motor|arrancar|el motor
spannung|E|B1|messen;misst;misst;gemessen;h|die Spannung|die Spannung nicht|measure;measured;measured;measuring|the voltage|medir|la tensión
sps|E|B1|programmieren;programmierst;programmiert;programmiert;h|die SPS|die SPS nicht|program;programmed;programmed;programming|the PLC|programar|el PLC
sensor|E|B1|kalibrieren;kalibrierst;kalibriert;kalibriert;h|den Sensor|den Sensor nicht|calibrate;calibrated;calibrated;calibrating|the sensor|calibrar|el sensor
klemme|E|B1|prüfen;prüfst;prüft;geprüft;h|die Klemmen|die Klemmen nicht|check;checked;checked;checking|the terminals|revisar|los bornes
netz|E|B1|konfigurieren;konfigurierst;konfiguriert;konfiguriert;h|das Netzwerk|das Netzwerk nicht|configure;configured;configured;configuring|the network|configurar|la red
plan|E|B1|zeichnen;zeichnest;zeichnet;gezeichnet;h|einen Schaltplan|keinen Schaltplan|draw;drew;drawn;drawing|a circuit diagram|dibujar|un esquema eléctrico
angebot|E|B1|schreiben;schreibst;schreibt;geschrieben;h|ein Angebot|kein Angebot|write;wrote;written;writing|a quote|escribir|un presupuesto
kosten|E|B1|berechnen;berechnest;berechnet;berechnet;h|die Kosten|die Kosten nicht|calculate;calculated;calculated;calculating|the costs|calcular|los costes
klausel|E|B2|lesen;liest;liest;gelesen;h|den Vertrag|den Vertrag nicht|read;read;read;reading|the contract|leer|el contrato
bericht|A|B1|schreiben;schreibst;schreibt;geschrieben;h|einen Bericht|keinen Bericht|write;wrote;written;writing|a report|escribir|un informe
suppe|A|A1|essen;isst;isst;gegessen;h|Suppe|keine Suppe|eat;ate;eaten;eating|soup|comer|sopa
tee|A|A1|trinken;trinkst;trinkt;getrunken;h|Tee|keinen Tee|drink;drank;drunk;drinking|tea|beber|té
zeitung|A|A1|lesen;liest;liest;gelesen;h|die Zeitung|die Zeitung nicht|read;read;read;reading|the newspaper|leer|el periódico
tennis|A|A1|spielen;spielst;spielt;gespielt;h|Tennis|kein Tennis|play;played;played;playing|tennis|jugar|al tenis
park|A|A1|laufen;läufst;läuft;gelaufen;s|im Park|nicht im Park|run;ran;run;running|in the park|correr|en el parque
bild|A|A2|malen;malst;malt;gemalt;h|ein Bild|kein Bild|paint;painted;painted;painting|a picture|pintar|un cuadro
kuchen|A|A2|backen;backst;backt;gebacken;h|einen Kuchen|keinen Kuchen|bake;baked;baked;baking|a cake|preparar|un pastel
blumen|A|A2|kaufen;kaufst;kauft;gekauft;h|Blumen|keine Blumen|buy;bought;bought;buying|flowers|comprar|flores
freund|A|A2|besuchen;besuchst;besucht;besucht;h|einen Freund|keinen Freund|visit;visited;visited;visiting|a friend|visitar|a un amigo
wohnung|A|A2|putzen;putzt;putzt;geputzt;h|die Wohnung|die Wohnung nicht|clean;cleaned;cleaned;cleaning|the apartment|limpiar|el piso
berge|A|A2|wandern;wanderst;wandert;gewandert;s|in den Bergen|nicht in den Bergen|hike;hiked;hiked;hiking|in the mountains|caminar|por la montaña
gitarre|A|A2|üben;übst;übt;geübt;h|Gitarre|nicht Gitarre|practise;practised;practised;practising|the guitar|practicar|la guitarra
brief|A|A2|schicken;schickst;schickt;geschickt;h|einen Brief|keinen Brief|send;sent;sent;sending|a letter|mandar|una carta
tuer|A|A2|schließen;schließt;schließt;geschlossen;h|die Tür|die Tür nicht|close;closed;closed;closing|the door|cerrar|la puerta
kollege|A|A2|fragen;fragst;fragt;gefragt;h|den Chef|den Chef nicht|ask;asked;asked;asking|the boss|preguntar|al jefe
spaziergang|F|A2|gehen;gehst;geht;gegangen;s|mit Leo ins Kino|nicht mit Leo ins Kino|go;went;gone;going|to the cinema with Leo|ir|al cine con Leo
scherzen|F|A2|scherzen;scherzt;scherzt;gescherzt;h|mit Marta|nicht mit Marta|joke;joked;joked;joking|with Marta|bromear|con Marta
kochenf|F|A2|kochen;kochst;kocht;gekocht;h|für Leo|nicht für Leo|cook;cooked;cooked;cooking|for Leo|cocinar|para Leo
rosen|F|A2|schenken;schenkst;schenkt;geschenkt;h|Marta Rosen|Marta keine Rosen|give;gave;given;giving|Marta roses|regalar|rosas a Marta
abhol|F|A2|ab+holen;holst;holt;abgeholt;h|Marta|Marta nicht|collect;collected;collected;collecting|Marta|recoger|a Marta
doku2|P|A2|lesen;liest;liest;gelesen;h|die Dokumentation|die Dokumentation nicht|read;read;read;reading|the documentation|leer|la documentación
server|P|B1|aktualisieren;aktualisierst;aktualisiert;aktualisiert;h|den Server|den Server nicht|update;updated;updated;updating|the server|actualizar|el servidor
branch|P|B1|erstellen;erstellst;erstellt;erstellt;h|einen Branch|keinen Branch|create;created;created;creating|a branch|crear|una rama
backup|P|B1|kopieren;kopierst;kopiert;kopiert;h|die Datenbank|die Datenbank nicht|copy;copied;copied;copying|the database|copiar|la base de datos
kunde|P|B1|informieren;informierst;informiert;informiert;h|den Kunden|den Kunden nicht|inform;informed;informed;informing|the customer|informar|al cliente
funktion|P|B1|programmieren;programmierst;programmiert;programmiert;h|eine Funktion|keine Funktion|program;programmed;programmed;programming|a function|programar|una función
kabel|E|A2|verlegen;verlegst;verlegt;verlegt;h|die Kabel|die Kabel nicht|lay;laid;laid;laying|the cables|tender|los cables
schalter|E|A2|montieren;montierst;montiert;montiert;h|den Schalter|den Schalter nicht|mount;mounted;mounted;mounting|the switch|montar|el interruptor
relais|E|A2|testen;testest;testet;getestet;h|das Relais|das Relais nicht|test;tested;tested;testing|the relay|comprobar|el relé
stecker|E|B1|löten;lötest;lötet;gelötet;h|die Stecker|die Stecker nicht|solder;soldered;soldered;soldering|the connectors|soldar|los conectores
bauteile|E|A2|bestellen;bestellst;bestellt;bestellt;h|die Bauteile|die Bauteile nicht|order;ordered;ordered;ordering|the components|pedir|los componentes
zeichnung|E|B1|korrigieren;korrigierst;korrigiert;korrigiert;h|die Zeichnung|die Zeichnung nicht|correct;corrected;corrected;correcting|the drawing|revisar|el plano
flansch|R|B1|montieren;montierst;montiert;montiert;h|den Flansch|den Flansch nicht|mount;mounted;mounted;mounting|the flange|montar|la brida
leck|R|A2|suchen;suchst;sucht;gesucht;h|das Leck|das Leck nicht|look;looked;looked;looking|for the leak|buscar|la fuga
werkzeug|R|A2|reinigen;reinigst;reinigt;gereinigt;h|das Werkzeug|das Werkzeug nicht|clean;cleaned;cleaned;cleaning|the tools|limpiar|las herramientas
stahl|R|B1|schneiden;schneidest;schneidet;geschnitten;h|den Stahl|den Stahl nicht|cut;cut;cut;cutting|the steel|cortar|el acero
beton|R|B1|bestellen;bestellst;bestellt;bestellt;h|den Beton|den Beton nicht|order;ordered;ordered;ordering|the concrete|pedir|el hormigón`
    .trim().split('\n').map(l => {
      const [id, topic, level, d, dr, dn, e, er, si, sr] = l.split('|'), [raw, du, erf, part, aux] = d.split(';'), [b, past, pp, ing] = e.split(';');
      const [pre, inf] = raw.includes('+') ? raw.split('+') : ['', raw];
      const es = V.get(si);
      return { id, topic, level, d: { pre, inf, du, er: erf, part, aux, r: dr, n: dn }, e: { b, past, pp, ing, r: er }, es, sr, i: IT.VP[id] };
    });

  // Personen: p = grammatische Person 0–5; pro = Pronomen im Nebensatz; obj = englisches Objekt
  const ICH = { p: 0, de: 'ich', en: 'I', es: '', pe: 'yo', pro: ['ich', 'I'], obj: 'me' }, DU = { p: 1, de: 'du', en: 'you', es: '', pe: 'tú', pro: ['du', 'you'], obj: 'you' },
    WIR = { p: 3, de: 'wir', en: 'we', es: '', pe: 'nosotros', pro: ['wir', 'we'], obj: 'us' }, IHR = { p: 4, de: 'ihr', en: 'you', es: '', pe: 'vosotros', pro: ['ihr', 'you'], obj: 'you', only: 'es it' };
  const n3 = (de, en, es, f) => ({ p: 2, de, en, es, pro: f ? ['sie', 'she'] : ['er', 'he'], obj: en }), n6 = (de, en, es) => ({ p: 5, de, en, es, pro: ['sie', 'they'], obj: en });
  const SUB = {
    A: [ICH, DU, n3('Ana', 'Ana', 'Ana', 1), WIR, IHR, n6('meine Eltern', 'my parents', 'mis padres'), n3('mein Bruder', 'my brother', 'mi hermano')],
    F: [ICH, DU, n3('Pablo', 'Pablo', 'Pablo'), WIR, IHR, n6('meine Freunde', 'my friends', 'mis amigos'), n3('meine Schwester', 'my sister', 'mi hermana', 1)],
    P: [ICH, DU, n3('die Entwicklerin', 'the developer', 'la desarrolladora', 1), WIR, IHR, n6('meine Kollegen', 'my colleagues', 'mis compañeros'), n3('mein Chef', 'my boss', 'mi jefe')],
    E: [ICH, DU, n3('die Technikerin', 'the technician', 'la técnica', 1), WIR, IHR, n6('die Kollegen', 'the colleagues', 'los compañeros'), n3('der Elektriker', 'the electrician', 'el electricista')],
    R: [ICH, DU, n3('der Schweißer', 'the welder', 'el soldador'), WIR, IHR, n6('die Arbeiter', 'the workers', 'los trabajadores'), n3('der Bauleiter', 'the site manager', 'el jefe de obra')]
  };
  const T = { // Zeitangaben: de, en, es, weitere englische/spanische Fassungen
    pres: [['jeden Tag', 'every day', 'cada día', [], ['todos los días']], ['jede Woche', 'every week', 'cada semana', [], ['todas las semanas']], ['jeden Morgen', 'every morning', 'cada mañana', [], ['todas las mañanas']], ['am Wochenende', 'at the weekend', 'los fines de semana', ['on the weekend', 'at weekends', 'on weekends'], ['el fin de semana']]],
    past: [['gestern', 'yesterday', 'ayer'], ['letzte Woche', 'last week', 'la semana pasada'], ['am Montag', 'on Monday', 'el lunes'], ['vor zwei Tagen', 'two days ago', 'hace dos días']],
    fut: [['morgen', 'tomorrow', 'mañana'], ['nächste Woche', 'next week', 'la próxima semana', [], ['la semana que viene']], ['heute Abend', 'this evening', 'esta noche', ['tonight'], ['esta tarde']], ['am Freitag', 'on Friday', 'el viernes']],
    mod: [['heute', 'today', 'hoy'], ['morgen', 'tomorrow', 'mañana'], ['heute Abend', 'this evening', 'esta noche', ['tonight'], ['esta tarde']]],
    none: [['', '', '']]
  };

  /* ---------- Verbformen ---------- */
  const stem = i => i.endsWith('en') ? i.slice(0, -2) : i.slice(0, -1);
  const deP = (v, p) => p === 0 ? stem(v.inf) + 'e' : p === 1 ? v.du : p === 2 ? v.er : p === 4 ? stem(v.inf) + (/([td]|[^aeiouhlmnr][nm])$/.test(stem(v.inf)) ? 'et' : 't') : v.inf;
  const H = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], SN = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], WD = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'],
    WO = ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'], MU = ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'], KA = ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'],
    WU = ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden'], HT = ['hätte', 'hättest', 'hätte', 'hätten', 'hättet', 'hätten'], WR = ['wäre', 'wärst', 'wäre', 'wären', 'wärt', 'wären'];
  const third = b => ({ have: 'has', be: 'is', do: 'does', go: 'goes' })[b] || (/(s|sh|ch|x|z|o)$/.test(b) ? b + 'es' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ies' : b + 's');
  const enP = (v, p) => p === 2 ? third(v.b) : v.b, BE = p => p === 0 ? 'am' : p === 2 ? 'is' : 'are', DO = p => p === 2 ? 'does' : 'do', HV = p => p === 2 ? 'has' : 'have';
  const PART = { hacer: 'hecho', decir: 'dicho', ver: 'visto', escribir: 'escrito', poner: 'puesto', volver: 'vuelto', abrir: 'abierto', leer: 'leído', romper: 'roto', traer: 'traído' };
  const GER = { ir: 'yendo', leer: 'leyendo', decir: 'diciendo', dormir: 'durmiendo', pedir: 'pidiendo', ir: 'yendo', venir: 'viniendo', traer: 'trayendo', medir: 'midiendo', poder: 'pudiendo' };
  const part = i => PART[i] || i.slice(0, -2) + (i.endsWith('ar') ? 'ado' : 'ido'), ger = i => GER[i] || i.slice(0, -2) + (i.endsWith('ar') ? 'ando' : 'iendo');
  const es = (inf, t, p) => V.conj(V.ES.find(v => v.inf === inf), t, p), c = (v, t, p) => V.conj(v, t, p);
  const HA = ['he', 'has', 'ha', 'hemos', 'habéis', 'han'], HBR = ['habría', 'habrías', 'habría', 'habríamos', 'habríais', 'habrían'], TUV = ['tuviera', 'tuvieras', 'tuviera', 'tuviéramos', 'tuvierais', 'tuvieran'],
    HUB = ['hubiera', 'hubieras', 'hubiera', 'hubiéramos', 'hubierais', 'hubieran'], ME = ['me', 'te', 'le', 'nos', 'os', 'les'];
  const j = (...x) => x.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim(), up = s => s.replace(/^([¿¡*]*)(.)/, (_, a, b) => a + b.toUpperCase()), m = s => '*' + s + '*';

  const SO = ['sollte', 'solltest', 'sollte', 'sollten', 'solltet', 'sollten'], WAR = ['war', 'warst', 'war', 'waren', 'wart', 'waren'], HTT = ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'],
    DEB = ['debería', 'deberías', 'debería', 'deberíamos', 'deberíais', 'deberían'], DEB2 = ['tendría', 'tendrías', 'tendría', 'tendríamos', 'tendríais', 'tendrían'], HAB = ['había', 'habías', 'había', 'habíamos', 'habíais', 'habían'], HBF = ['habré', 'habrás', 'habrá', 'habremos', 'habréis', 'habrán'];

  // Subjuntivo Imperfecto: compraron → comprara, compráramos
  const impS = (v, p) => { const st = c(v, 'indefinido', 5).replace(/ron$/, ''); return p === 3 ? st.slice(0, -1) + { a: 'á', e: 'é' }[st.slice(-1)] + 'ramos' : st + ['ra', 'ras', 'ra', '', 'rais', 'ran'][p]; };

  /* ---------- Satzmuster ---------- */
  // Jedes b() liefert de, en[], es[] (erste Fassung = Musterlösung, *Verb* markiert)
  const mainDe = (s, fin, adv, rest, end) => j(s.de, fin, adv, rest, end) + '.';
  const enA = (core, a, q) => [core + ' ' + a[1], ...(a[3] || []).map(x => core + ' ' + x), ...(q ? [] : [a[1] + ' ' + core])].map(x => x.trim() + (q ? '?' : '.'));
  const esF = (s, core, a, front) => {
    const subs = s.es ? [s.es] : ['', s.pe], advs = [a[2], ...(a[4] || [])], out = [];
    for (const x of advs) for (const y of subs) { const f = j(x, y, core), b = j(y, core, x); out.push(...(front ? [f, b] : [b, f])); if (s.es) out.push(j(core, s.es, x)); }
    return [...new Set(out)].map(x => x + '.');
  };
  const PAT = [
    { id: 'pres', level: 'A1', time: 'now', t: T.pres, name: 'Gegenwart', hint: 'jeden Tag, jede Woche',
      x: { es: 'Für alles, was jetzt gilt oder regelmäßig passiert. Die Endung zeigt die Person: compr<b>o</b>, compr<b>as</b>, compr<b>a</b>.', en: 'Simple Present für Gewohnheiten. Bei he, she, it kommt ein <b>-s</b> dazu.' },
      b: (v, s, a) => ({ de: mainDe(s, deP(v.d, s.p), a[0], v.d.r, v.d.pre), en: enA(j(s.en, m(enP(v.e, s.p)), v.e.r), a), es: esF(s, j(m(c(v.es, 'presente', s.p)), v.sr), a) }) },
    { id: 'presq', level: 'A1', time: 'now', t: T.pres, only: [1, 4], name: 'Fragen in der Gegenwart', hint: 'Kaufst du …?',
      x: { es: 'Frage = gleiche Verbform, nur mit Fragezeichen vorn und hinten und anderer Betonung.', en: 'Fragen brauchen <b>do</b> oder <b>does</b>. Danach steht die Grundform.' },
      b: (v, s, a) => ({ de: j(deP(v.d, s.p), s.de, a[0], v.d.r, v.d.pre) + '?', en: enA(j(m('do'), s.en, m(v.e.b), v.e.r), a, 1), es: esQ(s, j(m(c(v.es, 'presente', s.p)), v.sr), a) }) },
    { id: 'presneg', level: 'A1', time: 'now', t: T.mod.slice(0, 1), name: 'Verneinen in der Gegenwart', hint: 'nicht, kein',
      x: { es: '<b>no</b> steht direkt vor dem Verb. Ein eigenes Wort für „kein“ brauchst du nicht.', en: 'Für heute: am/is/are + <b>not</b> + Verb mit <b>-ing</b>.' },
      b: (v, s, a) => ({ de: mainDe(s, deP(v.d, s.p), a[0], v.d.n, v.d.pre), en: enA(j(s.en, m(BE(s.p) + ' not ' + v.e.ing), v.e.r), a), es: esF(s, j('no', m(c(v.es, 'presente', s.p)), v.sr), a, 1) }) },
    { id: 'want', level: 'A1', time: 'now', t: T.mod, name: 'wollen', hint: 'querer / want to',
      x: { es: 'querer + Grundform: quiero, quieres, quiere, queremos, queréis, quieren.', en: 'want <b>to</b> + Grundform. he/she/it: want<b>s</b> to.' },
      b: (v, s, a) => ({ de: mainDe(s, WO[s.p], a[0], v.d.r, v.d.pre + v.d.inf), en: enA(j(s.en, m(s.p === 2 ? 'wants' : 'want'), 'to', v.e.b, v.e.r), a), es: esF(s, j(m(es('querer', 'presente', s.p)), v.es.inf, v.sr), a) }) },
    { id: 'must', level: 'A1', time: 'now', t: T.mod, name: 'müssen', hint: 'tener que / have to',
      x: { es: 'tener <b>que</b> + Grundform: tengo que, tienes que, tiene que …', en: 'have to / has to + Grundform. Auch must ist richtig.' },
      b: (v, s, a) => ({ de: mainDe(s, MU[s.p], a[0], v.d.r, v.d.pre + v.d.inf), en: [...enA(j(s.en, m(HV(s.p)), 'to', v.e.b, v.e.r), a), ...enA(j(s.en, 'must', v.e.b, v.e.r), a)], es: esF(s, j(m(es('tener', 'presente', s.p)), 'que', v.es.inf, v.sr), a) }) },
    { id: 'fut', level: 'A2', time: 'fut', t: T.fut, name: 'Zukunft', hint: 'morgen, nächste Woche',
      x: { es: '<b>ir a</b> + Grundform (voy a comprar) ist im Gespräch am häufigsten. Ebenso richtig: compraré.', en: '<b>will</b> + Grundform, gleich für alle Personen. Für feste Pläne auch going to.' },
      b: (v, s, a) => ({ de: mainDe(s, WD[s.p], a[0], v.d.r, v.d.pre + v.d.inf), en: [...enA(j(s.en, m('will ' + v.e.b), v.e.r), a), ...enA(j(s.en, BE(s.p), 'going to', v.e.b, v.e.r), a)], es: [...esF(s, j(m(es('ir', 'presente', s.p) + ' a ' + v.es.inf), v.sr), a, 1), ...esF(s, j(m(c(v.es, 'futuro', s.p)), v.sr), a, 1)] }) },
    { id: 'past', level: 'A2', time: 'past', t: T.past, name: 'Vergangenheit', hint: 'gestern, letzte Woche',
      x: { es: 'Das <b>Indefinido</b> für Abgeschlossenes: compré, compraste, compró, compramos, comprasteis, compraron.', en: '<b>Simple Past</b>: -ed oder unregelmäßig (went, bought). Für alle Personen gleich.' },
      b: (v, s, a) => ({ de: mainDe(s, (v.d.aux === 's' ? SN : H)[s.p], a[0], v.d.r, v.d.part), en: enA(j(s.en, m(v.e.past), v.e.r), a), es: esF(s, j(m(c(v.es, 'indefinido', s.p)), v.sr), a, 1) }) },
    { id: 'pastq', level: 'A2', time: 'past', t: T.past, only: [1, 4], name: 'Fragen in der Vergangenheit', hint: 'Hast du gestern …?',
      x: { es: 'Indefinido mit Fragezeichen: ¿Compraste pan ayer?', en: '<b>did</b> + Person + Grundform. Das Verb bleibt in der Grundform.' },
      b: (v, s, a) => ({ de: j((v.d.aux === 's' ? SN : H)[s.p], s.de, a[0], v.d.r, v.d.part) + '?', en: enA(j(m('did'), s.en, m(v.e.b), v.e.r), a, 1), es: esQ(s, j(m(c(v.es, 'indefinido', s.p)), v.sr), a) }) },
    { id: 'pastneg', level: 'A2', time: 'past', t: T.past, name: 'Verneinen in der Vergangenheit', hint: 'Ich habe gestern nicht …',
      x: { es: '<b>no</b> + Indefinido.', en: '<b>did not</b> (didn’t) + Grundform.' },
      b: (v, s, a) => ({ de: mainDe(s, (v.d.aux === 's' ? SN : H)[s.p], a[0], v.d.n, v.d.part), en: enA(j(s.en, m('did not ' + v.e.b), v.e.r), a), es: esF(s, j('no', m(c(v.es, 'indefinido', s.p)), v.sr), a, 1) }) },
    { id: 'prog', level: 'A2', time: 'now', t: T.none, name: 'Gerade jetzt', hint: 'Ich kaufe gerade …',
      x: { es: '<b>estar</b> + Gerundium (-ando, -iendo): estoy comprando.', en: 'am/is/are + Verb mit <b>-ing</b>.' },
      b: (v, s) => { const e = j(s.en, m(BE(s.p) + ' ' + v.e.ing), v.e.r), q = j(m(es('estar', 'presente', s.p) + ' ' + ger(v.es.inf)), v.sr); return { de: mainDe(s, deP(v.d, s.p), 'gerade', v.d.r, v.d.pre), en: enA(e, ['', 'right now', '', ['now', 'at the moment', '']]), es: esF(s, q, ['', '', 'ahora mismo', [], ['ahora', 'en este momento', '']]) }; } },
    { id: 'can', level: 'A2', time: 'now', t: T.mod, name: 'können', hint: 'poder / can',
      x: { es: 'poder + Grundform: puedo, puedes, puede, podemos, podéis, pueden.', en: '<b>can</b> + Grundform ohne to, für alle Personen gleich.' },
      b: (v, s, a) => ({ de: mainDe(s, KA[s.p], a[0], v.d.r, v.d.pre + v.d.inf), en: enA(j(s.en, m('can'), v.e.b, v.e.r), a), es: esF(s, j(m(es('poder', 'presente', s.p)), v.es.inf, v.sr), a) }) },
    { id: 'perf', level: 'B1', time: 'past', t: T.none, name: 'Perfekt: heute schon', hint: 'he comprado / have bought',
      x: { es: '<b>haber</b> + Partizip: he, has, ha, hemos, habéis, han + comprado. Für Vergangenes, das noch mit heute zu tun hat.', en: '<b>have/has</b> + 3. Form. already steht davor.' },
      b: (v, s) => ({ de: mainDe(s, (v.d.aux === 's' ? SN : H)[s.p], 'heute schon', v.d.r, v.d.part), en: [j(s.en, m(HV(s.p)), 'already', m(v.e.pp), v.e.r, 'today') + '.', j('today', s.en, HV(s.p), 'already', v.e.pp, v.e.r) + '.', j(s.en, HV(s.p), v.e.pp, v.e.r, 'already today') + '.'], es: esF(s, j('ya', m(HA[s.p] + ' ' + part(v.es.inf)), v.sr), ['', '', 'hoy'], 1) }) },
    { id: 'used', level: 'B1', time: 'past', t: T.none, name: 'Früher oft', hint: 'compraba / used to',
      x: { es: 'Das <b>Imperfecto</b> für Gewohnheiten von früher: compraba, comía, vivía.', en: '<b>used to</b> + Grundform: früher regelmäßig, heute nicht mehr.' },
      b: (v, s) => { const q = j(m(c(v.es, 'imperfecto', s.p)), v.sr); return { de: j('früher', (v.d.aux === 's' ? SN : H)[s.p], s.de, 'oft', v.d.r, v.d.part) + '.', en: [j(s.en, m('used to ' + v.e.b), v.e.r, 'often') + '.', j(s.en, 'often used to', v.e.b, v.e.r) + '.', j(s.en, 'used to often', v.e.b, v.e.r) + '.', j(s.en, 'used to', v.e.b, v.e.r, 'a lot') + '.'], es: [...esF(s, q, ['', '', 'antes']).map(x => x.replace('.', ' a menudo.')).filter(x => !/antes a menudo/.test(x)).sort((a, b) => /^antes/.test(b) - /^antes/.test(a)), ...esF(s, q, ['', '', 'antes']).map(x => x.replace('.', ' mucho.')).filter(x => /^antes/.test(x))] }; } },
    { id: 'would', level: 'B1', time: 'cond', t: T.none, name: 'Ich würde gern', hint: 'me gustaría / would like to',
      x: { es: '<b>me gustaría</b> + Grundform. Nur das Pronomen wechselt: me, te, le, nos, os, les.', en: '<b>would like to</b> + Grundform.' },
      b: (v, s) => { const r = j(v.es.inf, v.sr), g = m(ME[s.p] + ' gustaría'); return { de: mainDe(s, WU[s.p], 'gern', v.d.r, v.d.pre + v.d.inf), en: [j(s.en, m('would like'), 'to', v.e.b, v.e.r) + '.', j(s.en, 'would love to', v.e.b, v.e.r) + '.'], es: [j(s.es && 'a ' + s.es.replace(/^el /, '§'), g, r).replace('a §', 'al ') + '.', ...(s.es ? [] : [j(['a mí', 'a ti', '', 'a nosotros', 'a vosotros'][s.p], g, r) + '.'])] }; } },
    { id: 'subj', level: 'B2', time: 'now', t: T.none, name: 'Jemand will, dass …', hint: 'quiere que compre',
      x: { es: 'Nach <b>querer que</b> steht der <b>Subjuntivo</b>: compre, compres, compre, compremos, compréis, compren.', en: 'want + Person + <b>to</b>. Kein that: She wants <b>me to</b> buy …' },
      b: (v, s) => ({ de: j('Carla will, dass', s.de, v.d.r, v.d.pre + deP(v.d, s.p)) + '.', en: [j('Carla wants', s.obj, m('to ' + v.e.b), v.e.r) + '.'], es: [j('Carla quiere que', s.es, m(c(v.es, 'subjuntivo', s.p)), v.sr) + '.', j('Carla quiere que', m(c(v.es, 'subjuntivo', s.p)), v.sr, s.es) + '.', ...(s.pe ? [j('Carla quiere que', s.pe, c(v.es, 'subjuntivo', s.p), v.sr) + '.'] : [])] }) },
    { id: 'cond', level: 'B2', time: 'cond', t: T.none, name: 'Wenn ich mehr Zeit hätte', hint: 'si tuviera / if I had',
      x: { es: '<b>si</b> + Subjuntivo Imperfecto (tuviera), dann Konditional (compraría).', en: '<b>if</b> + Past (had), dann <b>would</b> + Grundform.' },
      b: (v, s) => { const A = j('si', s.es, TUV[s.p], 'más tiempo'), B = j(m(c(v.es, 'condicional', s.p)), v.sr), X = j('if', s.en, 'had more time'), Y = j(s.pro[1], m('would ' + v.e.b), v.e.r); return { de: j('wenn', s.de, 'mehr Zeit', HT[s.p] + ',', WU[s.p], s.pro[0], v.d.r, v.d.pre + v.d.inf) + '.', en: [`${X}, ${Y}.`, `${Y} ${X}.`], es: [`${A}, ${B}.`, `${B} ${A}.`] }; } },
    { id: 'cond3', level: 'C1', time: 'cond', t: T.none, name: 'Wenn ich Zeit gehabt hätte', hint: 'si hubiera tenido / if I had had',
      x: { es: '<b>si hubiera tenido</b>, dann <b>habría</b> + Partizip.', en: '<b>if</b> + had + 3. Form, dann <b>would have</b> + 3. Form.' },
      b: (v, s) => { const A = j('si', s.es, HUB[s.p], 'tenido más tiempo'), B = p => j(p, v.sr), X = j('if', s.en, 'had had more time'), Y = j(s.pro[1], m('would have ' + v.e.pp), v.e.r), q = HBR[s.p] + ' ' + part(v.es.inf), q2 = HUB[s.p] + ' ' + part(v.es.inf); return { de: j('wenn', s.de, 'mehr Zeit gehabt', HT[s.p] + ',', (v.d.aux === 's' ? WR : HT)[s.p], s.pro[0], v.d.r, v.d.part) + '.', en: [`${X}, ${Y}.`, `${Y} ${X}.`], es: [`${A}, ${B(m(q))}.`, `${B(q)} ${A}.`, `${A}, ${B(q2)}.`] }; } }
,
    { id: 'should', level: 'A2', time: 'now', t: T.mod, name: 'sollte', hint: 'debería / should',
      x: { es: 'Ratschlag: <b>debería</b> + Grundform: debería, deberías, debería, deberíamos, deberíais, deberían.', en: '<b>should</b> + Grundform ohne to, für alle Personen gleich.' },
      b: (v, s, a) => ({ de: mainDe(s, SO[s.p], a[0], v.d.r, v.d.pre + v.d.inf), en: enA(j(s.en, m('should'), v.e.b, v.e.r), a), es: [...esF(s, j(m(DEB[s.p]), v.es.inf, v.sr), a), ...esF(s, j(DEB2[s.p] + ' que', v.es.inf, v.sr), a)] }) },
    { id: 'whyq', level: 'A2', time: 'past', t: T.past, only: [1, 4], name: 'Warum-Fragen', hint: 'Warum hast du …?',
      x: { es: '<b>¿Por qué</b> + Indefinido? Getrennt geschrieben heißt es „warum“.', en: '<b>Why did</b> + Person + Grundform?' },
      b: (v, s, a) => ({ de: j('warum', (v.d.aux === 's' ? SN : H)[s.p], s.de, a[0], v.d.r, v.d.part) + '?', en: [a[1], ...(a[3] || [])].map(x => j('why', m('did'), s.en, m(v.e.b), v.e.r, x) + '?'), es: [j('por qué', m(c(v.es, 'indefinido', s.p)), v.sr, a[2]), j('por qué', c(v.es, 'indefinido', s.p), a[2], v.sr), j('por qué', s.pe, c(v.es, 'indefinido', s.p), v.sr, a[2]), j('por qué', a[2], c(v.es, 'indefinido', s.p), v.sr)].map(x => '¿' + x + '?') }) },
    { id: 'wasprog', level: 'B1', time: 'past', t: T.none, name: 'Ich war gerade dabei', hint: 'estaba comprando / was buying',
      x: { es: '<b>estaba</b> + Gerundium für die laufende Handlung, <b>Indefinido</b> für das, was dazwischenkam (sonó).', en: '<b>was/were</b> + -ing für die laufende Handlung, <b>Simple Past</b> für die Unterbrechung.' },
      b: (v, s) => { const A = j(s.en, m((s.p === 0 || s.p === 2 ? 'was ' : 'were ') + v.e.ing), v.e.r), q = j(m(c({ inf: 'estar', x: {} }, 'imperfecto', s.p) + ' ' + ger(v.es.inf)), v.sr), R = 'cuando sonó el teléfono'; return { de: j(s.de, WAR[s.p], 'gerade dabei,', v.d.r, v.d.pre ? v.d.pre + 'zu' + v.d.inf : 'zu ' + v.d.inf) + ', als das Telefon klingelte.', en: [A + ' when the phone rang.', 'when the phone rang, ' + A + '.'], es: (s.es ? [s.es] : ['', s.pe]).flatMap(x => [j(x, q, R) + '.', j(R + ',', x, q) + '.']) }; } },
    { id: 'plusq', level: 'B2', time: 'past', t: T.none, name: 'Ich hatte schon …', hint: 'había comprado / had bought',
      x: { es: 'Vorvergangenheit: <b>había, habías, había, habíamos, habíais, habían</b> + Partizip.', en: '<b>had</b> + 3. Form für das, was vorher passiert war.' },
      b: (v, s) => { const q = j('ya', m(HAB[s.p] + ' ' + part(v.es.inf)), v.sr); return { de: j(s.de, (v.d.aux === 's' ? WAR : HTT)[s.p], 'schon', v.d.r, v.d.part) + ', als Carla kam.', en: [j(s.en, m('had'), 'already', m(v.e.pp), v.e.r) + ' when Carla came.', j(s.en, 'had already', v.e.pp, v.e.r) + ' when Carla arrived.', 'when Carla came, ' + j(s.en, 'had already', v.e.pp, v.e.r) + '.'], es: (s.es ? [s.es] : ['', s.pe]).flatMap(x => ['cuando llegó Carla', 'cuando Carla llegó', 'cuando vino Carla'].flatMap(z => [j(x, q, z) + '.', j(z + ',', x, q) + '.'])) }; } },
    { id: 'doubt', level: 'B2', time: 'now', t: T.none, not0: 1, name: 'Ich glaube nicht, dass …', hint: 'no creo que compre',
      x: { es: 'Nach <b>no creo que</b> steht der <b>Subjuntivo</b>. Bejaht (creo que) steht der Indikativ.', en: 'Im Englischen verneint man vorn: <b>I don’t think</b> she buys …' },
      b: (v, s) => ({ de: j('ich glaube nicht, dass', s.de, v.d.r, v.d.pre + deP(v.d, s.p)) + '.', en: [j('I do not think', s.en, m(enP(v.e, s.p)), v.e.r) + '.', j('I do not think that', s.en, enP(v.e, s.p), v.e.r) + '.', j('I do not believe', s.en, enP(v.e, s.p), v.e.r) + '.', j('I do not believe that', s.en, enP(v.e, s.p), v.e.r) + '.'], es: (s.es ? [s.es] : ['', s.pe]).map(x => j('no creo que', x, m(c(v.es, 'subjuntivo', s.p)), v.sr) + '.') }) },
    { id: 'soon', level: 'B2', time: 'fut', t: T.none, name: 'Sobald ich Zeit habe', hint: 'en cuanto tenga / as soon as',
      x: { es: '<b>en cuanto</b> mit Blick auf die Zukunft verlangt den <b>Subjuntivo</b> (tenga). Danach Futur.', en: 'Nach <b>as soon as</b> steht die Gegenwart, nie will. Im anderen Teil steht will.' },
      b: (v, s) => { const A = j('en cuanto', s.es, es('tener', 'subjuntivo', s.p), 'tiempo'), A2 = j('tan pronto como', s.es, es('tener', 'subjuntivo', s.p), 'tiempo'), F = j(m(c(v.es, 'futuro', s.p)), v.sr), F2 = j(es('ir', 'presente', s.p) + ' a', v.es.inf, v.sr), X = j('as soon as', s.en, HV(s.p), 'time'), Y = j(s.pro[1], m('will ' + v.e.b), v.e.r); return { de: j('sobald', s.de, 'Zeit', ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'][s.p] + ',', WD[s.p], s.pro[0], v.d.r, v.d.pre + v.d.inf) + '.', en: [`${X}, ${Y}.`, `${Y} ${X}.`], es: [`${A}, ${F}.`, `${A}, ${F2}.`, `${A2}, ${F}.`, `${A2}, ${F2}.`, `${F} ${A}.`] }; } },
    { id: 'said', level: 'C1', time: 'past', t: T.none, name: 'Carla hat gesagt, dass …', hint: 'dijo que había … / said that',
      x: { es: 'Indirekte Rede über Vergangenes: <b>dijo que</b> + había + Partizip.', en: 'Nach <b>said (that)</b> rückt die Zeit zurück: had + 3. Form.' },
      b: (v, s) => ({ de: j('Carla hat gesagt, dass', s.de, v.d.r, v.d.part, (v.d.aux === 's' ? SN : H)[s.p]) + '.', en: [j('Carla said that', s.en, m('had ' + v.e.pp), v.e.r) + '.', j('Carla said', s.en, 'had', v.e.pp, v.e.r) + '.', j('Carla said that', s.en, v.e.past, v.e.r) + '.'], es: (s.es ? [s.es] : ['', s.pe]).map(x => j('Carla dijo que', x, m(HAB[s.p] + ' ' + part(v.es.inf)), v.sr) + '.') }) },
    { id: 'futperf', level: 'C1', time: 'fut', t: T.none, name: 'Bis Freitag werde ich …', hint: 'habré comprado / will have bought',
      x: { es: 'Futuro perfecto: <b>habré, habrás, habrá, habremos, habréis, habrán</b> + Partizip.', en: '<b>will have</b> + 3. Form: Bis dahin ist es erledigt.' },
      b: (v, s) => { const q = j(m(HBF[s.p] + ' ' + part(v.es.inf)), v.sr), e = j(s.en, m('will have ' + v.e.pp), v.e.r); return { de: j('bis Freitag', WD[s.p], s.de, v.d.r, v.d.part, v.d.aux === 's' ? 'sein' : 'haben') + '.', en: [e + ' by Friday.', 'by Friday ' + e + '.'], es: (s.es ? [s.es] : ['', s.pe]).flatMap(x => [j('para el viernes', x, q) + '.', j(x, q, 'para el viernes') + '.', j('antes del viernes', x, q) + '.']) }; } }
,
    { id: 'wish', level: 'C1', time: 'cond', t: T.none, not0: 1, name: 'Ich wünschte, … hätte', hint: 'ojalá hubiera / I wish … had',
      x: { es: '<b>Ojalá</b> + <b>hubiera</b> + Partizip: Bedauern über etwas, das nicht passiert ist.', en: '<b>I wish</b> + had + 3. Form für Vergangenes.' },
      b: (v, s) => ({ de: j('ich wünschte,', s.de, (v.d.aux === 's' ? WR : HT)[s.p], v.d.r, v.d.part) + '.', en: [j('I wish', s.en, m('had ' + v.e.pp), v.e.r) + '.', j('I wish that', s.en, 'had', v.e.pp, v.e.r) + '.'], es: (s.es ? [s.es] : ['', s.pe]).flatMap(x => [j('ojalá', x, m(HUB[s.p] + ' ' + part(v.es.inf)), v.sr) + '.', j('ojalá que', x, HUB[s.p], part(v.es.inf), v.sr) + '.']) }) },
    { id: 'asif', level: 'C1', time: 'cond', t: T.none, not0: 1, name: 'So tun, als ob', hint: 'como si hubiera / as if',
      x: { es: 'Nach <b>como si</b> steht immer der Subjuntivo der Vergangenheit: hubiera + Partizip.', en: '<b>as if</b> + had + 3. Form: Es ist nur so getan.' },
      b: (v, s) => ({ de: j(s.de, ['', 'tust', 'tut', 'tun', 'tut', 'tun'][s.p], 'so, als', (v.d.aux === 's' ? WR : HT)[s.p], s.pro[0], v.d.r, v.d.part) + '.', en: ['as if', 'as though', 'like'].flatMap(z => [j(s.en, s.p === 2 ? 'acts' : 'act', z, s.pro[1], m('had ' + v.e.pp), v.e.r) + '.', j(s.en, s.p === 2 ? 'pretends' : 'pretend', z, s.pro[1], 'had', v.e.pp, v.e.r) + '.']), es: (s.es ? [s.es] : ['', s.pe]).flatMap(x => [es('hacer', 'presente', s.p), c({ inf: 'actuar', x: { pr: ['actúo', 'actúas', 'actúa', 'actuamos', 'actuáis', 'actúan'] } }, 'presente', s.p)].map(h => j(x, h, 'como si', m(HUB[s.p] + ' ' + part(v.es.inf)), v.sr) + '.')) }) },
    { id: 'insist', level: 'C2', time: 'past', t: T.none, name: 'Carla bestand darauf, dass …', hint: 'insistió en que comprara',
      x: { es: 'Hauptsatz in der Vergangenheit: Es folgt der <b>Subjuntivo Imperfecto</b>: comprara, compraras, comprara, compráramos, comprarais, compraran.', en: '<b>Subjunctive</b>: Nach insisted that steht für alle Personen die Grundform, auch bei he/she.' },
      b: (v, s) => ({ de: j('Carla bestand darauf, dass', s.de, v.d.r, v.d.pre + deP(v.d, s.p)) + '.', en: [j('Carla insisted that', s.en, m(v.e.b), v.e.r) + '.', j('Carla insisted that', s.en, 'should', v.e.b, v.e.r) + '.', j('Carla insisted', s.en, v.e.b, v.e.r) + '.'], es: (s.es ? [s.es] : ['', s.pe]).map(x => j('Carla insistió en que', x, m(impS(v.es, s.p)), v.sr) + '.') }) },
    { id: 'hadi', level: 'C2', time: 'cond', t: T.none, name: 'Hätte ich mehr Zeit gehabt, …', hint: 'de haber tenido / had I had',
      x: { es: '<b>De haber</b> + Partizip ersetzt „si hubiera …“. Klingt gehoben.', en: '<b>Had I</b> … ersetzt „If I had …“. Klingt gehoben.' },
      b: (v, s) => { const q = HBR[s.p] + ' ' + part(v.es.inf); return { de: j((v.d.aux === 's' ? HT : HT)[s.p], s.de, 'mehr Zeit gehabt,', (v.d.aux === 's' ? WR : HT)[s.p], s.pro[0], v.d.r, v.d.part) + '.', en: [j('had', s.en, 'had more time,', s.pro[1], m('would have ' + v.e.pp), v.e.r) + '.'], es: (s.es ? [s.es] : ['', s.pe]).flatMap(x => [j('de haber tenido más tiempo,', x, m(q), v.sr) + '.', j('de haber tenido', x, 'más tiempo,', q, v.sr) + '.']) }; } },
    { id: 'hardly', level: 'C2', time: 'past', t: T.none, name: 'Kaum hatte ich …, kam Carla', hint: 'apenas había / no sooner had',
      x: { es: '<b>Apenas</b> + había + Partizip, dann <b>cuando</b> + Indefinido.', en: '<b>No sooner had</b> … <b>than</b> …: Verneintes vorn, deshalb Inversion.' },
      b: (v, s) => ({ de: j('kaum', (v.d.aux === 's' ? WAR : HTT)[s.p], s.de, v.d.r, v.d.part + ',', 'kam Carla') + '.', en: [j('no sooner', m('had'), s.en, m(v.e.pp), v.e.r, 'than Carla came') + '.', j('no sooner had', s.en, v.e.pp, v.e.r, 'than Carla arrived') + '.', j('hardly had', s.en, v.e.pp, v.e.r, 'when Carla came') + '.', j('hardly had', s.en, v.e.pp, v.e.r, 'when Carla arrived') + '.', j(s.en, 'had hardly', v.e.pp, v.e.r, 'when Carla came') + '.'], es: (s.es ? [s.es] : ['', s.pe]).flatMap(x => ['cuando llegó Carla', 'cuando vino Carla', 'llegó Carla'].map(z => j('apenas', x, m(HAB[s.p] + ' ' + part(v.es.inf)), v.sr, z) + '.')) }) }
  ];
  function esQ(s, core, a) { return [...new Set([a[2], ...(a[4] || [])].flatMap(x => [j(core, x), j(x, core), j(s.pe, core, x), j(core, x, s.pe)]))].map(x => '¿' + x + '?'); }

  PAT.forEach(p => { p.x.it = IT.TXT[p.id]; });
  const byId = Object.fromEntries(VP.map(v => [v.id, v])), patId = Object.fromEntries(PAT.map(p => [p.id, p]));

  /* ---------- Nomen-Baukasten: verbindet gelernte Dinge, Orte und Eigenschaften ----------
     „brot@wort-id“ = Verb kaufen + beliebiges gelerntes Nomen. Damit laufen alle Zeiten auch mit neuen Wörtern. */
  const OBJ = 'Wohnung Tür Fenster Tisch Stuhl Bett Schlüssel Hemd Hose Schuhe Jacke Sofa Schrank Regal Lampe Teppich Spiegel Kühlschrank Backofen Waschmaschine Decke Kissen Handtuch Besen Eimer Kleid Rock T-Shirt Pullover Mantel Hut Mütze Socken Stiefel Gürtel Schal Brille Uhr Ring Kette Tasche Geldbeutel Regenschirm Teller Glas Gabel Messer Löffel Pfanne Topf Hammer Schraubenzieher Säge Zange Schraubenschlüssel Bohrmaschine Leiter Schaufel Kabel Schlauch Computer Tastatur Laptop Drucker Festplatte Handy Koffer Fahrrad Gitarre Buch Zeitung Auto Motorrad Stift Wörterbuch Heft Bildschirm Schaltschrank Hutschiene Montageplatte Lüfter Klemmleiste Schalter Taster Schütz Relais Sicherung Hauptschalter Widerstand Kondensator Diode Transistor Leiterplatte Sensor Transformator Netzteil Messgerät Stecker Router Frequenzumrichter Motor Batterie Ladegerät Adapter Lötkolben Bedienpanel Rohr Flansch Ventil Dichtung Rohrbogen Maßband Wasserwaage Verlängerungskabel Bagger Kran'.split(' ');
  const FOOD = 'Brot Apfel Fleisch Fisch Banane Orange Zitrone Birne Pfirsich Ananas Wassermelone Tomate Kartoffel Zwiebel Gurke Salat Käse Butter Reis Öl Honig Schinken Kuchen Suppe Eis'.split(' ');
  const PLACE = 'Bahnhof Laden Schule Krankenhaus Kirche Brücke Platz Bibliothek Buchhandlung Bäckerei Supermarkt Kino Schwimmbad Parkplatz Tankstelle Fabrik Turm Haltestelle Rathaus Flughafen Strand Apotheke Büro Universität'.split(' ');
  const DEPL = new Set(['Schuhe', 'Socken', 'Stiefel']), ENPL = /^(trousers|shoes|socks|boots|glasses|pliers)$/, FEMEL = /^(agua)$/;
  const FULL = new Set(['Schrank', 'Regal', 'Kühlschrank', 'Eimer', 'Teller', 'Glas', 'Topf', 'Koffer', 'Tasche', 'Geldbeutel', 'Batterie', 'Schaltschrank']);
  // Eigenschaften: de, en, es, Verb, wofür, Steigerung de/en
  const ADJ = [['neu', 'new', 'nuevo', 'ser', 'OP', 'neuer', 'newer'], ['alt', 'old', 'viejo', 'ser', 'OP', 'älter', 'older'], ['groß', 'big', 'grande', 'ser', 'OP', 'größer', 'bigger'], ['klein', 'small', 'pequeño', 'ser', 'OP', 'kleiner', 'smaller'],
    ['teuer', 'expensive', 'caro', 'ser', 'OF', 'teurer', 'more expensive'], ['billig', 'cheap', 'barato', 'ser', 'OF', 'billiger', 'cheaper'], ['schön', 'beautiful', 'hermoso', 'ser', 'OP', 'schöner', 'more beautiful'],
    ['rot', 'red', 'rojo', 'ser', 'O'], ['blau', 'blue', 'azul', 'ser', 'O'], ['schwer', 'heavy', 'pesado', 'ser', 'O', 'schwerer', 'heavier'], ['sauber', 'clean', 'limpio', 'estar', 'O', 'sauberer', 'cleaner'], ['schmutzig', 'dirty', 'sucio', 'estar', 'O', 'schmutziger', 'dirtier'],
    ['kaputt', 'broken', 'roto', 'estar', 'O'], ['leer', 'empty', 'vacío', 'estar', 'U'], ['voll', 'full', 'lleno', 'estar', 'U']].map(([de, en, es, v, c, cd, ce]) => ({ de, en, es, v, c, cd, ce }));
  const NOUN = {};
  function nouns(words) { // Wörter aus dem Wortschatz übernehmen
    for (const w of Object.values(words)) {
      const m = w.de.match(/^(der|die|das) ([^\s(/]+)(?: \(.*\))?$/), e = w.en && w.en.split('/')[0].match(/^the (.+)$/), s = w.es && w.es.split('/')[0].match(/^(el|la|los|las) (.+)$/); if (!m || !e || !s) continue;
      const c = OBJ.includes(m[2]) ? 'O' : FOOD.includes(m[2]) ? 'F' : PLACE.includes(m[2]) ? 'P' : null; if (!c || /\./.test(w.id)) continue;
      NOUN[w.id] = { id: w.id, c, art: m[1], n: m[2], dpl: DEPL.has(m[2]), en: e[1], epl: ENPL.test(e[1]), ea: s[1], es: s[2], spl: /s$/.test(s[1]), fem: /^la/.test(s[1]) || FEMEL.test(s[2]), alt: w.es.split('/').slice(1).map(x => x.trim()), ealt: w.en.split('/').slice(1).map(x => x.trim().replace(/^the /, '')), it: IT.noun1(w.it.split('/')[0].trim()) };
    }
    return NOUN;
  }
  const agree = (a, o) => { let x = a; if (o.fem) x = x.replace(/o$/, 'a'); return o.spl ? x + (/[aeiouáéíóú]$/.test(x) ? 's' : 'es') : x; };
  const acc = o => (o.art === 'der' ? 'den' : o.art) + ' ' + o.n, nom = o => o.art + ' ' + o.n, the = o => 'the ' + o.en, eln = o => o.ea + ' ' + o.es, aEl = o => ('a ' + eln(o)).replace(/^a el /, 'al ');
  // Verben, die zu Nomen passen: Grundlage aus VP + erlaubte Arten
  const VN = { brot: 'OF', schluessel: 'OF', buecher: 'O', rad: 'O', pizza: 'F', kino: 'P' };
  function nounVp(id) {
    const [b, nid] = id.split('@'), v = byId[b], o = NOUN[nid]; if (!v || !o) return null; const go = o.c === 'P';
    const r = go ? (o.art === 'die' ? 'zur ' : 'zum ') + o.n : acc(o), f = b === 'schluessel' ? 'for ' : '';
    return { ...v, id, noun: o, d: { ...v.d, r, n: go ? 'nicht ' + r : r + ' nicht' }, e: { ...v.e, r: go ? 'to ' + the(o) : f + the(o) }, sr: go ? aEl(o) : eln(o), i: { inf: v.i.inf, r: go ? IT.PLACE[o.n] : o.it.t } };
  }
  const vpOf = id => id.includes('@') ? nounVp(id) : byId[id];
  const is = o => o.epl ? 'are' : 'is', ist = o => o.dpl ? 'sind' : 'ist', esv = (v, o) => es(v, 'presente', o.spl ? 5 : 2), my = o => (o.art === 'die' || o.dpl ? 'meine ' : 'mein ') + o.n, mi = o => (o.spl ? 'mis ' : 'mi ') + o.es;
  const fits = (o, a) => !!a && (a.c.includes(o.c) || (a.c === 'U' && FULL.has(o.n)));
  const eng = (o, f) => [o.en, ...o.ealt].map(f);
  const NPAT = [
    { id: 'wo', level: 'A1', time: 'now', name: 'Wo ist …?', k: 'OFP', b: o => ({ de: j('wo', ist(o), nom(o)) + '?', en: eng(o, x => j('where', m(is(o)), 'the ' + x) + '?'), es: ['¿' + j('dónde', m(esv('estar', o)), eln(o)) + '?', ...o.alt.map(x => '¿' + j('dónde', /^l?os |^las /.test(x) ? 'están' : 'está', x) + '?')] }) },
    { id: 'adj', level: 'A1', time: 'now', name: 'Etwas beschreiben', k: 'OFP', adj: 1, b: (o, a) => ({ de: j(nom(o), ist(o), a.de) + '.', en: eng(o, x => j('the ' + x, is(o), m(a.en)) + '.'), es: [j(eln(o), esv(a.v, o), m(agree(a.es, o))) + '.'] }) },
    { id: 'adjn', level: 'A1', time: 'now', name: 'Nicht groß, nicht neu', k: 'OFP', adj: 1, b: (o, a) => ({ de: j(nom(o), ist(o), 'nicht', a.de) + '.', en: eng(o, x => j('the ' + x, is(o), 'not', m(a.en)) + '.'), es: [j(eln(o), 'no', esv(a.v, o), m(agree(a.es, o))) + '.'] }) },
    { id: 'mein', level: 'A1', time: 'now', name: 'mein …', k: 'O', adj: 1, b: (o, a) => ({ de: j(my(o), ist(o), a.de) + '.', en: eng(o, x => j(m('my'), x, is(o), a.en) + '.'), es: [j(m(mi(o).split(' ')[0]), o.es, esv(a.v, o), agree(a.es, o)) + '.'] }) },
    { id: 'habe', level: 'A1', time: 'now', name: 'Ich habe ein …', k: 'O', one: 1, b: o => ({ de: j('ich habe', { der: 'einen', die: 'eine', das: 'ein' }[o.art], o.n) + '.', en: eng(o, x => j('I', m('have'), /^[aeiou]/.test(x) ? 'an' : 'a', x) + '.'), es: [j(m('tengo'), o.fem ? 'una' : 'un', o.es) + '.', j('yo tengo', o.fem ? 'una' : 'un', o.es) + '.'] }) },
    { id: 'gehw', level: 'A1', time: 'now', name: 'nah oder weit', k: 'P', near: 1, b: (o, a) => ({ de: j(nom(o), 'ist', a) + '.', en: eng(o, x => (a === 'weit' ? ['far', 'far away', 'a long way'] : ['near', 'close', 'nearby', 'close by']).map(z => j('the ' + x, 'is', m(z)) + '.')).flat(), es: [j(eln(o), m('está'), a === 'weit' ? 'lejos' : 'cerca') + '.'] }) },
    { id: 'komp', level: 'A2', time: 'now', name: 'Vergleichen', k: 'O', adj: 1, two: 1, b: (o, a, q) => ({ de: j(nom(o), ist(o), a.cd, 'als', nom(q)) + '.', en: [j(the(o), is(o), m(a.ce), 'than', the(q)) + '.'], es: [j(eln(o), esv(a.v, o), m('más ' + agree(a.es, o)), 'que', eln(q)) + '.'] }) }
  ];
  const nPat = Object.fromEntries(NPAT.map(p => [p.id, p]));
  /* Kennung „n~muster~wort~eigenschaft~zweites wort“ */
  function makeN(sid) {
    const [, pi, ni, ai, qi] = sid.split('~'), p = nPat[pi], o = NOUN[ni], q = qi && NOUN[qi], a = p && (p.adj ? ADJ[+ai] : p.near ? ['nah', 'weit'][+ai] : 1); if (!p || !o || !a || (p.two && !q)) return null;
    const r = p.b(o, a, q), cap = x => up(x.trim());
    return { id: sid, pat: pi, time: 'now', de: cap(r.de), en: [...new Set(r.en.map(cap))], es: [...new Set(r.es.map(cap))], it: [...new Set(IT.N[pi](o.it, a, q && q.it).map(cap))], words: { it: [o.it.t, IT.ADJ[a.de], q && q.it.t].filter(Boolean).join(', '), en: [o.en, a.en, q && q.en].filter(Boolean).join(', '), es: [eln(o), a.es, q && eln(q)].filter(Boolean).join(', ') } };
  }
  /* Mögliche Nomen-Sätze aus bekannten Wörtern. ns = Wort-Kennungen, adjs = bekannte Eigenschaften (deutsch) */
  function pickN(pi, ns, adjs, rnd = Math.random) {
    const p = nPat[pi], R = a => a[rnd() * a.length | 0], os = ns.map(i => NOUN[i]).filter(o => o && p.k.includes(o.c) && !(p.one && (o.dpl || o.spl || o.epl))); if (!os.length) return null;
    for (let i = 0; i < 30; i++) {
      const o = R(os); if (p.near) { const z = ['nah', 'weit'].filter(x => adjs.has(x)); return z.length ? `n~${pi}~${o.id}~${['nah', 'weit'].indexOf(R(z))}` : null; }
      if (!p.adj) return `n~${pi}~${o.id}~0`;
      const as = ADJ.map((a, k) => k).filter(k => adjs.has(ADJ[k].de) && fits(o, ADJ[k]) && (!p.two || ADJ[k].cd)); if (!as.length) continue; const a = R(as);
      if (!p.two) return `n~${pi}~${o.id}~${a}`; const q = R(os); if (q.n !== o.n && fits(q, ADJ[a])) return `n~${pi}~${o.id}~${a}~${q.id}`;
    }
    return null;
  }
  function nearN(sid, lang, n, rnd) {
    const me = makeN(sid), [, pi, ni, ai, qi] = sid.split('~'), o = NOUN[ni], pool = Object.keys(NOUN).filter(i => NOUN[i].c === o.c), good = new Set(me[lang].map(x => x.replace(/\*/g, ''))), out = [], R = a => a[rnd() * a.length | 0];
    for (let i = 0; i < 300 && out.length < n; i++) {
      const p = i % 3 === 2 ? R(NPAT) : nPat[pi], w = i % 3 === 1 || p.two ? R(pool) : ni, k = p.near ? rnd() * 2 | 0 : p.adj ? (i % 3 === 1 && nPat[pi].adj ? +ai : rnd() * ADJ.length | 0) : 0, x = NOUN[w];
      if (!p.k.includes(x.c) || (p.adj && !fits(x, ADJ[k])) || (p.two && !ADJ[k].cd) || (p.one && (x.dpl || x.spl || x.epl))) continue;
      const id = `n~${p.id}~${w}~${k}` + (p.two ? '~' + (qi && i % 2 ? qi : R(pool)) : ''), z = makeN(id); if (!z || (p.two && id.split('~')[2] === id.split('~')[4])) continue;
      const t = z[lang][0].replace(/\*/g, ''); if (z.de === me.de || good.has(t)) continue; good.add(t); out.push(id);
    }
    return out;
  }

  /* Satz zu einer Kennung „verb.muster.person.zeit“ */
  function make(sid) {
    if (sid.startsWith('n~')) return makeN(sid);
    const [vi, pi, si, ti] = sid.split('.'), v = vpOf(vi), p = patId[pi]; if (!v || !p) return null;
    const s = SUB[v.topic][+si], a = p.t[+ti]; if (!s || !a) return null;
    const r = p.b(v, s, a), cap = x => up(x.trim());
    return { id: sid, pat: pi, time: p.time, de: cap(r.de), en: [...new Set(r.en.map(cap))], es: [...new Set(r.es.map(cap))], it: [...new Set(IT.B[pi](v, s, a).map(cap))],
      words: { it: `${v.i.inf} ${v.i.r}`, en: `${v.e.b} ${v.e.r}`, es: `${v.es.inf} ${v.sr}`, de: `${v.d.r} ${v.d.pre}${v.d.inf}`.trim() } };
  }
  function* ids(lang, pats) {
    for (const p of pats || PAT) for (const v of VP) for (let s = 0; s < 7; s++) {
      const S = SUB[v.topic][s]; if (S.only && !S.only.includes(lang) || p.only && !p.only.includes(S.p)) continue;
      if (p.not0 && S.p === 0) continue;
      for (let t = 0; t < p.t.length; t++) yield `${v.id}.${p.id}.${s}.${t}`;
    }
  }
  /* Zufälliger Satz. maxLevel = höchste Stufe der Verben */
  function pick(lang, pat, maxLevel = 'C2', skip, vps, rnd = Math.random) {
    const p = patId[pat], vs = vps && vps.length ? vps.map(vpOf).filter(Boolean) : VP.filter(v => v.level <= maxLevel), R = n => rnd() * n | 0;
    for (let i = 0; ; i++) {
      const v = vs[R(vs.length)], s = R(7), S = SUB[v.topic][s];
      if (S.only && !S.only.includes(lang) || p.only && !p.only.includes(S.p) || p.not0 && S.p === 0) continue;
      const id = `${v.id}.${pat}.${s}.${R(p.t.length)}`; if (i < 40 && skip && skip.has(id)) continue; return id;
    }
  }
  /* Fast richtige Sätze: andere Person, andere Zeit, anderes Verb */
  function near(sid, lang, n = 3, rnd = Math.random) {
    if (sid.startsWith('n~')) return nearN(sid, lang, n, rnd);
    const [v, p, s, t] = sid.split('.'), me = make(sid), good = new Set(me[lang].map(x => x.replace(/\*/g, ''))), out = [], R = k => rnd() * k | 0, P = patId[p];
    for (let i = 0; out.length < n && i < 200; i++) {
      const k = i % 3, q = k === 1 ? PAT[R(Math.min(PAT.length, PAT.indexOf(P) + 5))] : P;
      const id = [k === 2 ? VP[R(VP.length)].id : v, q.id, k === 0 ? R(7) : s, Math.min(+t, q.t.length - 1)].join('.'), S = SUB[vpOf(id.split('.')[0]).topic][+id.split('.')[2]];
      if (S.only && !S.only.includes(lang) || q.only && !q.only.includes(S.p) || q.not0 && S.p === 0) continue;
      const x = make(id), z = x[lang][0].replace(/\*/g, ''); if (x.de === me.de || good.has(z)) continue; good.add(z); out.push(id);
    }
    return out;
  }
  const api = { part, ger, impS, vp: vpOf, nouns, NOUN, NPAT, ADJ, VN, pickN, VP, PAT, SUB, make, ids, pick, near, third, pat: id => patId[id] || nPat[id] };
  root.SAETZE = api;
})(typeof window !== 'undefined' ? window : globalThis);
