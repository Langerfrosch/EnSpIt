/* Kleine Grammatik-Happen für den Einstieg. Aufbau wie grammatik-es.js */
(function (root) {
  const G = root.GRAMMAR, mk = lang => (id, level, title, when, body, ex, qs) => G.push({ id, lang, level, title, when, body, ex, qs }), es = mk('es'), en = mk('en');

  es('es-pronombres', 'A1', 'Ich, du, er, sie', 'Wenn du sagst, wer etwas tut. Im Spanischen lässt man diese Wörter meistens weg.',
    `<ul><li><b>yo</b> ich, <b>tú</b> du, <b>él / ella</b> er / sie</li><li><b>nosotros</b> wir, <b>vosotros</b> ihr, <b>ellos / ellas</b> sie</li><li><b>usted / ustedes</b> = Sie (höflich), mit der Verbform von él / ellos.</li><li>Man benutzt sie nur zur Betonung: <b>Yo</b> pago = <i>Ich</i> zahle.</li></ul>`,
    [['Soy Ana.', 'Ich bin Ana.'], ['Yo soy Ana y él es Pablo.', 'Ich bin Ana und er ist Pablo.']], `
___ soy Ana.|Yo|Tú|Ella|ich = yo.
¿___ eres Pablo?|Tú|Yo|Él|du = tú.
Marta y yo: ___ hablamos español.|nosotros|ellos|vosotros|Marta und ich = wir.
Pedro es alemán. ___ vive en Berlín.|Él|Ella|Tú|Pedro = er.
Ana y Marta: ___ son amigas.|ellas|ellos|nosotras|Nur Frauen: ellas.`);
  es('es-plural', 'A1', 'Mehrzahl', 'Wenn es um mehr als eine Sache geht. Auch Artikel und Adjektiv werden Mehrzahl.',
    `<ul><li>Endet das Wort auf einen Vokal: <b>+ s</b>. casa → casa<b>s</b></li><li>Endet es auf einen Konsonanten: <b>+ es</b>. hotel → hotel<b>es</b></li><li>-z wird zu -ces: lápi<b>z</b> → lápi<b>ces</b></li><li>el → <b>los</b>, la → <b>las</b></li></ul>`,
    [['las casas grandes', 'die großen Häuser']], `
una casa, dos ___|casas|casaes|casa|Vokal am Ende: + s.
un hotel, dos ___|hoteles|hotels|hotel|Konsonant am Ende: + es.
el libro, ___ libros|los|las|el|el wird zu los.
Las mesas son ___.|pequeñas|pequeña|pequeños|Adjektiv passt zu las mesas.
un lápiz, dos ___|lápices|lápizes|lápizs|-z wird zu -ces.`);
  es('es-preguntas', 'A1', 'Fragewörter', 'Wenn du mehr als Ja oder Nein hören willst.',
    `<ul><li><b>¿qué?</b> was, <b>¿quién?</b> wer, <b>¿dónde?</b> wo</li><li><b>¿cuándo?</b> wann, <b>¿cómo?</b> wie, <b>¿por qué?</b> warum</li><li><b>¿cuánto?</b> wie viel, <b>¿cuál?</b> welcher</li></ul><p>Das Verb kommt direkt nach dem Fragewort: ¿Dónde <b>vives</b>?</p>`,
    [['¿Dónde está el baño?', 'Wo ist das Badezimmer?']], `
¿___ está la estación?|Dónde|Quién|Cuándo|wo = dónde.
¿___ es usted?|Quién|Dónde|Cuánto|wer = quién.
¿___ cuesta el libro?|Cuánto|Cuándo|Quién|wie viel = cuánto.
¿___ llega el tren?|Cuándo|Quién|Cuál|wann = cuándo.
¿___ te llamas?|Cómo|Qué|Dónde|„Wie heißt du?“ = ¿Cómo te llamas?`);
  es('es-posesivos', 'A1', 'mein, dein, sein', 'Wenn du sagst, wem etwas gehört.',
    `<ul><li><b>mi</b> mein, <b>tu</b> dein, <b>su</b> sein / ihr / Ihr</li><li><b>nuestro/-a</b> unser, <b>vuestro/-a</b> euer</li><li>Mehrzahl + s: <b>mis</b> libros, <b>tus</b> llaves</li><li>mi, tu, su sind für männlich und weiblich gleich.</li></ul>`,
    [['Mi casa es tu casa.', 'Mein Haus ist dein Haus.']], `
___ madre trabaja mucho. (meine)|Mi|Mis|Me|Einzahl: mi.
¿Dónde están ___ llaves? (meine)|mis|mi|mía|Mehrzahl: mis.
¿Es ___ coche? (dein)|tu|tú|tus|dein = tu, ohne Akzent.
Ana vive con ___ hermano.|su|sus|suya|ihr Bruder: su.
___ casa es pequeña. (unser)|Nuestra|Nuestro|Nosotros|la casa ist weiblich: nuestra.`);
  es('es-lugar', 'A1', 'Wo ist es? Ortsangaben', 'Wenn du beschreibst, wo sich etwas befindet. Immer mit estar.',
    `<ul><li><b>en</b> in, an, auf: en la mesa</li><li><b>encima de</b> auf, <b>debajo de</b> unter</li><li><b>delante de</b> vor, <b>detrás de</b> hinter</li><li><b>al lado de</b> neben, <b>entre</b> zwischen</li><li><b>a</b> = wohin, <b>en</b> = wo. a + el wird <b>al</b>, de + el wird <b>del</b>.</li></ul>`,
    [['El gato está debajo de la mesa.', 'Die Katze ist unter dem Tisch.']], `
El libro está ___ la mesa.|en|a|de|Wo? = en.
Voy ___ cine.|al|en el|a el|Wohin? a + el = al.
El banco está al lado ___ hotel.|del|de el|al|de + el = del.
El perro está debajo ___ la cama.|de|a|en|debajo immer mit de.
La farmacia ___ cerca.|está|es|hay|Ort: estar.`);
  es('es-muy', 'A1', 'muy oder mucho?', 'muy = sehr, vor Adjektiven. mucho = viel, vor Nomen oder nach Verben.',
    `<ul><li><b>muy</b> + Adjektiv: muy grande</li><li>Verb + <b>mucho</b>: trabajo mucho</li><li><b>mucho/-a/-os/-as</b> + Nomen: muchas casas</li></ul>`,
    [['Trabajo mucho y estoy muy cansado.', 'Ich arbeite viel und bin sehr müde.']], `
La casa es ___ grande.|muy|mucho|mucha|Vor Adjektiv: muy.
Pablo trabaja ___.|mucho|muy|mucha|Nach dem Verb: mucho.
Tengo ___ amigos.|muchos|muy|mucho|Vor Nomen, männliche Mehrzahl: muchos.
Bebo ___ agua.|mucha|muy|muchos|agua ist weiblich: mucha.`);
  es('es-demostr', 'A2', 'dieser, jener', 'Wenn du auf etwas zeigst. Die Entfernung entscheidet.',
    `<ul><li>Hier bei mir: <b>este, esta, estos, estas</b></li><li>Dort bei dir: <b>ese, esa, esos, esas</b></li><li>Weit weg: <b>aquel, aquella, aquellos, aquellas</b></li><li>Ohne Nomen: <b>esto, eso</b> = das hier, das da</li></ul>`,
    [['Esta mesa es nueva.', 'Dieser Tisch ist neu.']], `
___ libro es bueno. (hier)|Este|Esta|Esto|el libro: este.
___ casa es grande. (hier)|Esta|Este|Estas|la casa: esta.
___ zapatos son caros. (dort)|Esos|Ese|Esas|los zapatos: esos.
¿Qué es ___?|esto|este|esta|Ohne Nomen: esto.`);
  es('es-comparar', 'A2', 'Vergleichen', 'Größer als, so groß wie, am größten.',
    `<ul><li><b>más</b> caro <b>que</b> = teurer als; <b>menos</b> caro <b>que</b> = weniger teuer als</li><li><b>tan</b> grande <b>como</b> = so groß wie</li><li><b>el más</b> grande = der größte</li><li>Ausnahmen: bueno → <b>mejor</b>, malo → <b>peor</b>, mayor = älter, menor = jünger</li></ul>`,
    [['La mesa es más cara que la silla.', 'Der Tisch ist teurer als der Stuhl.']], `
Madrid es más grande ___ Sevilla.|que|como|de|más … que.
Ana es tan alta ___ yo.|como|que|de|tan … como.
Este vino es ___ que ese. (besser)|mejor|más bueno|bien|bueno → mejor.
Es la casa ___ cara de la calle.|más|muy|mucho|die teuerste = la más cara.`);
  es('es-saber', 'A2', 'saber oder conocer?', 'Beides heißt „kennen/wissen“. saber = Wissen und Können. conocer = Menschen und Orte kennen.',
    `<ul><li><b>saber</b>: Sé la respuesta. Sé nadar (= ich kann schwimmen).</li><li><b>conocer</b>: Conozco Madrid. Conozco <b>a</b> Ana (bei Personen mit a).</li><li>Im Indefinido: conocí a Ana = ich lernte Ana kennen.</li></ul>`,
    [['No sé dónde está.', 'Ich weiß nicht, wo es ist.']], `
No ___ la respuesta.|sé|conozco|puedo|Wissen: saber.
¿___ a mi hermano?|Conoces|Sabes|Puedes|Person kennen: conocer.
Mi hija ___ nadar.|sabe|conoce|es|Gelernte Fähigkeit: saber.
___ muy bien esta ciudad.|Conozco|Sé|Soy|Ort kennen: conocer.`);
  es('es-tampoco', 'A2', 'auch, auch nicht, nie, niemand', 'Beim Zustimmen und Verneinen. Im Spanischen verneint man doppelt.',
    `<ul><li><b>también</b> auch, <b>tampoco</b> auch nicht</li><li><b>nunca</b> nie, <b>nadie</b> niemand, <b>nada</b> nichts, <b>ningún/ninguna</b> kein</li><li>Nach dem Verb braucht es vorn ein <b>no</b>: <b>No</b> veo <b>nada</b>. Davor nicht: <b>Nadie</b> viene.</li></ul>`,
    [['No hay nadie.', 'Es ist niemand da.']], `
No como carne. – Yo ___.|tampoco|también|nada|Auch nicht: tampoco.
No veo ___.|nada|algo|nunca nada no|Ich sehe nichts: no … nada.
___ bebo alcohol.|Nunca|Nada|Nadie|nie = nunca.
No viene ___.|nadie|nada|alguien|niemand = nadie.`);
  es('es-tiempo', 'B1', 'seit, vor, schon so lange', 'Für Zeitangaben, die Deutschen schwerfallen: seit und vor.',
    `<ul><li><b>desde</b> + Zeitpunkt: desde 2020, desde ayer</li><li><b>desde hace</b> + Zeitraum: desde hace dos años = seit zwei Jahren</li><li><b>hace</b> + Zeitraum + Indefinido = vor: hace dos años</li><li>Beim „seit“ steht die Gegenwart: <b>Vivo</b> aquí desde hace dos años.</li></ul>`,
    [['Trabajo aquí desde hace tres años.', 'Ich arbeite seit drei Jahren hier.']], `
Vivo aquí ___ 2019.|desde|desde hace|hace|Zeitpunkt: desde.
Trabajo aquí ___ dos años. (seit)|desde hace|desde|hasta|Zeitraum: desde hace.
Llegué ___ una semana. (vor)|hace|desde|antes|vor + Zeitraum: hace.
___ en Berlín desde hace un año.|Vivo|Viví|He vivido ayer|seit: Gegenwart.`);

  en('en-pronouns', 'A1', 'Ich, du, er, sie', 'Wenn du sagst, wer etwas tut. Im Englischen darfst du diese Wörter nie weglassen.',
    `<ul><li><b>I</b> ich (immer groß), <b>you</b> du, ihr, Sie</li><li><b>he</b> er, <b>she</b> sie, <b>it</b> es (Dinge und Tiere)</li><li><b>we</b> wir, <b>they</b> sie (mehrere)</li><li>Dinge haben kein Geschlecht: Der Tisch = <b>it</b>.</li></ul>`,
    [['She is my sister.', 'Sie ist meine Schwester.'], ['It is new.', 'Er/Sie/Es ist neu.']], `
Pablo is here. ___ is my friend.|He|She|It|Pablo = er.
The table is old. ___ is brown.|It|He|She|Dinge: it.
Ana and I: ___ are friends.|we|they|you|Ana und ich = wir.
My parents are nice. ___ live in Berlin.|They|We|She|mehrere = they.
Anna is a teacher. ___ works a lot.|She|He|It|Anna = she.`);
  en('en-plural', 'A1', 'Mehrzahl', 'Wenn es um mehr als eine Sache geht.',
    `<ul><li>Fast immer <b>+ s</b>: car → cars</li><li>Nach s, sh, ch, x: <b>+ es</b>: box → boxes</li><li>Konsonant + y → <b>ies</b>: city → cities</li><li>Unregelmäßig: man → <b>men</b>, woman → <b>women</b>, child → <b>children</b>, foot → <b>feet</b></li></ul>`,
    [['two children', 'zwei Kinder']], `
one car, two ___|cars|cares|car|+ s.
one box, two ___|boxes|boxs|boxies|Nach x: + es.
one city, three ___|cities|citys|cityes|y wird zu ies.
one child, two ___|children|childs|childrens|Unregelmäßig.
one woman, two ___|women|womans|womens|Unregelmäßig.`);
  en('en-question', 'A1', 'Fragewörter', 'Wenn du mehr als Ja oder Nein hören willst.',
    `<ul><li><b>what</b> was, <b>who</b> wer, <b>where</b> wo</li><li><b>when</b> wann, <b>how</b> wie, <b>why</b> warum</li><li><b>which</b> welcher, <b>how much</b> wie viel, <b>how many</b> wie viele</li></ul><p>Achtung: <b>who</b> = wer, <b>where</b> = wo. Reihenfolge: Fragewort + do/does + Person + Verb: Where <b>do you live</b>?</p>`,
    [['Where do you live?', 'Wo wohnst du?']], `
___ is the station?|Where|Who|When|wo = where.
___ is that man?|Who|Where|How|wer = who.
___ does the train leave?|When|Who|Which|wann = when.
Where ___ you live?|do|does|are|Frage mit do.
___ does it cost?|How much|How many|How long is|Preis: how much.`);
  en('en-possess', 'A1', 'mein, dein, sein', 'Wenn du sagst, wem etwas gehört.',
    `<ul><li><b>my</b> mein, <b>your</b> dein / euer, <b>his</b> sein, <b>her</b> ihr, <b>its</b> (Dinge)</li><li><b>our</b> unser, <b>their</b> ihr (mehrere)</li><li>Bei Namen <b>'s</b>: Ana<b>'s</b> car = Anas Auto</li></ul>`,
    [['This is my brother.', 'Das ist mein Bruder.']], `
Pablo loves ___ dog.|his|her|him|Pablo: his.
Ana calls ___ mother.|her|his|she|Ana: her.
We live with ___ parents.|our|us|we|unser = our.
My parents sold ___ house.|their|there|they|ihr (mehrere) = their.
That is ___ car.|Ana's|Anas|of Ana|Besitz bei Namen: 's.`);
  en('en-prep', 'A1', 'in, on, at', 'Für Ort und Zeit. Vom Großen zum Kleinen: in, on, at.',
    `<ul><li>Zeit: <b>in</b> May, <b>in</b> 2020 · <b>on</b> Monday · <b>at</b> six o'clock</li><li>Ort: <b>in</b> the room · <b>on</b> the table · <b>at</b> the station</li><li><b>to</b> = wohin: I go <b>to</b> work. Aber: go home (ohne to).</li></ul>`,
    [['The book is on the table.', 'Das Buch liegt auf dem Tisch.']], `
The course starts ___ Monday.|on|in|at|Tag: on.
I get up ___ seven o'clock.|at|on|in|Uhrzeit: at.
My birthday is ___ June.|in|on|at|Monat: in.
The keys are ___ the table.|on|in|at|auf = on.
We go ___ the cinema.|to|at|in|Wohin? = to.`);
  en('en-thereis', 'A1', 'there is, there are', 'Für „es gibt“ und „da ist“.',
    `<ul><li><b>there is</b> + Einzahl: There is a bank.</li><li><b>there are</b> + Mehrzahl: There are two banks.</li><li>Frage: <b>Is there</b> a hotel here? Verneint: There <b>isn't</b> any milk.</li></ul>`,
    [['Is there a pharmacy here?', 'Gibt es hier eine Apotheke?']], `
There ___ a cat in the garden.|is|are|have|Einzahl: is.
There ___ three books on the table.|are|is|has|Mehrzahl: are.
___ there a bank near here?|Is|Are|Has|Frage, Einzahl.
There ___ many people here.|are|is|be|people ist Mehrzahl.`);
  en('en-thisthat', 'A2', 'this, that, these, those', 'Wenn du auf etwas zeigst: hier oder dort, eins oder mehrere.',
    `<ul><li>Hier: <b>this</b> (eins), <b>these</b> (mehrere)</li><li>Dort: <b>that</b> (eins), <b>those</b> (mehrere)</li></ul>`,
    [['These shoes are new.', 'Diese Schuhe sind neu.']], `
___ book here is good.|This|These|Those|Hier, eins: this.
___ shoes here are mine.|These|This|That|Hier, mehrere: these.
Look at ___ mountains over there.|those|this|these|Dort, mehrere: those.
What is ___ over there?|that|these|those|Dort, eins: that.`);
  en('en-object', 'A2', 'mich, dich, ihn', 'Wenn die Person nicht handelt, sondern etwas mit ihr geschieht. Auch nach Präpositionen.',
    `<p>I → <b>me</b>, you → <b>you</b>, he → <b>him</b>, she → <b>her</b>, it → <b>it</b>, we → <b>us</b>, they → <b>them</b></p><p>mir und mich sind im Englischen gleich: <b>me</b>.</p>`,
    [['Can you help me?', 'Kannst du mir helfen?']], `
I know Pablo. I like ___.|him|he|his|ihn = him.
Can you help ___?|me|I|my|mir = me.
My parents are here. Do you see ___?|them|they|their|sie (mehrere) = them.
Ana is ill. I'm calling ___.|her|she|hers|sie = her.
Come with ___!|us|we|our|Nach Präposition: us.`);
  en('en-adverb', 'B1', 'Adjektiv oder Adverb?', 'Adjektiv beschreibt eine Sache, Adverb beschreibt, wie man etwas tut.',
    `<ul><li>Adverb = Adjektiv + <b>-ly</b>: slow → slow<b>ly</b>, easy → eas<b>ily</b></li><li>Unregelmäßig: good → <b>well</b>, fast → <b>fast</b>, hard → <b>hard</b></li><li>Nach be, feel, look, taste, smell steht das Adjektiv: It tastes <b>good</b>.</li><li>hardly = kaum (nicht: hart)</li></ul>`,
    [['She speaks slowly.', 'Sie spricht langsam.']], `
He drives very ___.|carefully|careful|carefuly|Wie fährt er? Adverb.
She speaks English ___.|well|good|goodly|good → well.
The soup tastes ___.|good|well|goodly|Nach taste: Adjektiv.
He works ___.|hard|hardly|hardy|hart = hard; hardly = kaum.`);
  en('en-tooenough', 'B1', 'too und enough', 'Für „zu viel“ und „genug“.',
    `<ul><li><b>too</b> vor dem Adjektiv: too big = zu groß</li><li><b>enough</b> nach dem Adjektiv: big enough, aber vor dem Nomen: enough money</li><li>too <b>much</b> (nicht zählbar), too <b>many</b> (zählbar)</li></ul>`,
    [['It is too expensive.', 'Es ist zu teuer.']], `
This bag is ___ heavy.|too|enough|too much|zu schwer = too heavy.
He isn't old ___.|enough|too|many|enough nach dem Adjektiv.
We don't have ___ time.|enough|too|enough of the|enough vor dem Nomen.
There are too ___ people.|many|much|lot|Zählbar: many.`);
})(typeof window !== 'undefined' ? window : globalThis);
