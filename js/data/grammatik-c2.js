/* Grammatik-Ausbau B2 bis C2. Aufbau wie grammatik-es.js */
(function (root) {
  const G = root.GRAMMAR, mk = lang => (id, level, title, when, body, ex, qs) => G.push({ id, lang, level, title, when, body, ex, qs }), es = mk('es'), en = mk('en');

  es('es-relativ', 'B2', 'Relativpronomen: que, quien, cuyo', 'Wenn du zwei Aussagen über dieselbe Person oder Sache verbindest.',
    `<ul><li><b>que</b> geht fast immer: el libro <b>que</b> leo.</li><li>Nach Präposition: <b>el que / la que</b> oder bei Personen <b>quien</b>: la mujer con <b>quien</b> hablo.</li><li><b>lo que</b> = das, was. <b>donde</b> = wo.</li><li><b>cuyo/-a</b> = dessen, deren. Es richtet sich nach dem Besitz, nicht nach dem Besitzer.</li></ul>`,
    [['El hombre cuya hija vive aquí.', 'Der Mann, dessen Tochter hier wohnt.']], `
La casa en ___ vivo es vieja.|la que|que la|cuya|Präposition + Artikel + que.
No entiendo ___ dices.|lo que|que|el que|„Das, was“ = lo que.
El autor ___ libros leí vive aquí.|cuyos|cuyo|de quien|cuyo passt sich an libros an: Mehrzahl.
La chica con ___ sales es mi prima.|quien|cual|cuya|Person nach Präposition: quien.`);
  es('es-verbprep', 'B2', 'Verben mit fester Präposition', 'Viele Verben verlangen eine bestimmte Präposition, oft eine andere als im Deutschen.',
    `<ul><li><b>a</b>: acostumbrarse a, negarse a, atreverse a</li><li><b>de</b>: acordarse de, enamorarse de, quejarse de, depender de</li><li><b>en</b>: pensar en, confiar en, insistir en, fijarse en</li><li><b>con</b>: soñar con, contar con, casarse con</li></ul>`,
    [['Sueño contigo.', 'Ich träume von dir.']], `
Anoche soñé ___ mi abuela.|con|de|en|soñar con, nicht de.
Pienso mucho ___ ti.|en|a|de|pensar en = denken an.
Todo depende ___ tiempo.|del|en el|al|depender de.
Se negó ___ firmar.|a|de|en|negarse a.
¿Te acuerdas ___ mí?|de|en|a|acordarse de.`);
  es('es-impersubj', 'C1', 'Zeitenfolge im Subjuntivo', 'Wenn der Hauptsatz in der Vergangenheit oder im Konditional steht, rückt auch der Subjuntivo zurück.',
    `<ul><li>Quiero que <b>vengas</b>. → Quería que <b>vinieras</b>.</li><li>Me gustaría que <b>vinieras</b>.</li><li>No creo que <b>haya venido</b>. → No creía que <b>hubiera venido</b>.</li></ul><p>Bildung: ellos-Form des Indefinido ohne -ron, dann -ra: hicieron → hicie<b>ra</b>.</p>`,
    [['Me pidió que lo hiciera.', 'Er bat mich, es zu tun.']], `
Quería que tú ___ conmigo.|vinieras|vengas|venías|Hauptsatz Vergangenheit: Subjuntivo Imperfecto.
Me gustaría que me ___.|ayudaras|ayudes|ayudarías|Nach Konditional: Subjuntivo Imperfecto.
No creo que ya ___ llegado.|haya|hubiera sido|ha|Gegenwart + Abgeschlossenes: haya + Partizip.
Le dije que lo ___ antes del lunes.|hiciera|haga|hará|Aufforderung in der Vergangenheit: hiciera.
Era necesario que todos ___.|firmaran|firmen|firmaban|Bewertung in der Vergangenheit: Subjuntivo Imperfecto.`);
  es('es-konnektoren', 'C1', 'Konnektoren mit Indikativ oder Subjuntivo', 'Beim Verbinden von Gedanken entscheidet der Konnektor über den Modus.',
    `<ul><li>Immer Subjuntivo: <b>a menos que, con tal de que, sin que, antes de que, para que, en caso de que, de ahí que</b>.</li><li>Indikativ: <b>ya que, puesto que, dado que, así que</b>.</li><li>Beides: <b>aunque, mientras, de manera que</b>. Tatsache = Indikativ, Möglichkeit = Subjuntivo.</li></ul>`,
    [['Iré a menos que llueva.', 'Ich gehe, es sei denn, es regnet.']], `
Iré, a menos que ___.|llueva|llueve|lloverá|a menos que: Subjuntivo.
Dado que no ___ tiempo, lo dejamos.|tenemos|tengamos|tuviéramos|dado que nennt eine Tatsache: Indikativ.
Salió sin que nadie lo ___.|viera|vio|veía|sin que: Subjuntivo, hier Vergangenheit.
Te lo presto con tal de que me lo ___.|devuelvas|devuelves|devolverás|con tal de que: Subjuntivo.
Está enfermo, de ahí que no ___.|venga|viene|vendrá|de ahí que: Subjuntivo.`);
  es('es-vermutung', 'C1', 'Vermuten mit Futur und Konditional', 'Für „wohl“ und „wahrscheinlich“, ohne probablemente zu sagen.',
    `<ul><li>Vermutung über jetzt: <b>Serán</b> las tres. = Es ist wohl drei.</li><li>Über eben Geschehenes: <b>Habrá salido</b>. = Er ist wohl weggegangen.</li><li>Über früher: <b>Serían</b> las tres. = Es war wohl drei.</li></ul>`,
    [['¿Dónde estará Ana?', 'Wo Ana wohl ist?']], `
No contesta. ___ durmiendo.|Estará|Está siendo|Estuviera|Vermutung über jetzt: Futur.
Cuando llegó, ___ las dos, más o menos.|serían|serán|sean|Vermutung über früher: Konditional.
No está el coche: ya se ___ ido.|habrá|había de|haya|Wohl schon passiert: Futuro perfecto.
¿Quién ___ a estas horas?|será|sería ayer|sea|„Wer das wohl ist?“: Futur.`);
  es('es-stil', 'C2', 'Formeller Stil: lo, Gerundium, Infinitiv', 'Für Berichte, Verträge und gehobene Texte.',
    `<ul><li><b>lo</b> + Adjektiv: <b>lo importante</b> = das Wichtige. <b>lo</b> difícil <b>que</b> es = wie schwierig es ist.</li><li><b>al</b> + Infinitiv = beim/als: <b>Al llegar</b>, vio la carta.</li><li><b>de haber</b> + Partizip = wenn … hätte: <b>De haberlo sabido</b>, no habría venido.</li><li><b>por</b> + Infinitiv = weil; <b>tras</b> + Infinitiv = nachdem.</li></ul>`,
    [['De haberlo sabido, te habría avisado.', 'Hätte ich es gewusst, hätte ich dir Bescheid gesagt.']], `
___ entrar, saludó a todos.|Al|En el|Por el|al + Infinitiv = beim Hereinkommen.
___ haberlo sabido, no habría ido.|De|Al|Con|de haber + Partizip ersetzt einen si-Satz.
No sabes ___ difícil que es.|lo|el|qué|lo + Adjektiv + que = wie.
Lo multaron ___ conducir demasiado rápido.|por|para|al|Grund: por + Infinitiv.
___ firmar el contrato, se marchó.|Tras|Sin que|Aunque|tras + Infinitiv = nachdem.`);
  es('es-serestar2', 'C2', 'ser und estar: Bedeutung kippt', 'Manche Adjektive ändern mit ser oder estar ihre Bedeutung.',
    `<table><tr><th></th><th>ser</th><th>estar</th></tr><tr><td>listo</td><td>schlau</td><td>fertig</td></tr><tr><td>rico</td><td>reich</td><td>lecker</td></tr><tr><td>malo</td><td>schlecht, böse</td><td>krank</td></tr><tr><td>verde</td><td>grün</td><td>unreif</td></tr><tr><td>atento</td><td>aufmerksam, höflich</td><td>konzentriert</td></tr><tr><td>vivo</td><td>aufgeweckt</td><td>am Leben</td></tr></table><p>Veranstaltungen finden mit <b>ser</b> statt: La fiesta <b>es</b> en mi casa.</p>`,
    [['La sopa está muy rica.', 'Die Suppe ist sehr lecker.']], `
¿Ya ___ lista para salir?|estás|eres|seas|fertig: estar listo.
Mi hija saca buenas notas, ___ muy lista.|es|está|esté|schlau: ser listo.
La reunión ___ en la sala dos.|es|está|hay|Veranstaltung: ser.
No comas ese plátano, ___ verde.|está|es|sea|unreif: estar verde.
El niño tiene fiebre, ___ malo.|está|es|hay|krank: estar malo.`);

  en('en-phrasal', 'B2', 'Phrasal Verbs richtig trennen', 'Im gesprochenen Englisch sind sie häufiger als die „feinen“ Verben.',
    `<ul><li>Trennbar: turn <b>the light</b> off = turn off the light.</li><li>Ein Pronomen steht immer in der Mitte: turn <b>it</b> off.</li><li>Nicht trennbar: look after, run into, get over: I look after <b>him</b>.</li><li>Dreiteilig, nie trennbar: put up with, look forward to, run out of.</li></ul>`,
    [['Turn it off, please.', 'Mach es bitte aus.']], `
The music is loud. Please turn ___.|it down|down it|down|Pronomen steht in der Mitte.
I can't put up ___ this noise.|with|on|off|put up with = ertragen.
Who looks ___ the children?|after|for them|out them|look after = sich kümmern um.
I ran ___ an old friend yesterday.|into|over him|onto|run into = zufällig treffen.
He turned ___ the offer.|down|off|out|turn down = ablehnen.`);
  en('en-modalperf', 'C1', 'Modalverben in der Vergangenheit', 'Für Vorwürfe, Vermutungen und verpasste Möglichkeiten: should have, must have, could have.',
    `<ul><li><b>should have</b> done = hätte tun sollen</li><li><b>must have</b> done = muss getan haben (sicher)</li><li><b>can't have</b> done = kann nicht getan haben</li><li><b>might have</b> done = hat vielleicht getan</li><li><b>needn't have</b> done = hätte nicht tun müssen</li></ul>`,
    [['You should have told me.', 'Du hättest es mir sagen sollen.']], `
I'm sorry, I ___ called you.|should have|must|should|Vorwurf: should have + 3. Form.
The street is wet. It ___ rained.|must have|should have|can have|Sichere Vermutung: must have.
He ___ done it, he was with me.|can't have|mustn't have|shouldn't|Unmöglich: can't have.
She ___ missed the bus, I'm not sure.|might have|must to have|can|Vielleicht: might have.
You ___ brought food, we had enough.|needn't have|mustn't have|can't have|Unnötig gewesen: needn't have.`);
  en('en-mixed', 'C1', 'Gemischte Bedingungssätze', 'Wenn eine frühere Bedingung die Gegenwart beeinflusst, oder umgekehrt.',
    `<ul><li>Früher → heute: If I <b>had studied</b> medicine, I <b>would be</b> a doctor now.</li><li>Immer → früher: If I <b>were</b> braver, I <b>would have said</b> something.</li><li>Andere Einleitungen: <b>unless, provided that, as long as, otherwise, but for</b>.</li></ul>`,
    [['If I had slept, I wouldn’t be tired now.', 'Wenn ich geschlafen hätte, wäre ich jetzt nicht müde.']], `
If I had saved money, I ___ rich now.|would be|would have been|will be|Früher → heute: would + Grundform.
If he weren't so shy, he ___ asked her yesterday.|would have|will have|had|Dauerzustand → früher: would have + 3. Form.
___ you hurry, we'll miss the train.|Unless|If|Provided|unless = wenn nicht.
But ___ your help, I would have failed.|for|of|with|but for = ohne.
You can go ___ you are back by ten.|as long as|unless|otherwise|as long as = sofern.`);
  en('en-participle', 'C1', 'Partizipialsätze', 'Um Nebensätze zu kürzen, besonders in Berichten und Erzählungen.',
    `<ul><li>Gleichzeitig: <b>Walking</b> home, I met Tom.</li><li>Vorher: <b>Having finished</b> the work, we left.</li><li>Passiv: <b>Built</b> in 1900, the bridge is still safe.</li><li>Das Subjekt muss in beiden Teilen dasselbe sein.</li></ul>`,
    [['Having read the contract, she signed it.', 'Nachdem sie den Vertrag gelesen hatte, unterschrieb sie ihn.']], `
___ the report, he went home.|Having finished|Finish|Having finish|Vorher geschehen: Having + 3. Form.
___ in steel, the pipe is very strong.|Made|Making|Having made|Passiv: 3. Form.
___ down the street, I saw an accident.|Walking|Walked|Having walk|Gleichzeitig: -ing.
Not ___ what to say, she smiled.|knowing|known|know|Verneint: not + -ing.`);
  en('en-cleft', 'C2', 'Spaltsätze und Hervorhebung', 'Um genau das zu betonen, worauf es ankommt.',
    `<ul><li><b>It was</b> in Madrid <b>that</b> we met.</li><li><b>What</b> bothers me <b>is</b> the noise.</li><li><b>All</b> I want <b>is</b> peace.</li><li>do zur Betonung: I <b>do</b> like it.</li><li><b>Not until</b> midnight <b>did</b> he call.</li><li><b>So</b> tired <b>was</b> he <b>that</b> he fell asleep.</li></ul>`,
    [['What matters is the result.', 'Was zählt, ist das Ergebnis.']], `
It was yesterday ___ I noticed.|that|what|when that|It was … that.
___ I need is more time.|What|That|Which|What-Satz = das, was.
Not until later ___ the truth.|did I learn|I learned|I did learn|Not until vorn: Inversion mit did.
I ___ understand you, believe me!|do|am|did to|Betonung mit do.
Only then ___ it.|did she see|she saw|she did see|Only then vorn: Inversion.`);
  en('en-register', 'C2', 'Register: förmlich oder locker', 'Damit deine Sprache zur Situation passt, vom Chat bis zum Vertrag.',
    `<table><tr><th>locker</th><th>förmlich</th></tr><tr><td>get</td><td>obtain, receive</td></tr><tr><td>ask for</td><td>request</td></tr><tr><td>buy</td><td>purchase</td></tr><tr><td>find out</td><td>ascertain</td></tr><tr><td>sorry</td><td>we regret</td></tr><tr><td>about</td><td>regarding</td></tr><tr><td>a lot of</td><td>a great deal of</td></tr></table><p>Förmlich: keine Kurzformen, mehr Passiv, vorsichtige Aussagen (it would appear that …).</p>`,
    [['We regret to inform you that …', 'Wir bedauern, Ihnen mitteilen zu müssen, dass …']], `
Förmlich: We ___ to inform you that the event is cancelled.|regret|are sorry guys|feel bad|regret to = förmliches Bedauern.
Förmlich: Please ___ us of any changes.|notify|tell about|let know|notify someone of something.
Förmlich: I am writing ___ your invoice.|regarding|about of|on about|regarding = bezüglich.
Locker: Can you ___ me a hand?|give|provide|furnish|give someone a hand = helfen.
Förmlich: Should you ___ further information, please contact us.|require|wanna have|be needing of|require statt need.`);
})(typeof window !== 'undefined' ? window : globalThis);
