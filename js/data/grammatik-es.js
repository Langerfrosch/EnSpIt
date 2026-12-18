/* Spanische Grammatik.
   qs-Zeile: Satz mit ___|richtig|falsch|falsch|Erklärung */
(function (root) {
  const G = root.GRAMMAR = root.GRAMMAR || [];
  const g = (id, level, title, when, body, ex, qs) => G.push({ id, lang: 'es', level, title, when, body, ex, qs });

  g('es-artikel', 'A1', 'Artikel & Geschlecht', 'Immer, wenn ein Nomen im Satz steht. Es gibt nur männlich und weiblich.',
    `<p><b>el / un</b> männlich, <b>la / una</b> weiblich. Mehrzahl: <b>los / las</b>.</p><ul><li>Endung <b>-o</b> ist meist männlich, <b>-a, -ción, -dad</b> meist weiblich.</li><li>Ausnahmen: el día, el problema, la mano, la foto.</li><li>Adjektive passen sich an: la casa blanc<b>a</b>, los coches roj<b>os</b>.</li></ul>`,
    [['la casa blanca', 'das weiße Haus'], ['los libros nuevos', 'die neuen Bücher']], `
___ problema es grande.|El|La|Una|Wörter auf -ma griechischer Herkunft sind männlich: el problema.
Me duele ___ mano.|la|el|un|La mano ist eine Ausnahme: Endung -o, aber weiblich.
Las casas son ___.|blancas|blancos|blanca|Das Adjektiv richtet sich nach casas: weiblich, Mehrzahl.
___ canción es bonita.|La|El|Los|Wörter auf -ción sind weiblich.
Tengo ___ coche rojo.|un|una|unas|El coche ist männlich, also un.`);
  g('es-presente', 'A1', 'Gegenwart (Presente)', 'Für das, was jetzt gilt oder regelmäßig passiert – oft auch für die nahe Zukunft.',
    `<table><tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr><tr><td>yo</td><td>hablo</td><td>como</td><td>vivo</td></tr><tr><td>tú</td><td>hablas</td><td>comes</td><td>vives</td></tr><tr><td>él/ella</td><td>habla</td><td>come</td><td>vive</td></tr><tr><td>nosotros</td><td>hablamos</td><td>comemos</td><td>vivimos</td></tr><tr><td>vosotros</td><td>habláis</td><td>coméis</td><td>vivís</td></tr><tr><td>ellos</td><td>hablan</td><td>comen</td><td>viven</td></tr></table><p>„Ich“ und „du“ lässt man meist weg: Die Endung verrät die Person.</p>`,
    [['Vivo en Berlín.', 'Ich wohne in Berlin.']], `
Nosotros ___ español.|hablamos|hablan|habláis|nosotros: -amos bei -ar-Verben.
Ella ___ en Madrid.|vive|vivo|vives|él/ella: -e bei -ir-Verben.
Yo ___ pan.|como|come|comes|yo: immer -o.
¿Tú ___ inglés?|hablas|habla|hablo|tú: -as bei -ar-Verben.
Ellos ___ carne.|comen|come|comemos|ellos: -en bei -er-Verben.`);
  g('es-serestar', 'A1', 'ser oder estar?', 'ser = was etwas ist (Identität, Herkunft, Eigenschaft). estar = wie oder wo etwas ist (Zustand, Ort).',
    `<ul><li><b>ser</b>: soy, eres, es, somos, sois, son. Beruf, Herkunft, Charakter, Uhrzeit, Material.</li><li><b>estar</b>: estoy, estás, está, estamos, estáis, están. Ort, Gefühl, vorübergehender Zustand, Verlaufsform.</li><li>Manche Wörter wechseln die Bedeutung: <i>es aburrido</i> = er ist langweilig, <i>está aburrido</i> = ihm ist langweilig.</li></ul>`,
    [['Soy de Alemania.', 'Ich komme aus Deutschland.'], ['Estoy cansado.', 'Ich bin müde.']], `
Madrid ___ en España.|está|es|son|Ort: estar.
Mi padre ___ médico.|es|está|estar|Beruf: ser.
Hoy ___ cansada.|estoy|soy|es|Vorübergehender Zustand: estar.
¿Qué hora ___?|es|está|estás|Uhrzeit: ser.
La sopa ___ fría.|está|es|son|Momentaner Zustand der Suppe: estar.
La mesa ___ de madera.|es|está|hay|Material: ser.`);
  g('es-gustar', 'A1', 'gustar – mögen', 'Wenn dir etwas gefällt oder schmeckt. Wörtlich: „Etwas gefällt mir“.',
    `<p><b>me, te, le, nos, os, les</b> + <b>gusta</b> (Einzahl oder Verb) / <b>gustan</b> (Mehrzahl).</p><p>Genauso: encantar, doler, interesar, faltar.</p>`,
    [['Me gusta bailar.', 'Ich tanze gern.'], ['Me gustan los perros.', 'Ich mag Hunde.']], `
Me ___ los gatos.|gustan|gusta|gusto|Los gatos ist Mehrzahl: gustan.
A Pedro ___ gusta el café.|le|lo|se|ihm = le.
Nos ___ viajar.|gusta|gustan|gustamos|Vor einem Verb steht immer gusta.
¿Te ___ la música?|gusta|gustas|gustan|La música ist Einzahl.
Me ___ la cabeza.|duele|duelen|duelo|doler funktioniert wie gustar; la cabeza ist Einzahl.`);
  g('es-hay', 'A1', 'hay oder está?', 'hay = „es gibt“ (unbestimmt). está/están = wo etwas Bestimmtes ist.',
    `<ul><li><b>hay</b> + un/una, Zahl oder nichts: Hay un banco.</li><li><b>está</b> + el/la oder Name: El banco está aquí.</li></ul>`,
    [['¿Hay un hotel por aquí?', 'Gibt es hier ein Hotel?'], ['¿Dónde está el hotel?', 'Wo ist das Hotel?']], `
¿___ una farmacia por aquí?|Hay|Está|Es|Unbestimmt mit una: hay.
El libro ___ en la mesa.|está|hay|es|Bestimmt mit el: está.
En la calle ___ dos bares.|hay|están|son|Mit Zahl: hay.
¿Dónde ___ los niños?|están|hay|son|Bestimmt und Mehrzahl: están.`);
  g('es-futuro1', 'A2', 'Nahe Zukunft: ir a', 'Für Pläne und Absichten – im Gespräch die häufigste Zukunftsform.',
    `<p><b>voy, vas, va, vamos, vais, van</b> + <b>a</b> + Grundform.</p>`,
    [['Voy a comer.', 'Ich werde essen. / Ich gehe essen.']], `
Mañana ___ a trabajar.|voy|soy|fui|ir a + Infinitiv: voy a.
Vamos ___ comprar pan.|a|de|para|Zwischen ir und Verb steht immer a.
Ellos van a ___ tarde.|llegar|llegan|llegando|Nach a steht die Grundform.
¿Qué ___ a hacer tú?|vas|va|vais|tú: vas.`);
  g('es-reflexiv', 'A2', 'Reflexive Verben', 'Wenn man etwas mit sich selbst macht – vor allem bei der täglichen Routine.',
    `<p><b>me, te, se, nos, os, se</b> stehen vor dem gebeugten Verb oder hängen an der Grundform: <i>me levanto</i>, <i>voy a levantarme</i>.</p>`,
    [['Me ducho por la mañana.', 'Ich dusche morgens.']], `
Yo ___ levanto a las seis.|me|se|te|yo: me.
Los niños ___ acuestan pronto.|se|nos|les|ellos: se.
Tienes que ___.|ducharte|ducharse|te duchar|An die Grundform angehängt, passend zu tú: -te.
¿A qué hora ___ despiertas?|te|se|me|tú: te.`);
  g('es-indefinido', 'A2', 'Vergangenheit: Indefinido', 'Für abgeschlossene Ereignisse: Was ist passiert? Signalwörter: ayer, la semana pasada, en 2020.',
    `<table><tr><th></th><th>hablar</th><th>comer</th><th>ir/ser</th></tr><tr><td>yo</td><td>hablé</td><td>comí</td><td>fui</td></tr><tr><td>tú</td><td>hablaste</td><td>comiste</td><td>fuiste</td></tr><tr><td>él</td><td>habló</td><td>comió</td><td>fue</td></tr><tr><td>nosotros</td><td>hablamos</td><td>comimos</td><td>fuimos</td></tr><tr><td>vosotros</td><td>hablasteis</td><td>comisteis</td><td>fuisteis</td></tr><tr><td>ellos</td><td>hablaron</td><td>comieron</td><td>fueron</td></tr></table><p>Unregelmäßig: tuve, hice, estuve, pude, dije, vine, puse.</p>`,
    [['Ayer comí paella.', 'Gestern habe ich Paella gegessen.']], `
Ayer ___ con mi jefe.|hablé|hablo|hablaba|ayer + einmaliges Ereignis: Indefinido.
La semana pasada ___ a Roma.|fuimos|vamos|íbamos|Abgeschlossen: fuimos.
En 2019 ella ___ un coche.|compró|compra|compraba|Konkreter Zeitpunkt: Indefinido.
¿Qué ___ ayer?|hiciste|haces|hacías|hacer ist unregelmäßig: hice, hiciste, hizo.
Ellos ___ mucho en la fiesta.|comieron|comen|comerán|-er/-ir, ellos: -ieron.`);
  g('es-imperfecto', 'B1', 'Indefinido oder Imperfecto?', 'Imperfecto = Hintergrund, Gewohnheit, Beschreibung. Indefinido = das Ereignis, das passiert.',
    `<p>Formen: habl<b>aba</b>, com<b>ía</b>, viv<b>ía</b>. Nur drei Ausnahmen: era (ser), iba (ir), veía (ver).</p><p>Denkhilfe: Das Imperfecto ist das Bühnenbild, das Indefinido die Handlung. <i>Dormía cuando sonó el teléfono.</i></p>`,
    [['De niño vivía en el campo.', 'Als Kind wohnte ich auf dem Land.'], ['Llovía cuando salí.', 'Es regnete, als ich hinausging.']], `
De niño ___ al fútbol cada día.|jugaba|jugué|juego|Gewohnheit früher: Imperfecto.
Dormía cuando ___ el teléfono.|sonó|sonaba|suena|Plötzliches Ereignis: Indefinido.
___ las tres cuando llegó.|Eran|Fueron|Son|Uhrzeit in der Vergangenheit: Imperfecto.
Antes ___ más tiempo.|tenía|tuve|tengo|antes = früher, Dauerzustand: Imperfecto.
Anoche ___ una película.|vi|veía|veo|Einmal abgeschlossen: Indefinido.
La casa ___ grande y vieja.|era|fue|fui|Beschreibung: Imperfecto.`);
  g('es-porpara', 'B1', 'por oder para?', 'para = Ziel, Zweck, Empfänger, Frist. por = Grund, Weg, Mittel, Tausch, Dauer.',
    `<ul><li><b>para</b>: Es para ti. Estudio para aprender. Para el lunes.</li><li><b>por</b>: Gracias por todo. Paso por el parque. Por teléfono. Diez euros por el libro.</li></ul><p>Frage dich: Schaut der Satz nach vorn auf ein Ziel (para) oder zurück auf einen Grund (por)?</p>`,
    [['Trabajo para vivir.', 'Ich arbeite, um zu leben.'], ['Lo hago por ti.', 'Ich tue es deinetwegen.']], `
Gracias ___ tu ayuda.|por|para|de|Dank für etwas: immer por.
Este regalo es ___ ti.|para|por|a|Empfänger: para.
Lo necesito ___ el viernes.|para|por|en|Frist: para.
Paseamos ___ el parque.|por|para|a|Bewegung durch einen Ort: por.
Estudio ___ ser ingeniero.|para|por|que|Zweck (um zu): para.
Pagué diez euros ___ el libro.|por|para|con|Tausch: por.`);
  g('es-pronomen', 'B1', 'Objektpronomen: lo, la, le, se', 'Wenn du ein Objekt nicht wiederholen willst: „Ich kaufe es ihm.“',
    `<p>Direkt (wen/was): <b>lo, la, los, las</b>. Indirekt (wem): <b>le, les</b>.</p><ul><li>Reihenfolge: indirekt vor direkt. <i>Me lo da.</i></li><li>le/les wird vor lo/la zu <b>se</b>: <i>Se lo doy.</i></li></ul>`,
    [['Se lo digo mañana.', 'Ich sage es ihm morgen.']], `
¿El libro? ___ tengo en casa.|Lo|La|Le|El libro: direktes Objekt, männlich = lo.
___ doy el regalo a Ana.|Le|La|Lo|Wem? Ana = le.
¿Las llaves? No ___ encuentro.|las|los|les|Las llaves = las.
¿Se ___ has dicho a Juan?|lo|le|la|es = lo, und le wird davor zu se.
El café, ___ lo traigo ahora a usted.|se|le|te|le + lo wird zu se lo.`);
  g('es-perfecto', 'B1', 'Perfecto: he hablado', 'Für Vergangenes mit Bezug zu jetzt: hoy, esta semana, ya, todavía no, alguna vez. In Lateinamerika nimmt man hier oft das Indefinido.',
    `<p><b>he, has, ha, hemos, habéis, han</b> + Partizip (-ado / -ido).</p><p>Unregelmäßig: hecho, dicho, visto, escrito, abierto, puesto, vuelto, roto.</p>`,
    [['¿Has estado en México?', 'Warst du schon mal in Mexiko?']], `
Hoy no ___ desayunado.|he|soy|tengo|Hilfsverb ist immer haber.
¿Ya has ___ la carta?|escrito|escribido|escribiendo|escribir: escrito.
Nunca hemos ___ el mar.|visto|veído|vido|ver: visto.
Ellos ___ llegado tarde hoy.|han|son|están|haber auch bei Bewegung, nie ser.`);
  g('es-subj1', 'B2', 'Subjuntivo: wann?', 'Nach Wunsch, Gefühl, Zweifel, Aufforderung und Bewertung – wenn zwei verschiedene Personen im Spiel sind und que dazwischensteht.',
    `<p>Bildung: yo-Form ohne -o, dann Vokaltausch: habl<b>e</b>, com<b>a</b>, viv<b>a</b>, teng<b>a</b>. Unregelmäßig: sea, esté, vaya, haya, sepa, dé.</p><ul><li>Quiero que <b>vengas</b>.</li><li>No creo que <b>sea</b> verdad. – aber: Creo que <b>es</b> verdad.</li><li>Cuando <b>llegues</b> … (Zukunft)</li><li>para que, antes de que, sin que: immer Subjuntivo.</li></ul>`,
    [['Espero que estés bien.', 'Ich hoffe, es geht dir gut.']], `
Quiero que tú ___ conmigo.|vengas|vienes|vendrás|Wunsch + zwei Personen: Subjuntivo.
Creo que ___ razón.|tienes|tengas|tener|creo que bejaht: Indikativ.
No creo que ___ hoy.|llueva|llueve|lloverá|Verneintes creer: Subjuntivo.
Cuando ___ a casa, llámame.|llegues|llegas|llegarás|cuando mit Zukunftsbezug: Subjuntivo.
Es importante que todos lo ___.|sepan|saben|sabrán|Bewertung mit es … que: Subjuntivo.
Te lo digo para que lo ___.|entiendas|entiendes|entender|para que: immer Subjuntivo.`);
  g('es-cond', 'B2', 'Konditional & Höflichkeit', 'Für „würde“, höfliche Bitten und Ratschläge.',
    `<p>Grundform + <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>: hablaría, comería.</p><p>Unregelmäßig wie im Futur: tendría, haría, podría, diría, saldría, vendría.</p>`,
    [['¿Podrías ayudarme?', 'Könntest du mir helfen?']], `
¿___ ayudarme, por favor?|Podrías|Puedas|Pudiste|Höfliche Bitte: Konditional.
Yo en tu lugar ___ con ella.|hablaría|hablaba|hable|Ratschlag „an deiner Stelle würde ich“.
Me ___ viajar a Perú.|gustaría|gustaba|guste|me gustaría = ich würde gern.
Nosotros lo ___ de otra manera.|haríamos|haceríamos|hicimos|hacer ist unregelmäßig: har-.`);
  g('es-imperativo', 'B2', 'Imperativ', 'Für Aufforderungen, Anleitungen und Tipps.',
    `<ul><li>tú: <b>habla, come, vive</b>. Unregelmäßig: ven, ten, haz, di, pon, sal, sé, ve.</li><li>usted: Subjuntivo: <b>hable, coma</b>.</li><li>Verneint immer Subjuntivo: <b>no hables</b>.</li><li>Pronomen hinten dran: dímelo. Verneint davor: no me lo digas.</li></ul>`,
    [['Dime la verdad.', 'Sag mir die Wahrheit.'], ['No te preocupes.', 'Mach dir keine Sorgen.']], `
___ aquí, por favor. (tú)|Ven|Vienes|Viene|venir: ven.
No ___ tan rápido. (tú)|hables|habla|hablas|Verneinter Imperativ: Subjuntivo.
___ la puerta, por favor. (usted)|Cierre|Cierra|Cierras|usted: Subjuntivo-Form.
___ los deberes ahora. (tú)|Haz|Hace|Haces|hacer: haz.`);
  g('es-si', 'C1', 'Wenn-Sätze mit si', 'Für reale, unwahrscheinliche und unmögliche Bedingungen.',
    `<ul><li>Real: <b>Si tengo</b> tiempo, <b>voy / iré</b>.</li><li>Unwahrscheinlich: <b>Si tuviera</b> tiempo, <b>iría</b>.</li><li>Vergangen, unmöglich: <b>Si hubiera tenido</b> tiempo, <b>habría ido</b>.</li></ul><p>Nach si (wenn) steht nie Futur, Konditional oder Subjuntivo Präsens.</p>`,
    [['Si fuera rico, viajaría más.', 'Wenn ich reich wäre, würde ich mehr reisen.']], `
Si ___ dinero, compraría una casa.|tuviera|tendría|tengo|Unwahrscheinlich: Subjuntivo Imperfecto nach si.
Si llueve, ___ en casa.|me quedo|me quedara|me haya quedado|Reale Bedingung: Präsens oder Futur.
Si lo hubiera sabido, te ___.|habría llamado|llamaría hoy|llamé|Irreal in der Vergangenheit: habría + Partizip.
Si yo ___ tú, no lo haría.|fuera|sería|soy|„Wenn ich du wäre“: fuera.
Si ___ mañana, te lo digo.|puedo|podré|pueda|Nach si steht kein Futur und kein Subjuntivo Präsens.`);
  g('es-se', 'C1', 'Passiv & unpersönliches se', 'Für „man“ und wenn der Handelnde unwichtig ist. Das se-Passiv ist viel häufiger als ser + Partizip.',
    `<ul><li><b>Se vende</b> casa / <b>Se venden</b> casas.</li><li>ser + Partizip (formell, Ereignis): La ley <b>fue aprobada</b> por el Parlamento.</li><li>estar + Partizip (Ergebnis): La puerta <b>está cerrada</b>.</li><li>Versehen: <b>Se me cayó</b> el vaso = Mir ist das Glas heruntergefallen.</li></ul>`,
    [['Aquí se habla alemán.', 'Hier spricht man Deutsch.']], `
Se ___ pisos.|alquilan|alquila uno|alquilado|Mehrzahl pisos: se alquilan.
El puente fue ___ en 1900.|construido|construyendo|construida|Partizip passt zu el puente.
Se me ___ el móvil.|cayó|caí|caído|El móvil ist Subjekt: cayó.
La tienda ya ___ cerrada.|está|es|fue|Ergebnis/Zustand: estar.`);
  g('es-indirekt', 'C1', 'Indirekte Rede', 'Wenn du wiedergibst, was jemand gesagt hat.',
    `<p>Steht das Einleitungsverb in der Vergangenheit, rückt die Zeit zurück:</p><ul><li>Präsens → Imperfecto: dijo que <b>estaba</b>.</li><li>Perfecto/Indefinido → Plusquamperfekt: dijo que <b>había ido</b>.</li><li>Futur → Konditional: dijo que <b>vendría</b>.</li><li>Imperativ → Subjuntivo Imperfecto: me pidió que <b>viniera</b>.</li></ul>`,
    [['Me dijo que vendría.', 'Er sagte mir, dass er kommen würde.']], `
«Estoy enfermo.» → Dijo que ___ enfermo.|estaba|está siendo|esté|Präsens wird zu Imperfecto.
«Vendré.» → Dijo que ___.|vendría|vendrá ayer|venga|Futur wird zu Konditional.
«Ven.» → Me pidió que ___.|viniera|venía|vendría|Aufforderung: Subjuntivo Imperfecto.
«He comido.» → Dijo que ___ comido.|había|ha sido|hubiera|Perfekt wird zu Plusquamperfekt.`);
  g('es-perifrasis', 'C2', 'Verbale Umschreibungen', 'Damit klingst du wie ein Muttersprachler: feine Aussagen über Beginn, Dauer und Wiederholung.',
    `<ul><li><b>llevar</b> + Gerundium: seit … etwas tun: Llevo dos años aprendiendo.</li><li><b>acabar de</b>: gerade eben getan haben.</li><li><b>volver a</b>: wieder tun.</li><li><b>dejar de</b>: aufhören.</li><li><b>ponerse a</b>: plötzlich anfangen.</li><li><b>soler</b>: gewöhnlich tun.</li></ul>`,
    [['Acabo de llegar.', 'Ich bin gerade angekommen.']], `
___ tres años viviendo aquí.|Llevo|Soy|Hago de|Dauer bis jetzt: llevar + Gerundium.
Acabo ___ comer.|de|a|por|acabar de = gerade getan haben.
Ha dejado ___ fumar.|de|a|en|dejar de = aufhören.
Se puso ___ llorar.|a|de|en|ponerse a = plötzlich anfangen.
No lo ___ a hacer.|vuelvas|dejes|acabes|volver a = wieder tun.`);
  g('es-subjfein', 'C2', 'Subjuntivo: Feinheiten', 'Wenn der Modus die Bedeutung ändert.',
    `<ul><li>Busco un piso que <b>tiene</b> balcón (kenne ich) / que <b>tenga</b> balcón (irgendeins).</li><li>Aunque <b>llueve</b> (es regnet wirklich) / Aunque <b>llueva</b> (selbst wenn).</li><li>Ojalá + Subjuntivo. Como si + Subjuntivo Imperfecto.</li><li>Por muy … que <b>sea</b> = so … es auch sein mag.</li></ul>`,
    [['Habla como si fuera el jefe.', 'Er redet, als wäre er der Chef.']], `
Busco a alguien que ___ chino. (egal wen)|hable|habla|hablará|Unbekannte Person: Subjuntivo.
Gasta como si ___ rico.|fuera|es|sea|como si: immer Subjuntivo Imperfecto.
Ojalá ___ mañana.|venga|viene|vendrá|Ojalá verlangt Subjuntivo.
Por muy difícil que ___, lo haré.|sea|es|será|por muy … que: Subjuntivo.
Saldremos aunque ___. (selbst wenn)|llueva|llueve|lloverá|Hypothetisch: Subjuntivo.`);
})(typeof window !== 'undefined' ? window : globalThis);
