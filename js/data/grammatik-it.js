/* Italienische Grammatik von A1 bis C2. Aufbau wie in grammatik-mehr.js. */
(function (root) {
  const it = root.GRAMMATIK_MK, G = (a, ...r) => it('it-' + a, ...r);

  /* ---------- A1 ---------- */
  G('pronomi', 'A1', 'Ich, du, er, sie', 'Wenn du sagst, wer etwas tut. Im Italienischen lässt man diese Wörter meistens weg.', `
<b>io</b> ich, <b>tu</b> du, <b>lui</b> er, <b>lei</b> sie
<b>noi</b> wir, <b>voi</b> ihr, <b>loro</b> sie (mehrere)
<b>Lei</b> ist auch das höfliche Sie, mit der Verbform von er und sie.
Nur zur Betonung: <b>Io</b> pago = <i>Ich</i> zahle.`,
`Sono Ana.|Ich bin Ana.
Io sono Ana e lui è Pablo.|Ich bin Ana und er ist Pablo.`, `
___ sono Ana.|Io|Tu|Lei|ich = io.
___ sei Pablo?|Tu|Io|Lui|du = tu.
Marta e io: ___ parliamo italiano.|noi|loro|voi|Marta und ich = wir.
Pedro è tedesco. ___ abita a Berlino.|Lui|Lei|Tu|Pedro = er.
Ana e Marta: ___ sono amiche.|loro|voi|noi|mehrere: loro.`);
  G('essere', 'A1', 'sein und haben: essere, avere', 'Die zwei wichtigsten Verben. Du brauchst sie auch für die Vergangenheit.', `
<b>essere</b>: sono, sei, è, siamo, siete, sono
<b>avere</b>: ho, hai, ha, abbiamo, avete, hanno. Das h bleibt stumm.
<b>è</b> mit Akzent = ist, <b>e</b> ohne Akzent = und
Mit avere: <b>ho fame</b> ich habe Hunger, <b>ho freddo</b> mir ist kalt, <b>ho trent'anni</b> ich bin dreißig`,
`Sono stanco.|Ich bin müde.
Ho vent'anni.|Ich bin zwanzig Jahre alt.`, `
Io ___ di Berlino.|sono|sei|ho|ich bin: sono.
Ana ___ un gatto.|ha|è|ho|sie hat: ha.
Noi ___ amici.|siamo|sono|abbiamo|wir sind: siamo.
Quanti anni ___? (du)|hai|sei|ha|Alter mit avere.
Pablo ___ stanco.|è|e|ha|ist = è mit Akzent.`);
  G('articoli', 'A1', 'Artikel: il, lo, la, l’', 'Vor fast jedem Nomen. Der Anfang des nächsten Wortes entscheidet mit.', `
Männlich: <b>il</b> libro. Vor s + Konsonant, z, gn, ps: <b>lo</b> studente, lo zucchero.
Weiblich: <b>la</b> casa
Vor Vokal immer <b>l'</b>: l'amico, l'acqua
Ein: <b>un</b> libro, <b>uno</b> studente, <b>una</b> casa, <b>un'</b>amica
Endung -o meist männlich, -a meist weiblich, -e beides möglich`,
`il libro e la casa|das Buch und das Haus
Lo studente è un amico.|Der Student ist ein Freund.`, `
___ casa è grande.|La|Il|Lo|casa: weiblich.
___ studente legge.|Lo|Il|La|s + Konsonant: lo.
___ libro è nuovo.|Il|Lo|La|männlich: il.
Ho ___ amico.|un|uno|una|Männlich vor Vokal: un.
Dov'è ___ zucchero?|lo|il|la|Vor z: lo.`);
  G('presente', 'A1', 'Gegenwart (Presente)', 'Wenn etwas jetzt ist oder regelmäßig passiert. Die Endung zeigt die Person.', `
<b>parlare</b>: parlo, parli, parla, parliamo, parlate, parlano
<b>prendere</b>: prendo, prendi, prende, prendiamo, prendete, prendono
<b>dormire</b>: dormo, dormi, dorme, dormiamo, dormite, dormono
io endet immer auf <b>-o</b>, tu immer auf <b>-i</b>, noi immer auf <b>-iamo</b>`,
`Parlo un po' di italiano.|Ich spreche ein bisschen Italienisch.
Abitiamo a Berlino.|Wir wohnen in Berlin.`, `
Io ___ italiano.|parlo|parli|parla|io: -o.
Tu ___ molto.|lavori|lavora|lavoro|tu: -i.
Noi ___ il treno.|prendiamo|prendono|prendete|noi: -iamo.
I bambini ___.|dormono|dorme|dormite|sie (mehrere): -ono.
Marta ___ un libro.|legge|leggi|leggo|sie: -e.`);
  G('plurale', 'A1', 'Mehrzahl: kein s, sondern neue Endung', 'Wenn es mehr als eines ist. Anders als im Spanischen und Englischen kommt nie ein -s dran.', `
-o wird <b>-i</b>: il libro → <b>i</b> libr<b>i</b>
-a wird <b>-e</b>: la casa → <b>le</b> cas<b>e</b>
-e wird <b>-i</b>: il ponte → <b>i</b> pont<b>i</b>, la chiave → le chiav<b>i</b>
lo und l' (männlich) werden <b>gli</b>: gli studenti, gli amici
Unverändert: la città → le città, il bar → i bar`,
`le case grandi|die großen Häuser
Ho due gatti.|Ich habe zwei Katzen.`, `
una casa, due ___|case|casas|casi|-a wird -e.
un libro, due ___|libri|libros|libre|-o wird -i.
lo studente, ___ studenti|gli|i|le|lo wird gli.
Le case sono ___.|piccole|piccoli|piccola|Adjektiv passt zu le case.
una città, due ___|città|cittàs|citte|Mit Akzent am Ende: unverändert.`);
  G('ce', 'A1', 'es gibt: c’è, ci sono', 'Wenn du sagst, dass etwas da ist.', `
<b>c'è</b> + Einzahl: C'è un problema.
<b>ci sono</b> + Mehrzahl: Ci sono due alberghi.
Verneint: <b>non c'è</b>, <b>non ci sono</b>`,
`C'è una banca qui?|Gibt es hier eine Bank?
Ci sono molti bar.|Es gibt viele Bars.`, `
___ un bagno qui?|C'è|Ci sono|È|Einzahl: c'è.
___ tre stanze.|Ci sono|C'è|Sono|Mehrzahl: ci sono.
Non ___ latte.|c'è|ci sono|sono|latte: Einzahl.
In piazza ci ___ molte persone.|sono|è|siamo|Mehrzahl: ci sono.
Oggi ___ il sole.|c'è|ci sono|ha|Es ist sonnig: c'è il sole.`);
  G('domande', 'A1', 'Fragewörter', 'Wenn du mehr als Ja oder Nein hören willst.', `
<b>chi?</b> wer, <b>che cosa? / cosa?</b> was, <b>dove?</b> wo, wohin
<b>quando?</b> wann, <b>come?</b> wie, <b>perché?</b> warum
<b>quanto?</b> wie viel, <b>quale?</b> welcher
dove + è = <b>dov'è</b>, come + è = <b>com'è</b>`,
`Dov'è la stazione?|Wo ist der Bahnhof?
Come ti chiami?|Wie heißt du?`, `
___ è la stazione?|Dov'|Chi|Quando|wo ist: dov'è.
___ costa il libro?|Quanto|Quando|Chi|wie viel = quanto.
___ arriva il treno?|Quando|Chi|Quale|wann = quando.
___ ti chiami?|Come|Dove|Chi|„Wie heißt du?“ = Come ti chiami?
___ è lei?|Chi|Dove|Quanto|wer = chi.`);
  G('possessivi', 'A1', 'mein, dein, sein', 'Wenn du sagst, wem etwas gehört. Im Italienischen steht der Artikel davor.', `
<b>il mio</b> libro, <b>la mia</b> casa, <b>i miei</b> libri, <b>le mie</b> case
<b>il tuo</b> dein, <b>il suo</b> sein / ihr, <b>il nostro</b> unser, <b>il vostro</b> euer, <b>il loro</b> ihr
Ausnahme Familie in der Einzahl: <b>ohne Artikel</b>: mia madre, tuo fratello
Besitz mit <b>di</b>: la macchina di Ana = Annas Auto. Kein -s!`,
`La mia casa è la tua casa.|Mein Haus ist dein Haus.
Mio fratello abita a Roma.|Mein Bruder wohnt in Rom.`, `
___ casa è piccola. (mein)|La mia|Mia|Il mio|la casa: la mia.
___ madre lavora molto. (meine)|Mia|La mia|Mie|Familie: ohne Artikel.
Dove sono ___ chiavi? (meine)|le mie|i miei|la mia|le chiavi: le mie.
È ___ libro? (dein)|il tuo|tuo|la tua|il libro: il tuo.
È la macchina ___ Ana.|di|da|per|Besitz: di.`);
  G('piacere', 'A1', 'mögen: mi piace', 'Wenn dir etwas gefällt oder schmeckt. Wörtlich: Es gefällt mir.', `
<b>mi, ti, gli</b> (ihm), <b>le</b> (ihr), <b>ci, vi, gli</b> (ihnen)
+ <b>piace</b> bei Einzahl oder Verb: Mi piace il caffè. Mi piace cantare.
+ <b>piacciono</b> bei Mehrzahl: Mi piacciono i gatti.
Mit Namen: <b>A Pablo piace</b> il mare.`,
`Mi piace il caffè.|Ich mag Kaffee.
Ti piacciono i gatti?|Magst du Katzen?`, `
Mi ___ il pane.|piace|piacciono|piaci|Einzahl: piace.
Ti ___ le mele?|piacciono|piace|piaci|Mehrzahl: piacciono.
___ piace cantare. (mir)|Mi|Io|Me|mir: mi.
___ Ana piace il mare.|A|Di|Per|Mit Namen: a.
Non ___ piace il latte. (dir)|ti|tu|tuo|dir: ti.`);
  G('dove', 'A1', 'in, a, da, di: wo und wohin', 'Kleine Wörter für Ort und Richtung.', `
<b>a</b> + Stadt: a Roma. <b>in</b> + Land: in Italia. Beides für wo und wohin!
<b>da</b> + Person: dal medico = beim, zum Arzt. <b>da</b> auch: von, aus
<b>di</b> Herkunft und Besitz: Sono di Berlino.
Fest: <b>a casa</b>, <b>a scuola</b>, <b>in ufficio</b>, <b>in macchina</b>, <b>al mare</b>`,
`Abito a Roma, in Italia.|Ich wohne in Rom, in Italien.
Vado dal medico.|Ich gehe zum Arzt.`, `
Abito ___ Berlino.|a|in|di|Stadt: a.
Vado ___ Italia.|in|a|da|Land: in.
Sono ___ Madrid. (stamme aus)|di|in|per|Herkunft: di.
Oggi resto ___ casa.|a|in|di|Feste Form: a casa.
Andiamo ___ macchina.|in|con|a|mit dem Auto: in macchina.`);
  G('molto', 'A1', 'sehr und viel: molto', 'Ein Wort für beides. Nur vor einem Nomen ändert es die Endung.', `
<b>molto</b> + Adjektiv = sehr, unverändert: molto grande, molto bella
Verb + <b>molto</b> = viel: Lavoro molto.
Vor Nomen angepasst: <b>molto</b> pane, <b>molta</b> acqua, <b>molti</b> libri, <b>molte</b> case`,
`Ana è molto stanca.|Ana ist sehr müde.
Ho molti amici.|Ich habe viele Freunde.`, `
La casa è ___ bella.|molto|molta|molte|sehr: unverändert.
Ho ___ amici.|molti|molto|molte|amici: männlich, Mehrzahl.
Bevo ___ acqua.|molta|molto|molte|acqua: weiblich.
Lavoriamo ___.|molto|molti|molta|Beim Verb: molto.
Ci sono ___ case.|molte|molti|molto|case: weiblich, Mehrzahl.`);

  /* ---------- A2 ---------- */
  G('quantita', 'A2', 'viel, wenig, zu viel, wie viel', 'Das italienische Gegenstück zu much und many. Es zählt nicht zählbar oder nicht, sondern die Endung.', `
<b>quanto, quanta, quanti, quante?</b> wie viel, wie viele
<b>poco, poca, pochi, poche</b> wenig. <b>troppo, troppa, troppi, troppe</b> zu viel. <b>tanto</b> so viel
<b>abbastanza</b> genug, immer gleich
<b>un po' di</b> ein bisschen: un po' di latte
Vor Adjektiv unverändert: <b>troppo</b> cara, <b>un po'</b> stanca`,
`Quanti libri hai?|Wie viele Bücher hast du?
Ho poco tempo.|Ich habe wenig Zeit.`, `
___ amici hai?|Quanti|Quanto|Quante|amici: männlich, Mehrzahl.
Ho ___ tempo. (wenig)|poco|poca|pochi|tempo: männlich, Einzahl.
C'è ___ gente. (zu viel)|troppa|troppo|troppi|la gente: weiblich, Einzahl.
Vorrei un ___ di latte.|po'|poca|pochi|ein bisschen: un po' di.
La macchina è ___ cara.|troppo|troppa|troppe|Vor Adjektiv unverändert.`);
  G('isc', 'A2', 'capisco, finisco: Verben mit -isc-', 'Viele Verben auf -ire bekommen in der Gegenwart ein Zwischenstück.', `
<b>capire</b>: cap<b>isc</b>o, cap<b>isc</b>i, cap<b>isc</b>e, capiamo, capite, cap<b>isc</b>ono
Bei noi und voi fehlt es.
Genauso: finire, preferire, pulire, spedire, costruire
Ohne -isc-: dormire, aprire, partire, sentire`,
`Non capisco.|Ich verstehe nicht.
Preferisci il tè o il caffè?|Trinkst du lieber Tee oder Kaffee?`, `
Io non ___.|capisco|capo|capisce|io: -isco.
Noi ___ tutto.|capiamo|capisciamo|capiscono|noi ohne -isc-.
Ana ___ la cucina.|pulisce|pule|pulisci|sie: -isce.
Tu ___ bene.|dormi|dormisci|dorme|dormire ohne -isc-.
Voi ___ il pesce?|preferite|preferiscite|preferiscono|voi ohne -isc-.`);
  G('preart', 'A2', 'al, del, nella: zwei Wörter verschmelzen', 'Wenn a, di, da, in, su vor einem Artikel stehen.', `
a + il = <b>al</b>, a + la = <b>alla</b>, a + l' = <b>all'</b>, a + i = <b>ai</b>
di: <b>del, della, dell', dei, delle</b>
da: <b>dal, dalla</b>. in: <b>nel, nella, nell'</b>. su: <b>sul, sulla</b>
con und per bleiben getrennt: con il, per la`,
`Il libro è sul tavolo.|Das Buch liegt auf dem Tisch.
Vado al mercato.|Ich gehe zum Markt.`, `
Vado ___ mercato.|al|a il|nel|a + il = al.
Il gatto è ___ tavolo.|sul|su il|al|su + il = sul.
L'acqua è ___ bicchiere.|nel|in il|del|in + il = nel.
La porta ___ casa è rossa.|della|di la|dalla|di + la = della.
Andiamo ___ aeroporto.|all'|alla|al|a + l' = all'.`);
  G('riflessivi', 'A2', 'Reflexive Verben: mi alzo', 'Wenn jemand etwas an sich selbst macht. Oft dort, wo auch Deutsch „sich“ sagt.', `
<b>mi, ti, si, ci, vi, si</b> vor dem Verb: mi alzo, ti alzi, si alza, ci alziamo, vi alzate, si alzano
An der Grundform angehängt: Devo alzar<b>mi</b>.
Auch: <b>chiamarsi</b> heißen, <b>svegliarsi</b> aufwachen, <b>vestirsi</b> sich anziehen`,
`Mi alzo alle sette.|Ich stehe um sieben auf.
Come si chiama?|Wie heißt er?`, `
___ alzo presto.|Mi|Si|Ti|ich: mi.
Ana ___ sveglia tardi.|si|mi|ci|sie: si.
Noi ___ vestiamo.|ci|si|vi|wir: ci.
Devo ___ subito.|alzarmi|alzarsi|mi alzare|An die Grundform: -mi.
Come ti ___?|chiami|chiama|chiamo|du: chiami.`);
  G('stare', 'A2', 'gerade dabei: sto leggendo', 'Wenn etwas genau in diesem Moment passiert oder gleich passiert.', `
<b>stare</b> + Gerundium: sto parl<b>ando</b>, sto legg<b>endo</b>, sto dorm<b>endo</b>
stare: sto, stai, sta, stiamo, state, stanno
fare → <b>facendo</b>, bere → <b>bevendo</b>, dire → <b>dicendo</b>
<b>stare per</b> + Grundform = gleich: Il treno sta per partire.`,
`Sto leggendo un libro.|Ich lese gerade ein Buch.
Il treno sta per partire.|Der Zug fährt gleich ab.`, `
Sto ___ con Ana.|parlando|parlato|parlare|-are → -ando.
Che cosa stai ___?|facendo|farendo|fatto|fare → facendo.
I bambini ___ dormendo.|stanno|sono|sta|stare, mehrere: stanno.
Il film sta ___ cominciare.|per|a|da|gleich: stare per.
Ana sta ___ un libro.|leggendo|leggando|leggere|-ere → -endo.`);
  G('questo', 'A2', 'dieser, jener: questo, quello', 'Wenn du auf etwas zeigst.', `
Hier: <b>questo, questa, questi, queste</b>
Dort: <b>quello</b>. Vor Nomen wie der Artikel: <b>quel</b> libro, <b>quella</b> casa, <b>quell'</b>amico, <b>quei</b> libri, <b>quegli</b> studenti, <b>quelle</b> case
Allein: Preferisco <b>quello</b>.`,
`Questa casa è bella.|Dieses Haus ist schön.
Chi è quel ragazzo?|Wer ist der Junge da?`, `
___ casa è nuova. (diese hier)|Questa|Questo|Queste|la casa: questa.
___ libri sono vecchi. (diese hier)|Questi|Queste|Questo|i libri: questi.
Vedi ___ uomo? (dort)|quell'|quel|quello|Vor Vokal: quell'.
___ ragazzo è mio fratello. (dort)|Quel|Quello|Quella|wie il: quel.
Non voglio questo, voglio ___.|quello|quel|quei|Ohne Nomen: quello.`);
  G('bello', 'A2', 'Adjektive: Stellung und bello, buono', 'Wenn du etwas beschreibst.', `
Normal steht das Adjektiv <b>nach</b> dem Nomen: una macchina rossa
Kurze häufige oft davor: bello, buono, grande, piccolo, nuovo, vecchio
<b>bello</b> vor Nomen wie der Artikel: un <b>bel</b> libro, un <b>bell'</b>uomo, <b>begli</b> occhi, <b>bei</b> libri
<b>buono</b> wie un: un <b>buon</b> amico, una buona idea
Auf -e nur zwei Formen: grande, grandi`,
`È un buon amico.|Er ist ein guter Freund.
Hai dei begli occhi.|Du hast schöne Augen.`, `
È un ___ libro. (schönes)|bel|bello|bella|wie il: bel.
Pedro è un ___ amico. (guter)|buon|buono|bene|wie un: buon.
una macchina ___|rossa|rosso|rosse|la macchina: rossa.
Hai dei ___ occhi.|begli|bei|belli|wie gli: begli.
Le case sono ___.|grandi|grande|grandes|-e wird -i.`);
  G('passato', 'A2', 'Vergangenheit: ho mangiato, sono andato', 'Die normale Vergangenheit im Alltag. Gebaut wie im Deutschen.', `
<b>avere</b> + Partizip: ho parl<b>ato</b>, ho vend<b>uto</b>, ho dorm<b>ito</b>
<b>essere</b> bei Bewegung und sich-Verben: sono andato, mi sono alzato
Mit essere passt sich die Endung an: Ana è andat<b>a</b>, loro sono andat<b>i</b>
Unregelmäßig: <b>fatto, detto, visto, scritto, letto, preso, messo, aperto, chiuso, bevuto, stato, venuto</b>`,
`Ieri ho comprato il pane.|Gestern habe ich Brot gekauft.
Ana è andata al mare.|Ana ist ans Meer gefahren.`, `
Ieri ___ mangiato la pizza. (ich)|ho|sono|ha|essen: avere.
Ana è ___ al mercato.|andata|andato|andate|essere + Frau: -a.
Pablo ___ arrivato tardi.|è|ha|sono|Bewegung: essere.
Che cosa hai ___?|fatto|facuto|farto|fare → fatto.
Ho ___ una lettera.|scritto|scrivuto|scrivato|scrivere → scritto.`);
  G('ausiliare', 'A2', 'avere oder essere?', 'Wenn du unsicher bist, welches Hilfsverb passt.', `
Frage „wen oder was?“ möglich? Dann <b>avere</b>: Ho visto il film.
Bewegung von A nach B, Veränderung, bleiben: <b>essere</b>: andare, venire, partire, arrivare, uscire, entrare, nascere, rimanere, diventare
Alle sich-Verben: <b>essere</b>
Anders als im Deutschen: ho nuotato, ho camminato, ho viaggiato mit <b>avere</b>`,
`Siamo usciti alle otto.|Wir sind um acht ausgegangen.
Ho nuotato nel mare.|Ich bin im Meer geschwommen.`, `
Noi ___ usciti insieme.|siamo|abbiamo|sono|uscire: essere.
Io ___ visto un film.|ho|sono|è|wen oder was: avere.
Marta si ___ alzata presto.|è|ha|sono|sich-Verb: essere.
Ieri ___ nuotato molto. (ich)|ho|sono|ha|nuotare: avere, anders als Deutsch.
I miei amici ___ partiti.|sono|hanno|è|partire: essere.`);
  G('comparare', 'A2', 'Vergleichen: più … di', 'Wenn du zwei Dinge vergleichst.', `
<b>più</b> caro <b>di</b> = teurer als. <b>meno</b> caro di = weniger teuer als
di verschmilzt: più grande <b>del</b> cane
<b>che</b> bei zwei Eigenschaften, Verben oder nach Präposition: più bello che utile
<b>così … come</b>, <b>tanto … quanto</b> = so … wie
Ausnahmen: buono → <b>migliore</b>, bene → <b>meglio</b>, cattivo → <b>peggiore</b>`,
`Roma è più grande di Siviglia.|Rom ist größer als Sevilla.
Tu parli meglio di me.|Du sprichst besser als ich.`, `
Ana è più alta ___ Marta.|di|che|come|als + Name: di.
Il treno è ___ veloce dell'autobus.|più|molto|tanto|schneller: più veloce.
Questo libro è ___ di quello. (besser)|migliore|meglio|più bene|Beim Nomen: migliore.
Tu canti ___ di me. (besser)|meglio|migliore|più buono|Beim Verb: meglio.
Pablo è alto ___ me. (so wie)|come|che|di|so … wie: come.`);
  G('sapere', 'A2', 'sapere, conoscere, potere', 'Drei Verben für wissen, kennen und können.', `
<b>sapere</b>: Wissen und gelernte Fähigkeit: So la risposta. So nuotare = ich kann schwimmen.
<b>conoscere</b>: Personen und Orte: Conosco Roma.
<b>potere</b>: Möglichkeit und Erlaubnis: Oggi non posso venire.
so, sai, sa, sappiamo, sapete, sanno`,
`Sai nuotare?|Kannst du schwimmen?
Conosci Marta?|Kennst du Marta?`, `
Non ___ la risposta. (ich)|so|conosco|posso|wissen: sapere.
___ Roma? (du)|Conosci|Sai|Puoi|Ort: conoscere.
Ana ___ nuotare bene.|sa|conosce|può|Gelernt: sapere.
Oggi non ___ venire. (ich)|posso|so|conosco|Möglichkeit: potere.
Noi non ___ niente.|sappiamo|sapiamo|sanno|noi: sappiamo.`);
  G('numeri', 'A2', 'Zahlen, Uhrzeit, Datum', 'Wenn du sagst, wie spät es ist oder welcher Tag.', `
<b>Sono le</b> tre. Nur bei eins: <b>È l'una</b>.
<b>alle</b> otto = um acht. <b>dalle</b> otto <b>alle</b> dieci = von acht bis zehn
halb vier = <b>le tre e mezza</b>. Falle: nicht halb vier, sondern drei und halb!
Datum ohne Punkt: <b>il due maggio</b>. Nur der erste: <b>il primo</b> maggio
<b>primo, secondo, terzo, quarto, quinto</b>: erster, zweiter, dritter …`,
`Sono le tre e mezza.|Es ist halb vier.
Il corso comincia alle otto.|Der Kurs beginnt um acht.`, `
___ le cinque.|Sono|È|Ci sono|Uhrzeit: sono le.
___ l'una.|È|Sono|Ha|Nur bei eins: è.
Il film comincia ___ otto.|alle|a|le|um acht: alle otto.
Sono le due e ___. (halb drei)|mezza|mezzo di|metà|zwei und halb.
Abito al ___ piano. (dritten)|terzo|tre|terza|il piano: terzo.`);
  G('lei', 'A2', 'Du oder Sie: tu und Lei', 'Wenn du mit Fremden, älteren Leuten oder Kunden sprichst.', `
Höflich: <b>Lei</b> + Verb wie bei er und sie: Lei <b>parla</b> tedesco?
<b>Scusi</b> (Sie), <b>scusa</b> (du). <b>Come sta?</b> (Sie), <b>come stai?</b> (du)
Ihnen = <b>le</b>: Le piace il caffè? Sie (wen) = <b>la</b>: La ringrazio.
Mehrere Personen: einfach <b>voi</b>`,
`Scusi, lei parla tedesco?|Entschuldigung, sprechen Sie Deutsch?
Come sta?|Wie geht es Ihnen?`, `
Signora, come ___?|sta|stai|state|Sie: wie er/sie.
___, dov'è la stazione? (Sie)|Scusi|Scusa|Scuso|Höflich: scusi.
Lei ___ tedesco?|parla|parli|parlate|Lei: parla.
___ piace il vino? (Ihnen)|Le|Ti|Lei|Ihnen: le.
Posso aiutar___? (Sie)|la|ti|lei|Sie (wen): la.`);
  G('futuro', 'A2', 'Zukunft: comprerò', 'Für Pläne und Versprechen. Mit Zeitangabe reicht im Alltag die Gegenwart.', `
-are und -ere: compr<b>erò, erai, erà, eremo, erete, eranno</b>
-ire: dorm<b>irò, irai, irà, iremo, irete, iranno</b>
Kurz: essere → <b>sarò</b>, avere → <b>avrò</b>, andare → <b>andrò</b>, fare → <b>farò</b>, venire → <b>verrò</b>, volere → <b>vorrò</b>
Alltag: Domani <b>vado</b> a Roma.`,
`Domani comprerò il pane.|Morgen werde ich Brot kaufen.
Sarà bellissimo!|Es wird wunderschön!`, `
Domani ___ a Roma. (ich)|andrò|anderò|andarò|andare → andr-.
Noi ___ la casa.|compreremo|compraremo|compreremmo|-are wird -er-.
Pablo ___ stanco.|sarà|esserà|è stato|essere → sar-.
Loro ___ tempo.|avranno|averanno|hanno avuto|avere → avr-.
Tu ___ bene.|dormirai|dormerai|dormirà|-ire: -irai.`);

  /* ---------- B1 ---------- */
  G('imperfetto', 'B1', 'Passato prossimo oder Imperfetto?', 'Wenn du etwas von früher erzählst.', `
<b>Imperfetto</b>: Hintergrund, Gewohnheit, Zustand: parl<b>avo</b>, legg<b>evo</b>, dorm<b>ivo</b>
<b>Passato prossimo</b>: einzelnes, abgeschlossenes Ereignis
Nur essere ist anders: <b>ero, eri, era, eravamo, eravate, erano</b>
Denkhilfe: Das Imperfetto ist das Bühnenbild, das Passato prossimo die Handlung.`,
`Dormivo quando è arrivato Pablo.|Ich schlief, als Pablo kam.
Da bambino giocavo a calcio.|Als Kind spielte ich Fußball.`, `
Da bambino ___ ogni giorno. (ich)|nuotavo|ho nuotato|nuoto|Gewohnheit: Imperfetto.
Ieri ___ un libro. (ich)|ho comprato|compravo|compro|Einmal passiert: Passato prossimo.
Mentre ___, è arrivata Ana. (ich)|dormivo|ho dormito|dormo|Hintergrund: Imperfetto.
La casa ___ vecchia.|era|è stata|fu stata|Zustand: Imperfetto.
All'improvviso ___ il telefono.|è squillato|squillava|squilla|Plötzlich: Passato prossimo.`);
  G('pronomi2', 'B1', 'ihn, sie, ihm, ihr: lo, la, gli, le', 'Wenn du ein Nomen nicht wiederholen willst.', `
Wen oder was: <b>lo, la, li, le</b>. Wem: <b>gli</b> ihm und ihnen, <b>le</b> ihr
Auch: <b>mi, ti, ci, vi</b>
Vor dem gebeugten Verb: <b>Lo</b> compro. An der Grundform: Voglio comprar<b>lo</b>.
Im Perfekt passt sich das Partizip an: Le mele? <b>Le</b> ho comprat<b>e</b>.`,
`Conosci Marta? Sì, la conosco.|Kennst du Marta? Ja, ich kenne sie.
Gli scrivo una lettera.|Ich schreibe ihm einen Brief.`, `
Il libro? ___ leggo stasera.|Lo|La|Gli|il libro: lo.
La mela? ___ mangio io.|La|Lo|Le|la mela: la.
___ scrivo un messaggio. (ihm)|Gli|Lo|Le|wem, Mann: gli.
Telefono a Marta: ___ telefono ora.|le|la|gli|wem, Frau: le.
Le chiavi? Le ho ___.|trovate|trovato|trovata|Partizip passt zu le chiavi.`);
  G('ci', 'B1', 'Das kleine Wort ci', 'Wenn du „dort“, „dorthin“ oder „daran“ sagst.', `
Ort: Vai a Roma? Sì, <b>ci</b> vado domani.
Mit pensare a, credere a: <b>Ci</b> penso = ich denke daran.
Feste Formen: <b>ci vuole</b> un'ora, <b>ci vogliono</b> due ore = man braucht
<b>ce la faccio</b> = ich schaffe es`,
`Ci vado domani.|Ich gehe morgen dorthin.
Ci vogliono due ore.|Man braucht zwei Stunden.`, `
Vai al mercato? Sì, ___ vado ora.|ci|ne|lo|dorthin: ci.
Ci ___ un'ora.|vuole|vogliono|vuoi|Einzahl: vuole.
Ci ___ tre giorni.|vogliono|vuole|volete|Mehrzahl: vogliono.
Non ___ credo! (daran)|ci|ne|gli|credere a: ci.
Non ce la ___ più!|faccio|posso|ho|ich schaffe es: ce la faccio.`);
  G('ne', 'B1', 'Das kleine Wort ne', 'Wenn du „davon“ oder „darüber“ sagst.', `
Menge: Quante mele vuoi? <b>Ne</b> voglio due. Das ne ist Pflicht!
Mit parlare di, avere bisogno di: <b>Ne</b> parliamo domani.
ci ersetzt a + Sache, <b>ne</b> ersetzt di + Sache`,
`Ne vorrei due.|Ich möchte zwei davon.
Ne parliamo domani.|Wir reden morgen darüber.`, `
Quanti gatti hai? ___ ho due.|Ne|Li|Ci|davon: ne.
Parli del film? Sì, ___ parlo.|ne|ci|lo|parlare di: ne.
Vuoi del pane? Sì, ___ voglio un po'.|ne|lo|ci|Menge: ne.
Pensi al lavoro? Sì, ___ penso sempre.|ci|ne|lo|pensare a: ci.
Non ___ ho bisogno.|ne|ci|lo|bisogno di: ne.`);
  G('partitivo', 'B1', 'etwas, ein paar: del, della, dei', 'Wenn du eine unbestimmte Menge meinst. Wie some im Englischen.', `
<b>del</b> pane, <b>della</b> carne, <b>dell'</b>acqua = etwas
<b>dei</b> libri, <b>degli</b> amici, <b>delle</b> mele = ein paar
Verneint fällt es weg: Non ho pane.
<b>alcuni / alcune</b> + Mehrzahl, <b>qualche</b> + <b>Einzahl</b>: qualche libro = ein paar Bücher`,
`Vorrei del pane.|Ich möchte etwas Brot.
Ho qualche domanda.|Ich habe ein paar Fragen.`, `
Vorrei ___ acqua.|dell'|del|di|acqua: dell'.
Compro ___ mele.|delle|dei|della|mele: delle.
Ho qualche ___.|amico|amici|amiche|qualche + Einzahl.
Ho ___ amici a Roma.|alcuni|qualche|alcuno|alcuni + Mehrzahl.
Non mangio ___.|carne|della carne|di carne|Verneint: ohne della.`);
  G('tempo', 'B1', 'seit, vor, in: da, fa, tra', 'Wenn du sagst, wie lange oder wann.', `
<b>da</b> + Gegenwart = seit: Imparo l'italiano <b>da</b> due anni.
<b>fa</b> nach der Zeit = vor: due anni <b>fa</b>
<b>tra / fra</b> = in (Zukunft): <b>tra</b> due giorni
<b>per</b> = lang: Ho dormito <b>per</b> otto ore.
<b>prima di</b>, <b>dopo</b>: prima di mangiare`,
`Abito qui da dieci anni.|Ich wohne seit zehn Jahren hier.
Torno tra un'ora.|Ich komme in einer Stunde zurück.`, `
Abito qui ___ tre anni. (seit)|da|per|fa|seit: da + Gegenwart.
Sono arrivato due giorni ___.|fa|da|tra|vor: fa steht hinten.
Il treno parte ___ dieci minuti.|tra|da|fa|in (Zukunft): tra.
___ qui da un mese. (ich arbeite)|Lavoro|Ho lavorato|Lavorerò|da + Gegenwart.
Prima ___ mangiare mi lavo le mani.|di|a|che|prima di + Grundform.`);
  G('mente', 'B1', 'Adverbien: -mente, bene, male', 'Wenn du sagst, wie jemand etwas tut.', `
Weibliche Form + <b>-mente</b>: lenta → lenta<b>mente</b>
Auf -e direkt: veloce → velocemente. Auf -le fällt das e weg: facile → facil<b>mente</b>
Ausnahmen: buono → <b>bene</b>, cattivo → <b>male</b>`,
`Parla lentamente.|Sie spricht langsam.
Hai dormito bene?|Hast du gut geschlafen?`, `
Pablo guida ___.|lentamente|lentomente|lenta|Weibliche Form + mente.
Canti molto ___.|bene|buono|buon|Beim Verb: bene.
Il vino è ___.|buono|bene|buon|Beim Nomen: buono.
Lo fa ___.|facilmente|facilemente|facile|-le verliert das e.
Oggi ho dormito ___.|male|cattivo|malo|Beim Verb: male.`);
  G('superl', 'B1', 'am besten, sehr sehr gut: -issimo', 'Wenn etwas alles andere übertrifft.', `
<b>il più</b> + Adjektiv <b>di</b>: la città più grande d'Italia. Der Artikel steht nur einmal.
<b>il migliore</b> der beste, <b>il peggiore</b> der schlechteste
Extrem: bello → bell<b>issimo</b>, caro → car<b>issimo</b>, bene → benissimo
Ausruf: <b>Che</b> bello! <b>Quanta</b> gente!`,
`È la casa più cara della strada.|Es ist das teuerste Haus der Straße.
La zuppa è buonissima.|Die Suppe ist richtig lecker.`, `
È l'albergo più caro ___ città.|della|che la|nella|Superlativ + di: della.
Ana è ___ più alta.|la|il|lo|weiblich: la più.
È il giorno ___ della mia vita. (beste)|migliore|meglio|più bene|buono → migliore.
La macchina è ___. (extrem teuer)|carissima|carissimo|molto carissima|la macchina, ohne molto.
___ bella casa!|Che|Come|Quale|Ausruf: che.`);
  G('ogni', 'B1', 'jeder, alle, niemand, nichts', 'Wenn du von allen, manchen oder keinem sprichst.', `
<b>ogni</b> + Einzahl, immer gleich: ogni giorno
<b>tutto il</b> giorno der ganze Tag, <b>tutti i</b> giorni jeden Tag
<b>nessuno</b> niemand, <b>niente</b> nichts, <b>mai</b> nie: hinter dem Verb immer mit <b>non</b>
<b>nessun</b> problema = kein einziges Problem. <b>qualcuno</b> jemand, <b>qualcosa</b> etwas`,
`Non ho visto nessuno.|Ich habe niemanden gesehen.
Lavoro tutti i giorni.|Ich arbeite jeden Tag.`, `
Corro ___ giorno.|ogni|tutti|tutto|jeden + Einzahl: ogni.
Lavoro ___ i giorni.|tutti|ogni|tutto|tutti i giorni.
Non ho mangiato ___.|niente|qualcosa|nessuno|nichts: niente.
___ c'è nessuno in casa.|Non|Ne|Mai|Hinter dem Verb: mit non.
Non c'è ___ problema.|nessun|nessuno|niente|Vor männlichem Nomen: nessun.`);
  G('imperativo', 'B1', 'Aufforderung: Parla! Prendi! Non andare!', 'Wenn du jemanden bittest, etwas zu tun.', `
du: -are → <b>-a</b>: parla! -ere, -ire → <b>-i</b>: prendi! dormi!
du, verneint: <b>non + Grundform</b>: Non parlare!
Sie: <b>parli! prenda! dorma! Scusi!</b> Wir: <b>andiamo!</b> Ihr: <b>parlate!</b>
Kurz: <b>va'! fa'! da'! di'! sta'!</b>, auch vai, fai
Pronomen hinten dran: Dimm<b>i</b>! Prendi<b>lo</b>!`,
`Apri la finestra, per favore.|Mach bitte das Fenster auf.
Non dimenticare la chiave!|Vergiss den Schlüssel nicht!`, `
___ la porta! (du)|Chiudi|Chiude|Chiudere|-ere: -i.
___ piano! (du)|Parla|Parli|Parlare|-are: -a.
Non ___ così veloce! (du)|parlare|parla|parli|Verneint: Grundform.
___ a casa! (wir)|Andiamo|Andate|Vanno|wir: andiamo.
Signora, ___ il treno!|prenda|prendi|prende|Sie: prenda.`);
  G('perche', 'B1', 'weil, deshalb, damit', 'Wenn du etwas begründest.', `
<b>perché</b> weil, mitten im Satz. <b>siccome</b> da, weil, am Satzanfang.
<b>perciò, quindi, per questo</b> deshalb
<b>per</b> + Grundform um … zu. <b>perché / affinché</b> + Congiuntivo damit.
<b>a causa di</b> wegen`,
`Siccome piove, resto a casa.|Weil es regnet, bleibe ich zu Hause.
Studio per parlare meglio.|Ich lerne, um besser zu sprechen.`, `
Non vengo ___ sono stanco.|perché|siccome|perciò|weil mitten im Satz: perché.
___ fa freddo, chiudo la finestra.|Siccome|Perciò|Quindi|Am Satzanfang: siccome.
Sono malato, ___ non lavoro.|perciò|perché|siccome|deshalb: perciò.
Lavoro ___ guadagnare soldi.|per|di|perché|um … zu: per.
L'aereo è in ritardo a causa ___ vento.|del|di il|al|a causa di + il = del.`);

  /* ---------- B2 ---------- */
  G('cond', 'B2', 'würde, könnte, möchte: Konditional', 'Für höfliche Bitten, Wünsche und Ratschläge.', `
Stamm wie im Futur + <b>-ei, -esti, -ebbe, -emmo, -este, -ebbero</b>: comprerei, dormirei
<b>vorrei</b> ich möchte, <b>potrei</b> ich könnte, <b>dovrei</b> ich sollte, <b>sarei</b> ich wäre, <b>avrei</b> ich hätte
Vergangen: avrei comprato, sarei andato
Vorsicht: compre<b>remo</b> = werden, compre<b>remmo</b> = würden`,
`Vorrei un caffè.|Ich möchte einen Kaffee.
Potresti aiutarmi?|Könntest du mir helfen?`, `
___ un gelato, per favore. (ich)|Vorrei|Voglierei|Vorrò|volere → vorrei.
___ aiutarmi? (du)|Potresti|Poteresti|Potessi|potere → potresti.
Noi ___ volentieri.|verremmo|verremo|veniremmo|würden kommen: doppeltes m.
Dovresti ___ di più.|dormire|dormi|dormito|dovresti + Grundform.
Al tuo posto, io ___ la verità.|direi|dicerei|dicessi|dire → direi.`);
  G('relativi', 'B2', 'Relativsätze: che, cui, chi', 'Wenn du etwas mit einem Nebensatz genauer beschreibst.', `
<b>che</b> für alles ohne Präposition: il libro <b>che</b> leggo
Nach Präposition <b>cui</b>: la casa <b>in cui</b> abito, l'amico <b>con cui</b> parlo
<b>chi</b> = wer, derjenige, der: Chi cerca, trova.
<b>quello che</b> = das, was. <b>il cui</b> = dessen
Förmlich: <b>il quale, la quale</b>`,
`Il film che ho visto era bello.|Der Film, den ich gesehen habe, war schön.
È l'amica con cui lavoro.|Das ist die Freundin, mit der ich arbeite.`, `
Il libro ___ leggo è nuovo.|che|cui|chi|Ohne Präposition: che.
La città in ___ abito è piccola.|cui|che|chi|Nach Präposition: cui.
___ cerca, trova.|Chi|Che|Cui|wer: chi.
Non capisco quello ___ dici.|che|cui|chi|das, was: quello che.
L'uomo con ___ parlo è il mio capo.|cui|che|il quale che|Nach con: cui.`);
  G('cong', 'B2', 'Der Congiuntivo: wann?', 'Nach Meinung, Wunsch, Zweifel und Gefühl. Immer nach che.', `
Auslöser: <b>credo che, penso che, voglio che, spero che, è importante che, ho paura che</b>
-are: parl<b>i</b>, parli, parli, parliamo, parliate, parl<b>ino</b>
-ere, -ire: prend<b>a</b>, prenda, prenda, prendiamo, prendiate, prend<b>ano</b>
<b>sia</b> essere, <b>abbia</b> avere, <b>vada</b> andare, <b>faccia</b> fare, <b>possa</b> potere, <b>venga</b> venire
Gleiche Person? Dann <b>di</b> + Grundform: Spero di venire.`,
`Credo che Ana sia a casa.|Ich glaube, dass Ana zu Hause ist.
Voglio che tu venga.|Ich will, dass du kommst.`, `
Credo che Pablo ___ stanco.|sia|è|siamo|credo che + Congiuntivo.
Voglio che tu ___ con me.|venga|vieni|venire|volere che: venga.
So che Ana ___ a Roma.|abita|abiti|abitare|Wissen ist sicher: kein Congiuntivo.
È importante che loro ___.|capiscano|capiscono|capire|è importante che + Congiuntivo.
Spero ___ vincere.|di|che|a|Gleiche Person: di + Grundform.`);
  G('verbprep', 'B2', 'Verben mit a oder di', 'Viele Verben brauchen vor der Grundform ein festes kleines Wort.', `
<b>a</b>: cominciare a, continuare a, imparare a, aiutare a, riuscire a, provare a, andare a
<b>di</b>: finire di, smettere di, cercare di, decidere di, dimenticare di, sperare di, avere bisogno di
<b>ohne</b>: volere, potere, dovere, sapere, preferire, piacere`,
`Comincio a capire.|Ich fange an zu verstehen.
Ho deciso di restare.|Ich habe beschlossen zu bleiben.`, `
Comincio ___ studiare.|a|di|per|cominciare a.
Ho finito ___ lavorare.|di|a|da|finire di.
Non riesco ___ dormire.|a|di|per|riuscire a.
Ho dimenticato ___ chiudere la porta.|di|a|per|dimenticare di.
Preferisco ___ a casa.|restare|di restare|a restare|preferire ohne Präposition.`);
  G('combinati', 'B2', 'me lo, te la, glielo', 'Wenn zwei Pronomen zusammenkommen: jemandem etwas.', `
Erst wem, dann was: <b>me lo, te lo, ce lo, ve lo</b>. Aus mi, ti, ci, vi wird me, te, ce, ve.
ihm, ihr, ihnen + es = <b>glielo, gliela, glieli, gliele, gliene</b>, ein Wort
An der Grundform: Puoi dar<b>melo</b>?`,
`Me lo dai?|Gibst du es mir?
Glielo dico domani.|Ich sage es ihm morgen.`, `
Il libro? ___ do domani. (dir)|Te lo|Ti lo|Lo te|ti + lo = te lo.
La lettera? ___ scrivo oggi. (ihr)|Gliela|Le la|La le|le + la = gliela.
Puoi dir___? (mir es)|melo|milo|lome|mi + lo = melo.
Il conto? Ce ___ porta il cameriere.|lo|la|li|il conto: lo.
Parlo a Pablo del film: ___ parlo stasera.|gliene|glielo|gli ne|gli + ne = gliene.`);
  G('generi', 'B2', 'Besondere Mehrzahl', 'Wenn die normale Regel nicht passt.', `
Körper: il dito → <b>le dita</b>, il braccio → <b>le braccia</b>, l'uovo → <b>le uova</b>
-co, -go oft mit h: il fuoco → i fuo<b>chi</b>, il lago → i la<b>ghi</b>. Aber: l'amico → gli ami<b>ci</b>
-ca, -ga immer mit h: l'amica → le ami<b>che</b>
Männlich auf -a: il problema → <b>i problemi</b>, il programma → i programmi
l'uomo → <b>gli uomini</b>, la mano → <b>le mani</b>`,
`Compro sei uova.|Ich kaufe sechs Eier.
Gli uomini parlano.|Die Männer reden.`, `
un uovo, due ___|uova|uovi|uove|l'uovo → le uova.
l'amico, gli ___|amici|amichi|amicos|Ausnahme ohne h.
l'amica, le ___|amiche|amice|amici|-ca → -che.
___ problema è grande.|Il|La|Lo|-ma aus dem Griechischen: männlich.
l'uomo, gli ___|uomini|uomi|uomos|Unregelmäßig: uomini.`);
  G('alterati', 'B2', 'Verkleinern und vergrößern: -ino, -one', 'Wenn etwas klein und lieb oder groß klingen soll.', `
<b>-ino, -ina</b> klein: gatto → gatt<b>ino</b>, casa → cas<b>ina</b>
<b>-one</b> groß: libro → libr<b>one</b>
<b>-accio</b> schlecht: parola → parol<b>accia</b> = Schimpfwort
<b>un attimino</b> = ein klitzekleiner Moment`,
`Hanno un gattino.|Sie haben ein Kätzchen.
Non dire parolacce!|Sag keine Schimpfwörter!`, `
un gatto piccolo = un ___|gattino|gattone|gattaccio|klein: -ino.
una casa piccola = una ___|casina|casino|casone|weiblich: -ina.
un libro molto grande = un ___|librone|librino|libraccio|groß: -one.
una brutta parola = una ___|parolaccia|parolina|parolona|schlecht: -accia.
Aspetta un ___. (Momentchen)|attimino|attimone|attimaccio|klein: -ino.`);
  G('passivo', 'B2', 'Passiv: viene fatto, è stato fatto', 'Wenn wichtig ist, was passiert, und nicht, wer es tut.', `
<b>essere</b> + Partizip: La casa <b>è venduta</b>. <b>venire</b> + Partizip betont den Vorgang: La porta <b>viene chiusa</b>.
Vergangenheit nur mit essere: La lettera <b>è stata scritta</b>.
von wem: <b>da</b>: da Pablo, dal capo
<b>va fatto</b> = muss gemacht werden`,
`Il ponte è stato costruito nel 1900.|Die Brücke wurde 1900 gebaut.
Il tubo va controllato.|Das Rohr muss geprüft werden.`, `
La casa è stata ___.|venduta|venduto|vendere|Partizip passt zu la casa.
Il libro è stato scritto ___ Marta.|da|di|per|von wem: da.
Ogni giorno la porta ___ chiusa alle otto.|viene|va a|ha|Vorgang: venire.
Il motore ___ controllato. (muss werden)|va|ha|fa|andare + Partizip = muss.
I tubi sono ___ saldati.|stati|stato|state|Partizip passt zu i tubi.`);

  /* ---------- C1 ---------- */
  G('se', 'C1', 'Wenn-Sätze mit se', 'Für Bedingungen: real, unwahrscheinlich, unmöglich.', `
Real: <b>Se ho</b> tempo, <b>vengo / verrò</b>.
Unwahrscheinlich: <b>Se avessi</b> tempo, <b>verrei</b>.
Vergangen: <b>Se avessi avuto</b> tempo, <b>sarei venuto</b>.
Nie Konditional direkt nach se: <s>se avrei</s>
Umgangssprachlich: Se lo sapevo, non venivo.`,
`Se piove, restiamo a casa.|Wenn es regnet, bleiben wir zu Hause.
Se fossi ricco, viaggerei.|Wenn ich reich wäre, würde ich reisen.`, `
Se ___ tempo, verrei.|avessi|avrei|ho|se + Congiuntivo imperfetto.
Se fossi in te, ___ la verità.|direi|dicessi|dico|Hauptsatz: Konditional.
Se domani piove, ___ a casa. (wir)|restiamo|resteremmo|restassimo|Real: Gegenwart oder Futur.
Se l'avessi saputo, ___ venuto.|sarei|fossi|sono|Vergangen: sarei + Partizip.
Se Ana ___ qui, sarei felice.|fosse|sarebbe|è stata|se + fosse.`);
  G('si', 'C1', 'man: das unpersönliche si', 'Wenn du „man“ sagst oder keine Person nennen willst.', `
<b>si</b> + Verb Einzahl: Qui <b>si mangia</b> bene.
Mit Mehrzahl passt sich das Verb an: <b>Si vendono</b> case.
Bei sich-Verben: <b>ci si</b> alza presto
Adjektiv danach in der Mehrzahl: Quando <b>si è stanchi</b>, si dorme.`,
`Qui si mangia bene.|Hier isst man gut.
Come si dice in italiano?|Wie sagt man auf Italienisch?`, `
Come si ___ in italiano?|dice|dicono|dici|man sagt: si dice.
Qui si ___ case.|vendono|vende|vendi|Mehrzahl: si vendono.
In vacanza ___ si alza tardi.|ci|si|vi|sich-Verb: ci si.
Quando si è ___, si dorme bene.|stanchi|stanco|stanca|Adjektiv in der Mehrzahl.
Da qui ___ vede il mare.|si|ci|uno si|man sieht: si vede.`);
  G('indiretto', 'C1', 'Indirekte Rede', 'Wenn du wiedergibst, was jemand gesagt hat.', `
Einleitung in der Vergangenheit verschiebt die Zeit:
Gegenwart → <b>Imperfetto</b>: «Sono stanco» → Ha detto che <b>era</b> stanco.
Passato prossimo → <b>Trapassato</b>: Ha detto che <b>aveva mangiato</b>.
Futur → <b>condizionale passato</b>: Ha detto che <b>sarebbe venuto</b>.
Aufforderung: <b>di</b> + Grundform. oggi → quel giorno, domani → il giorno dopo`,
`Ha detto che era stanca.|Sie sagte, dass sie müde war.
Mi ha chiesto di aspettare.|Er bat mich zu warten.`, `
«Ho fame.» Ha detto che ___ fame.|aveva|ha avuto|avrebbe|Gegenwart → Imperfetto.
«Ho visto Ana.» Ha detto che ___ visto Ana.|aveva|ha|avrà|→ Trapassato.
«Verrò.» Ha detto che ___ venuto.|sarebbe|sarà|era|Futur → condizionale passato.
Mi ha detto ___ aspettare.|di|che|a|Aufforderung: di.
Ha detto che sarebbe partito il giorno ___. (domani)|dopo|domani|prossimo|domani → il giorno dopo.`);
  G('congimp', 'C1', 'Congiuntivo imperfetto: fossi, avessi', 'Für Wünsche, Irreales und nach einem Hauptsatz in der Vergangenheit.', `
parl<b>assi, assi, asse, assimo, aste, assero</b>; prend<b>essi</b>; dorm<b>issi</b>
Unregelmäßig: <b>fossi</b> essere, <b>facessi</b> fare, <b>dicessi</b> dire, <b>stessi</b> stare, <b>dessi</b> dare
<b>Vorrei che tu venissi.</b> Nach vorrei immer diese Form.
<b>come se</b>, <b>magari</b>: Magari fosse vero!`,
`Vorrei che fosse qui.|Ich wünschte, er wäre hier.
Magari fosse vero!|Wäre es doch wahr!`, `
Vorrei che tu ___ qui.|fossi|sia|sei|vorrei che + Congiuntivo imperfetto.
Parla come se ___ tutto.|sapesse|sa|saprebbe|come se: immer diese Form.
Magari ___ più tempo! (ich)|avessi|avrei|ho|magari + Congiuntivo.
Pensavo che Ana ___ a Roma.|fosse|sia|sarà|Vergangenheit: fosse.
Volevo che loro lo ___.|facessero|facciano|fanno|fare → facessero.`);
  G('connettivi', 'C1', 'Verbinder mit Congiuntivo', 'Wenn du Gedanken elegant verknüpfst.', `
Mit Congiuntivo: <b>benché, sebbene, nonostante</b> obwohl, <b>affinché</b> damit, <b>purché, a patto che</b> vorausgesetzt, <b>prima che</b> bevor, <b>senza che</b> ohne dass, <b>a meno che non</b> es sei denn
Ohne: <b>anche se</b> obwohl, <b>dato che, visto che</b> da, <b>dopo che</b> nachdem
Gleiche Person: <b>prima di, senza</b> + Grundform`,
`Benché sia tardi, lavora ancora.|Obwohl es spät ist, arbeitet er noch.
Vengo, purché tu paghi.|Ich komme, vorausgesetzt du zahlst.`, `
Benché ___ tardi, esco.|sia|è|sarebbe|benché + Congiuntivo.
Anche se ___ tardi, esco.|è|sia|fosse stato|anche se + normale Form.
Esci prima che ___.|piova|piove|pioverà|prima che + Congiuntivo.
È uscito senza ___.|salutare|saluti|che salutare|Gleiche Person: Grundform.
Vengo a patto che tu mi ___.|aiuti|aiuterai|aiutare|a patto che + Congiuntivo.`);
  G('supposizione', 'C1', 'Vermuten mit Futur und dovere', 'Wenn du etwas nur annimmst: wohl, wahrscheinlich.', `
Jetzt: <b>Saranno</b> le tre. = Es ist wohl drei.
Vergangen: <b>Avrà dimenticato</b>. = Er hat es wohl vergessen.
Ziemlich sicher: <b>Deve essere</b> stanco.
Gerücht in der Zeitung: Il presidente <b>sarebbe</b> malato.`,
`Saranno le dieci.|Es ist wohl zehn Uhr.
Avrà perso il treno.|Er hat wohl den Zug verpasst.`, `
Non risponde. ___. (schläft wohl)|Dormirà|Dorma|Dormisse|Vermutung jetzt: Futur.
Dov'è Pablo? ___ perso il treno.|Avrà|Abbia|Avesse|Vermutung vergangen: avrà.
Che ore sono? ___ le otto. (wohl)|Saranno|Sarebbero state|Siano|wohl: saranno.
___ essere stanca, ha lavorato molto.|Deve|Devi|Debba|muss wohl: deve.
Secondo i giornali, l'attore ___ malato. (soll sein)|sarebbe|sia|fosse|Gerücht: Konditional.`);
  G('accordo', 'C1', 'Partizip: wann passt sich die Endung an?', 'Eine typische Fehlerquelle, auch für Fortgeschrittene.', `
Mit <b>essere</b>: immer. Le ragazze sono partit<b>e</b>.
Mit <b>avere</b>: normal nie. Ho comprato le mele.
Ausnahme: <b>lo, la, li, le, ne</b> davor: <b>Le</b> ho comprat<b>e</b>. <b>Ne</b> ho mangiat<b>e</b> due.
Modalverb übernimmt gern essere: Sono dovuto andare.`,
`Le mele? Le ho mangiate.|Die Äpfel? Ich habe sie gegessen.
Le ragazze sono partite.|Die Mädchen sind abgereist.`, `
Marta e Ana sono ___.|arrivate|arrivati|arrivato|essere + nur Frauen: -e.
Ho ___ le mele.|comprato|comprate|comprata|avere: unverändert.
Le mele? Le ho ___.|comprate|comprato|comprati|le davor: -e.
Ana si è ___ le mani.|lavata|lavato|lavati|sich-Verb: passt zu Ana.
Quante mele hai mangiato? Ne ho ___ due.|mangiate|mangiato|mangiata|ne davor: passt zu mele.`);

  /* ---------- C2 ---------- */
  G('remoto', 'C2', 'Passato remoto: die Erzählzeit', 'In Büchern, Geschichte und im Süden Italiens auch im Alltag. Du musst es vor allem verstehen.', `
parl<b>ai, asti, ò, ammo, aste, arono</b>; dorm<b>ii, isti, ì, immo, iste, irono</b>
<b>fui, fosti, fu, fummo, foste, furono</b> essere. <b>ebbi, ebbe, ebbero</b> avere
Unregelmäßig nur bei io, lui, loro: <b>feci, fece, fecero</b>; <b>dissi, disse</b>; <b>scrissi, scrisse</b>; <b>venni, venne</b>; <b>vidi, vide</b>`,
`Dante nacque a Firenze.|Dante wurde in Florenz geboren.
Il re morì nel 1900.|Der König starb 1900.`, `
Il re ___ nel 1900.|morì|moriva|muore|Abgeschlossen, fern: morì.
La donna ___ una lettera. (scrivere)|scrisse|scrivé|scriveva|scrivere → scrisse.
Loro ___ felici. (essere)|furono|furono stati|fu|sie: furono.
«Non lo so», ___ il vecchio.|disse|dicé|dissi|dire → disse.
Un giorno ___ una donna. (venire)|venne|venì|venni|venire → venne.`);
  G('concordanza', 'C2', 'Zeitenfolge im Congiuntivo', 'Wenn du im Nebensatz die richtige der vier Formen suchst.', `
Hauptsatz jetzt: gleichzeitig <b>sia</b>, vorher <b>sia stato</b>: Credo che sia partito.
Hauptsatz vergangen: gleichzeitig <b>fosse</b>, vorher <b>fosse stato</b>: Credevo che fosse partito.
Später, vom Damals gesehen: <b>sarebbe</b> + Partizip: Credevo che sarebbe venuto.
Nach <b>vorrei</b>: wie Vergangenheit`,
`Credo che sia già partita.|Ich glaube, sie ist schon abgereist.
Credevo che fosse già partita.|Ich glaubte, sie sei schon abgereist.`, `
Credo che Ana ___ già partita.|sia|fosse|sarebbe|Hauptsatz jetzt, vorher: sia.
Credevo che Ana ___ già partita.|fosse|sia|è|Hauptsatz vergangen: fosse.
Pensavo che ___ venuto il giorno dopo.|sarebbe|sarà|sia|Zukunft von damals: sarebbe.
Vorrei che tu me l'___ detto prima.|avessi|abbia|avresti|Nach vorrei: avessi.
Spero che voi ___ dormito bene.|abbiate|aveste|avete|Hauptsatz jetzt: abbiate.`);
  G('congfine', 'C2', 'Congiuntivo: Feinheiten', 'Wenn du feine Unterschiede ausdrücken willst.', `
Cerco una casa che <b>ha</b> un giardino (kenne ich), che <b>abbia</b> un giardino (irgendeine)
Nach Superlativ: il libro più bello che io <b>abbia</b> mai letto
Vorangestellt: <b>Che sia</b> vero, lo so.
<b>chiunque, qualunque, ovunque</b> + Congiuntivo: chiunque sia
<b>Che venga</b> pure! = Soll er doch kommen!`,
`È il film più bello che io abbia mai visto.|Es ist der schönste Film, den ich je gesehen habe.
Chiunque sia, non aprire.|Wer es auch sei, mach nicht auf.`, `
Cerco qualcuno che ___ il tedesco. (irgendwen)|parli|parla|parlano|Unbekannt: Congiuntivo.
È il libro più bello che io ___ mai letto.|abbia|ho|avrò|Nach Superlativ: Congiuntivo.
Chiunque ___, non aprire.|sia|è|sarebbe|chiunque + Congiuntivo.
Che Ana ___ ragione, è chiaro.|abbia|ha avuto|avrà|Vorangestellter che-Satz.
Ovunque tu ___, ti trovo.|vada|vai|andrai|ovunque + Congiuntivo.`);
  G('gerundio', 'C2', 'Gerundium und Partizip verkürzen', 'Wenn du zwei Sätze elegant zu einem machst.', `
Gleichzeitig oder Grund: <b>Uscendo</b>, ho visto Ana.
Vorher: <b>Avendo finito</b> il lavoro, sono uscito.
Partizip: <b>Finito</b> il lavoro, sono uscito. <b>Arrivata</b> a casa, Ana ha mangiato.
<b>dopo aver</b> + Partizip, <b>dopo essere</b> + Partizip
<b>pur</b> + Gerundium = obwohl: Pur essendo stanco, lavora.`,
`Finito il lavoro, sono andato a casa.|Nach der Arbeit ging ich nach Hause.
Pur essendo ricco, è modesto.|Obwohl er reich ist, ist er bescheiden.`, `
___ di casa, ho visto Ana. (beim Hinausgehen)|Uscendo|Uscito da|Uscire|Gleichzeitig: Gerundium.
___ finito il lavoro, sono uscito.|Avendo|Essendo|Avere|finire mit avere: avendo.
Pur ___ stanco, lavora ancora.|essendo|avendo|sia|obwohl: pur essendo.
Dopo ___ mangiato, dormo.|aver|essere|avendo|dopo aver + Partizip.
___ a casa, Ana ha cucinato.|Arrivata|Arrivato|Arrivare|Partizip passt zu Ana.`);
  G('rilievo', 'C2', 'Betonen: È Ana che …, Il caffè lo prendo dopo', 'Wenn du einen Teil des Satzes hervorhebst. Sehr typisch im gesprochenen Italienisch.', `
Spaltsatz: <b>È</b> Ana <b>che</b> ha chiamato. = Ana hat angerufen, niemand sonst.
Etwas nach vorn ziehen und mit Pronomen wiederholen: Il caffè <b>lo</b> prendo dopo.
Di questo <b>ne</b> parliamo domani. A Roma <b>ci</b> vado spesso.
Subjekt ans Ende: Pago <b>io</b>!`,
`È Ana che ha chiamato.|Ana war es, die angerufen hat.
Il caffè lo prendo dopo.|Den Kaffee nehme ich später.`, `
È Pablo ___ ha chiamato.|che|cui|chi|Spaltsatz: è … che.
Il pane ___ compro io.|lo|ne|ci|Wiederholt il pane: lo.
Di questo ___ parliamo domani.|ne|ci|lo|di … → ne.
A Roma ___ vado spesso.|ci|ne|la|a … → ci.
Oggi pago ___!|io|mi|me|Betontes Subjekt am Ende.`);
  G('stile', 'C2', 'Förmlich oder locker?', 'Wenn du Briefe, Verträge oder E-Mails schreibst.', `
locker → förmlich: perché → <b>poiché</b>, però → <b>tuttavia</b>, dopo → <b>in seguito</b>, fare → <b>effettuare</b>, avere → <b>disporre di</b>
Nominalstil: dopo che è arrivato → <b>dopo il suo arrivo</b>
Anrede: <b>Gentile signora</b>, Schluss: <b>Cordiali saluti</b>
<b>La prego di</b> + Grundform = Ich bitte Sie, zu …`,
`La prego di confermare l'appuntamento.|Ich bitte Sie, den Termin zu bestätigen.
In attesa di una sua risposta, cordiali saluti.|In Erwartung Ihrer Antwort, mit freundlichen Grüßen.`, `
La prego ___ rispondere presto.|di|a|che|pregare di.
___ signora Rossi, grazie per la sua lettera.|Gentile|Ciao|Ehi|Förmliche Anrede.
Vogliamo ___ il pagamento domani. (förmlich)|effettuare|fare su|mettere|förmlich für fare.
Il prezzo è alto; ___, accettiamo. (förmlich)|tuttavia|ma però|siccome|förmlich für però.
Dopo il suo ___ abbiamo cenato.|arrivo|arrivare|arrivato|Nominalstil.`);
})(typeof window !== 'undefined' ? window : globalThis);
