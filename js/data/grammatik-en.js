/* Englische Grammatik. Aufbau wie grammatik-es.js */
(function (root) {
  const G = root.GRAMMAR = root.GRAMMAR || [];
  const g = (id, level, title, when, body, ex, qs) => G.push({ id, lang: 'en', level, title, when, body, ex, qs });

  g('en-be', 'A1', 'to be: am, is, are', 'Für „sein“: wer, was, wie oder wo jemand ist – und auch fürs Alter.',
    `<p>I <b>am</b> · you <b>are</b> · he/she/it <b>is</b> · we/you/they <b>are</b></p><p>Kurz: I'm, you're, he's. Verneint: isn't, aren't. Frage: <b>Are</b> you ready?</p>`,
    [["I'm 30 years old.", 'Ich bin 30 Jahre alt.']], `
She ___ my sister.|is|are|am|he/she/it: is.
We ___ from Germany.|are|is|am|we: are.
___ you tired?|Are|Is|Do|Frage mit to be: kein do.
I ___ 25 years old.|am|have|is|Alter mit to be, nicht mit have.
They ___ at home.|aren't|isn't|don't|they: aren't.`);
  g('en-artikel', 'A1', 'a, an, the – oder nichts', 'a/an = irgendein; the = ein bestimmtes; kein Artikel bei allgemeinen Aussagen.',
    `<ul><li><b>a</b> vor Konsonantenklang: a car, a university.</li><li><b>an</b> vor Vokalklang: an apple, an hour.</li><li>Ohne Artikel: I like music. Dogs are loyal.</li><li>Beruf immer mit Artikel: She is <b>a</b> doctor.</li></ul>`,
    [['He is an engineer.', 'Er ist Ingenieur.']], `
She is ___ engineer.|an|a|–|Vokalklang: an.
It takes ___ hour.|an|a|the|Das h ist stumm: an hour.
He goes to ___ university.|a|an|–|Gesprochen „ju-“: a university.
Close ___ door, please.|the|a|an|Eine bestimmte Tür: the.
I love ___ music.|–|the|a|Allgemeine Aussage: kein Artikel.`);
  g('en-simple', 'A1', 'Simple Present', 'Für Gewohnheiten, Fakten und Fahrpläne. Signalwörter: always, often, every day, never.',
    `<p>Bei <b>he/she/it</b> kommt ein <b>-s</b>: she works, he goes.</p><p>Frage und Verneinung mit <b>do/does</b>: Do you work? She doesn't work.</p>`,
    [['She works every day.', 'Sie arbeitet jeden Tag.']], `
He ___ coffee every morning.|drinks|drink|drinking|he/she/it: das -s muss mit.
___ you speak English?|Do|Are|Does|Frage mit do.
She ___ like fish.|doesn't|don't|isn't|she: doesn't.
Does he ___ here?|work|works|working|Nach does kein -s mehr.
They ___ in Berlin.|live|lives|living|they: ohne -s.`);
  g('en-cont', 'A2', 'Simple oder Continuous?', 'Continuous (am/is/are + -ing) für das, was gerade jetzt passiert, vorübergehend ist oder fest geplant ist.',
    `<ul><li>Gewohnheit: I <b>work</b> in an office.</li><li>Gerade: I <b>am working</b> right now.</li><li>Zustandsverben stehen fast nie in -ing: know, like, want, need, believe.</li></ul>`,
    [["I'm cooking right now.", 'Ich koche gerade.']], `
Look! It ___.|is raining|rains|rain|Gerade jetzt: Continuous.
I usually ___ at eight.|get up|am getting up|gets up|usually: Simple Present.
I ___ what you mean.|know|am knowing|knowing|know ist ein Zustandsverb.
She ___ dinner at the moment.|is making|makes|make|at the moment: Continuous.
We ___ to Spain next week.|are flying|flies|fly yesterday|Fester Plan: Continuous.`);
  g('en-past', 'A2', 'Simple Past', 'Für Abgeschlossenes mit Zeitpunkt: yesterday, last week, in 2020, ago.',
    `<p>Regelmäßig <b>-ed</b>: worked. Unregelmäßig: went, had, saw, bought.</p><p>Frage und Verneinung mit <b>did</b> + Grundform: Did you go? I didn't go.</p>`,
    [['I went home at ten.', 'Ich ging um zehn nach Hause.']], `
We ___ to London last year.|went|go|have gone|last year: Simple Past.
Did you ___ him?|see|saw|seen|Nach did steht die Grundform.
I ___ buy it.|didn't|don't yesterday|wasn't|Verneinung: didn't + Grundform.
She ___ me two days ago.|called|calls|has called|ago: Simple Past.
They ___ at home yesterday.|were|was|did|they: were.`);
  g('en-menge', 'A2', 'some/any, much/many', 'some in Aussagen und Angeboten, any in Fragen und Verneinungen. many für Zählbares, much für Nichtzählbares.',
    `<ul><li>I have <b>some</b> money. I don't have <b>any</b> money.</li><li>how <b>many</b> books / how <b>much</b> water</li><li>a few (zählbar) / a little (nicht zählbar)</li><li>Nie Mehrzahl: information, advice, furniture, news.</li></ul>`,
    [['Would you like some tea?', 'Möchtest du Tee?']], `
I don't have ___ time.|any|some|many|Verneinung: any.
How ___ people came?|many|much|any|Zählbar: many.
How ___ does it cost?|much|many|long|Preis: how much.
Would you like ___ coffee?|some|any|many|Angebot: some.
Can you give me some ___?|advice|advices|an advice|advice hat keine Mehrzahl.`);
  g('en-vergleich', 'A2', 'Vergleiche', 'Wenn du Dinge vergleichst: größer, am größten, so groß wie.',
    `<ul><li>Kurz: big – bigg<b>er</b> – the bigg<b>est</b></li><li>Lang: <b>more</b> expensive – the <b>most</b> expensive</li><li>good – better – best; bad – worse – worst</li><li>als = <b>than</b>; so … wie = <b>as … as</b></li></ul>`,
    [['She is taller than me.', 'Sie ist größer als ich.']], `
My car is ___ than yours.|faster|more fast|fastest|Kurzes Adjektiv: -er.
This is the ___ hotel in town.|most expensive|expensivest|more expensive|Langes Adjektiv: most.
He is as tall ___ me.|as|than|like|as … as = so … wie.
Today is ___ than yesterday.|worse|badder|worst|bad, worse, worst.`);
  g('en-perfect', 'B1', 'Present Perfect oder Past?', 'Present Perfect (have/has + 3. Form), wenn der Zeitpunkt egal ist oder es bis jetzt andauert. Mit genauer Zeitangabe: Simple Past.',
    `<ul><li>Erfahrung: I <b>have been</b> to Rome.</li><li>Bis jetzt: I <b>have lived</b> here <b>for</b> ten years / <b>since</b> 2016.</li><li>Mit Zeitpunkt: I <b>went</b> to Rome in 2019.</li><li>Signalwörter Perfect: ever, never, yet, already, just, since, for.</li></ul><p>Falle: „Ich wohne seit zehn Jahren hier“ heißt nicht <i>I live here since …</i></p>`,
    [['Have you ever been to Peru?', 'Warst du schon mal in Peru?']], `
I ___ here since 2016.|have lived|live|lived|since mit Bezug bis jetzt: Present Perfect.
I ___ him yesterday.|saw|have seen|see|yesterday: Simple Past.
___ you ever eaten snails?|Have|Did|Do|ever: Present Perfect.
She has worked here ___ five years.|for|since|from|Zeitraum: for.
I haven't finished ___.|yet|already|since|Verneinung „noch nicht“: yet.
When ___ you arrive?|did|have|has|When fragt nach dem Zeitpunkt: Simple Past.`);
  g('en-futur', 'B1', 'will oder going to?', 'going to = Plan oder sichtbares Anzeichen. will = spontane Entscheidung, Versprechen, Vermutung.',
    `<ul><li>I'm <b>going to</b> learn Spanish. (Vorsatz)</li><li>Wait, I<b>'ll</b> help you. (spontan)</li><li>Look at the clouds: it's <b>going to</b> rain.</li></ul>`,
    [["I'll call you later.", 'Ich rufe dich später an.']], `
The phone is ringing. – I ___ get it!|'ll|'m going to|am|Spontane Entscheidung: will.
Look at those clouds! It ___ rain.|is going to|will maybe have|shall|Sichtbares Anzeichen: going to.
I promise I ___ tell anyone.|won't|don't|'m not|Versprechen: will/won't.
We've decided: we ___ move to Spain.|are going to|will to|shall to|Fester Plan: going to.`);
  g('en-modal', 'B1', 'Modalverben', 'Für Pflicht, Erlaubnis, Rat und Möglichkeit.',
    `<ul><li><b>must / have to</b> = müssen</li><li><b>mustn't</b> = nicht dürfen (!)</li><li><b>don't have to / needn't</b> = nicht müssen</li><li><b>should</b> = sollte</li><li><b>may / might</b> = könnte vielleicht</li></ul>`,
    [["You mustn't smoke here.", 'Du darfst hier nicht rauchen.']], `
You ___ touch that, it's dangerous!|mustn't|don't have to|needn't|Verbot: mustn't = nicht dürfen.
It's Sunday, you ___ work.|don't have to|mustn't|can|Nicht nötig: don't have to.
You look ill. You ___ see a doctor.|should|would|might to|Rat: should.
He ___ be at home, I'm not sure.|might|must to|has|Vermutung: might.
She can ___ well.|swim|to swim|swims|Nach Modalverben steht die Grundform ohne to.`);
  g('en-if', 'B2', 'Conditionals 0–3', 'Für Bedingungen: immer wahr, realistisch, unwahrscheinlich, unmöglich (vorbei).',
    `<ul><li>0: If you heat ice, it <b>melts</b>.</li><li>1: If it <b>rains</b>, we <b>will stay</b>.</li><li>2: If I <b>had</b> time, I <b>would go</b>.</li><li>3: If I <b>had known</b>, I <b>would have called</b>.</li></ul><p>Merksatz: Im if-Teil steht normalerweise kein will und kein would.</p>`,
    [['If I were you, I would wait.', 'An deiner Stelle würde ich warten.']], `
If it ___ tomorrow, we'll stay home.|rains|will rain|rained|Typ 1: Present im if-Satz.
If I ___ rich, I would travel.|were|am|would be|Typ 2: Past im if-Satz.
If she had asked, I ___ helped.|would have|will have|had|Typ 3: would have + 3. Form.
If you heat water, it ___.|boils|would boil|boiled|Allgemeine Wahrheit: Typ 0.
What would you do if you ___ the lottery?|won|win|would win|Typ 2: Past.`);
  g('en-passiv', 'B2', 'Passiv', 'Wenn wichtig ist, was geschieht, und nicht, wer es tut – typisch in Technik, Berichten, Nachrichten.',
    `<p>Form von <b>be</b> + 3. Form: is made, was built, has been tested, will be deployed, is being repaired.</p>`,
    [['The bridge was built in 1900.', 'Die Brücke wurde 1900 gebaut.']], `
The code ___ reviewed yesterday.|was|is|has|yesterday: was.
The pipe has ___ replaced.|been|being|be|Present Perfect Passiv: has been.
English is ___ all over the world.|spoken|spoke|speaking|3. Form: spoken.
The system is ___ updated right now.|being|been|be|Gerade jetzt: is being.
The tests will ___ run tonight.|be|been|being|will be + 3. Form.`);
  g('en-gerund', 'B2', '-ing oder to?', 'Manche Verben verlangen -ing, andere to – bei einigen ändert sich die Bedeutung.',
    `<ul><li>-ing nach: enjoy, avoid, finish, suggest, mind, keep und nach Präpositionen.</li><li>to nach: want, decide, hope, plan, refuse, offer.</li><li><b>stop doing</b> = aufhören; <b>stop to do</b> = anhalten, um zu tun.</li><li><b>used to do</b> = früher immer; <b>be used to doing</b> = gewohnt sein.</li></ul>`,
    [['I look forward to seeing you.', 'Ich freue mich darauf, dich zu sehen.']], `
I enjoy ___ new languages.|learning|to learn|learn|enjoy + -ing.
She decided ___ the job.|to take|taking|take|decide + to.
I look forward to ___ you.|seeing|see|saw|to ist hier Präposition: -ing.
He stopped ___ years ago.|smoking|to smoke|smoke|Mit etwas aufhören: stop + -ing.
I'm not used to ___ up early.|getting|get|got|be used to + -ing.`);
  g('en-relativ', 'B2', 'Relativsätze', 'who für Personen, which für Dinge, that für beides (ohne Komma), whose für Besitz.',
    `<ul><li>The man <b>who</b> called … / the car <b>which</b> …</li><li>Ist das Pronomen Objekt, darf es weg: the book (that) I read.</li><li>Mit Komma = Zusatzinfo, dann nie that.</li></ul>`,
    [['The woman whose car was stolen.', 'Die Frau, deren Auto gestohlen wurde.']], `
The man ___ lives here is nice.|who|which|whose|Person: who.
My car, ___ is old, still runs.|which|that|who|Mit Komma: which, nicht that.
The girl ___ brother I know.|whose|who|which|Besitz: whose.
The book ___ I read was great.|that|who|what|Ding: that oder which, nie what.`);
  g('en-pastperf', 'C1', 'Past Perfect & Erzählzeiten', 'Wenn etwas vor einem anderen Ereignis der Vergangenheit passiert war.',
    `<ul><li><b>had</b> + 3. Form: The train <b>had left</b> when I arrived.</li><li>Verlauf: I <b>was sleeping</b> when the phone rang.</li><li>Dauer davor: I <b>had been waiting</b> for an hour.</li></ul>`,
    [['I had already eaten.', 'Ich hatte schon gegessen.']], `
When we arrived, the film ___ already started.|had|has|was|Vorher passiert: Past Perfect.
I ___ when the phone rang.|was sleeping|slept all|have slept|Hintergrundhandlung: Past Continuous.
She had been ___ for hours.|waiting|waited|wait|had been + -ing.
I realised I ___ my keys.|had forgotten|have forgotten|forget|Früher als realised: Past Perfect.`);
  g('en-reported', 'C1', 'Indirekte Rede', 'Wenn du wiedergibst, was jemand gesagt hat. Nach said/told rückt die Zeit meist eine Stufe zurück.',
    `<ul><li>am → <b>was</b>; will → <b>would</b>; can → <b>could</b>; have done → <b>had done</b></li><li>Fragen werden zu normaler Wortstellung: She asked where I <b>was</b>.</li><li>tell + Person, say ohne Person.</li><li>Zeitwörter: tomorrow → the next day.</li></ul>`,
    [['He said he was tired.', 'Er sagte, er sei müde.']], `
"I'm ill." → She said she ___ ill.|was|is being|were been|am wird zu was.
"I'll call." → He said he ___ call.|would|will have|shall|will wird zu would.
She asked me where I ___.|lived|did live|do live|Indirekte Frage: normale Wortstellung ohne do.
He ___ me that he was late.|told|said|spoke|Mit Person: tell.
She asked ___ I was ready.|if|that|what|Ja/Nein-Frage: if oder whether.`);
  g('en-wish', 'C1', 'wish, would rather, it’s time', 'Für Wünsche und Bedauern über Dinge, die nicht so sind.',
    `<ul><li>Jetzt: I wish I <b>had</b> more time.</li><li>Vergangen: I wish I <b>had studied</b>.</li><li>Ärger: I wish you <b>would stop</b>.</li><li>It's (high) time we <b>left</b>. I'd rather you <b>didn't</b>.</li></ul>`,
    [['I wish I could fly.', 'Ich wünschte, ich könnte fliegen.']], `
I wish I ___ more time.|had|have|would have had|Wunsch für jetzt: Past.
I wish I ___ harder for the exam last year.|had studied|studied now|would study|Bedauern: Past Perfect.
It's high time we ___.|left|leave|leaving|it's time + Past.
I'd rather you ___ that.|didn't do|don't do|not do|would rather + Person + Past.`);
  g('en-inversion', 'C2', 'Inversion & Betonung', 'Für formellen, eindringlichen Stil in Reden, Essays und Berichten.',
    `<p>Steht ein verneinender oder einschränkender Ausdruck vorn, dreht sich die Wortstellung wie in einer Frage:</p><ul><li><b>Never have I</b> seen … · <b>Rarely do we</b> … · <b>Not only did he</b> …, but …</li><li><b>Had I</b> known = If I had known. <b>Should you</b> need help = If you need help.</li><li>Spaltsatz: <b>It was</b> Anna <b>who</b> … / <b>What I need is</b> …</li></ul>`,
    [['Rarely do we see such quality.', 'Selten sehen wir solche Qualität.']], `
Never ___ such a mess.|have I seen|I have seen|I saw|Nach never am Satzanfang: Inversion.
Not only ___ late, but he also forgot the key.|was he|he was|he is|Not only vorn: Inversion.
___ I known, I would have come.|Had|If|Have|Ersatz für If I had known.
___ you need help, let me know.|Should|Would|If should|Formell für If you need help.
What I ___ is a break.|need|needed being|am need|What-Spaltsatz zur Betonung.`);
  g('en-subj', 'C2', 'Subjunctive & vorsichtige Sprache', 'Nach recommend, insist, suggest, essential – und um Aussagen professionell abzuschwächen.',
    `<ul><li>Grundform für alle Personen: I suggest that he <b>be</b> informed. It is essential that she <b>attend</b>.</li><li>Abschwächen: it <b>appears</b> that, <b>tends to</b>, <b>is likely to</b>, <b>arguably</b>.</li></ul>`,
    [['We recommend that he see a lawyer.', 'Wir empfehlen, dass er einen Anwalt aufsucht.']], `
I suggest that he ___ informed.|be|is being|was|Subjunctive: Grundform be.
It is essential that she ___ on time.|arrive|arrives|arriving|Grundform ohne -s.
The results ___ to support this view.|appear|are appear|appearing|appear to = scheinen zu.
Prices are ___ to rise.|likely|probably|maybe|be likely to = wahrscheinlich tun.`);
})(typeof window !== 'undefined' ? window : globalThis);
