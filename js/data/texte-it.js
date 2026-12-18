/* Italienisch zu Gesprächen, Geschichten, Klangpaaren und festen Verbindungen (gleiche Reihenfolge wie in den Grunddateien). */
(function (root) {
  const D = {}, G = {}, L = t => t.trim().split('\n').map(x => x.trim());
  const d = (id, t) => D[id] = L(t), g = (id, t) => G[id] = L(t);
  d('d-cafe', `Buongiorno! Che cosa desidera?
Un caffè con latte, per favore. // Vorrei un caffè con latte, per favore.
Desidera qualcosa da mangiare?
No, grazie.
Molto bene. Ecco il suo caffè.
Grazie. Il conto, per favore.
Sono due euro.
Ecco a lei. Arrivederci!`);
  d('d-kennen', `Ciao! Sono Lucía. Come ti chiami?
Mi chiamo Alex. Piacere. // Sono Alex. Piacere.
Piacere mio! Di dove sei?
Sono tedesco. E tu? // Sono tedesca. E tu? // Vengo dalla Germania. E tu?
Di Valencia. Parli molte lingue?
Parlo tedesco e sto imparando una nuova lingua. // Parlo tedesco e sto imparando una lingua nuova.
Parli molto bene! Ci vediamo domani.
Grazie! A domani.`);
  d('d-weg', `Buongiorno, posso aiutarla?
Sì, grazie. Dov'è la stazione? // Sì, per favore. Dov'è la stazione?
Vada sempre dritto e poi a sinistra.
È lontano?
No, solo dieci minuti a piedi.
Può parlare più lentamente, per favore? // Può parlare più piano, per favore?
Certo! Sempre dritto, poi a sinistra. Dieci minuti.
Grazie mille per il suo aiuto. // Molte grazie per il suo aiuto.`);
  d('d-hotel', `Benvenuto! Ha una prenotazione?
Sì, ho prenotato una camera per due notti.
Perfetto. Il suo passaporto, per favore.
Eccolo. A che ora è la colazione?
Dalle sette alle dieci.
C'è il wifi in camera? // C'è il wifi nella camera?
Sì, la password è sulla carta.
Perfetto, grazie mille. // Perfetto, molte grazie.`);
  d('d-arzt', `Buongiorno. Che disturbo ha?
Mi fa male la testa da tre giorni. // Ho mal di testa da tre giorni.
Ha anche la febbre?
Sì, ieri avevo la febbre. // Sì, ieri ho avuto la febbre.
Prende già delle medicine?
No, non ancora. Devo restare a casa? // No, non ancora. Devo rimanere a casa?
Sì, dovrebbe riposarsi per qualche giorno.
Va bene. Grazie mille, dottoressa. // D'accordo. Grazie mille, dottoressa.`);
  d('d-flirt1', `Ciao, è libero questo posto?
Sì, certo. Siediti!
Grazie. Vieni spesso qui?
A volte. Hai un bel sorriso. // Qualche volta. Hai un bel sorriso. // A volte. Hai un sorriso bellissimo.
Oh, grazie! Sei molto affascinante.
Posso offrirti qualcosa da bere? // Ti posso offrire qualcosa da bere?
Volentieri! Un bicchiere di vino.
Raccontami di più di te. // Dimmi di più di te.`);
  d('d-flirt2', `È stato bello parlare con te.
Anche per me. Ti piacerebbe uscire con me una volta? // Anche per me. Ti andrebbe di uscire con me una volta?
Molto volentieri! Quando hai tempo?
Hai tempo sabato sera? // Sei libera sabato sera? // Sei libero sabato sera?
Sì, perfetto. Che cosa facciamo?
Potremmo cenare insieme. // Potremmo andare a cena insieme.
Buona idea! Ti do il mio numero.
Perfetto, ti scrivo domani. Non vedo l'ora!`);
  d('d-flirt3', `Ciao, posso offrirti da bere?
È molto gentile, ma no, grazie. // Sei gentile, ma no, grazie.
Peccato. Forse il tuo numero?
Mi dispiace, ho un compagno. // Mi dispiace, ho una compagna. // Mi dispiace, sono impegnato. // Mi dispiace, sono impegnata.
Capisco. Allora buona serata!
Grazie per la comprensione. Anche a te!`);
  d('d-standup', `Buongiorno! A che cosa hai lavorato ieri?
Ieri ho corretto un errore nel database. // Ieri ho risolto un errore nel database.
Ottimo. E che cosa fai oggi?
Oggi scrivo i test per la nuova funzione. // Oggi scrivo dei test per la nuova funzione.
C'è qualcosa che ti blocca?
Sì, ho bisogno dell'accesso al server. // Sì, mi serve l'accesso al server.
Me ne occupo io.
Grazie. Dopo puoi controllare il mio codice. // Grazie. Poi puoi controllare il mio codice.`);
  d('d-incident', `La pipeline è rossa da questa mattina. Sai perché?
Sì, un test fallisce dall'ultimo commit.
Possiamo rilasciare lo stesso?
No, sarebbe troppo rischioso.
Che cosa proponi?
Propongo di annullare la modifica.
D'accordo. Quanto tempo ci vuole?
Al massimo dieci minuti. Ti faccio sapere. // Dieci minuti al massimo. Ti faccio sapere.`);
  d('d-bau', `Come va con la terza sezione?
La trincea è finita e i tubi sono allineati. // La trincea è pronta e i tubi sono allineati.
Quando possiamo cominciare a saldare?
Domani mattina, se non piove.
E la prova di pressione?
Prima dobbiamo controllare le saldature. // Dobbiamo prima controllare le saldature.
Giusto. La sicurezza viene prima di tutto.
Le mando il rapporto stasera. // Stasera le mando il rapporto.`);
  d('d-sps', `L'impianto non parte. Che cosa dice il PLC?
Un ingresso non ha segnale.
Hai controllato il sensore?
Sì, ma un morsetto era allentato.
E la rete? L'accoppiatore DP/DP mostra un errore.
Prima controllo il connettore e la resistenza di terminazione. // Controllo prima il connettore e la resistenza di terminazione.
Bene. Prima spegni l'interruttore principale.
Certo, la sicurezza viene prima di tutto. // Naturalmente, la sicurezza viene prima di tutto.`);
  d('d-angebot', `Grazie per il preventivo. Purtroppo il prezzo è troppo alto.
Possiamo farle uno sconto del cinque per cento.
Mi sembra buono. Qual è il tempo di consegna?
Il tempo di consegna è di sei settimane.
E quali sono le condizioni di pagamento?
Chiediamo un acconto del trenta per cento.
D'accordo. E la garanzia?
La garanzia è di due anni. Domani le mando il contratto. // La garanzia è di due anni. Le mando il contratto domani.`);
  d('d-job', `Mi parli un po' di lei.
Ho cinque anni di esperienza come sviluppatore. // Ho cinque anni di esperienza come sviluppatrice.
Perché vorrebbe lavorare con noi?
Perché vorrei assumermi più responsabilità. // Perché voglio assumermi più responsabilità.
Qual è il suo più grande punto debole?
Prima facevo fatica a delegare i compiti. // Una volta facevo fatica a delegare i compiti.
Ha ancora domande?
Sì, com'è una tipica giornata di lavoro? // Sì, com'è una giornata di lavoro tipica?`);
  d('d-vertrag', `Non possiamo accettare la clausola di responsabilità così com'è.
Quale modifica propone? // Che modifica propone?
Insistiamo su una responsabilità illimitata.
Purtroppo questo non è accettabile per noi. // Purtroppo per noi questo non è accettabile.
Allora siamo in un vicolo cieco.
Potremmo accordarci su un limite massimo. // Potremmo metterci d'accordo su un limite massimo.
Su questo si potrebbe lavorare. A che cosa pensa?
Al doppio del valore dell'ordine, a condizione che la durata sia di due anni. // Al doppio del valore dell'ordine, purché la durata sia di due anni.`);
  d('d-krise', `Si dice che il progetto sia fallito. È vero?
Fallito sarebbe esagerato, ma siamo molto in ritardo. // Dire che è fallito sarebbe esagerato, ma siamo molto in ritardo.
Perché lo vengo a sapere solo adesso?
Avrei dovuto informarla prima. È stato un mio errore. // Avrei dovuto informarla prima. È stata colpa mia.
E come pensa di recuperare il tempo?
Se il fornitore fosse stato più affidabile, non avremmo problemi. Per questo lo cambiamo. // Fosse stato più affidabile il fornitore, non avremmo problemi. Per questo lo cambiamo.
Tanto di cappello per la sua franchezza. Ha tre settimane.
Va da sé. La terrò al corrente. // Va da sé. La terrò informata. // Va da sé. La terrò informato.`);
  d('d-flirt4', `Hai l'aria di esserti perso.
Al contrario, credo di essere proprio nel posto giusto. // Anzi, credo di essere proprio nel posto giusto.
Beh, la battuta non era male. Ti eserciti?
Solo davanti allo specchio, e non ha mai riso.
Io almeno ho sorriso.
Allora la serata è già valsa la pena. // Allora è già valsa la pena della serata.
E che cosa fai se adesso me ne vado?
Rimpiangerei per tutta la vita di non averti chiesto il numero. // Mi pentirei per tutta la vita di non averti chiesto il numero.`);
  d('d-debatte', `Secondo me tutti dovrebbero tornare in ufficio.
Non sono d'accordo. // Su questo non sono d'accordo. // La penso diversamente.
Perché? In ufficio si collabora meglio.
Da un lato sì, dall'altro si perde molto tempo per strada. // Da una parte sì, dall'altra si perde molto tempo per strada.
Ma che ne è dello spirito di squadra?
Dipende più dalle persone che dal luogo.
Su questo hai ragione.
Forse un compromesso è la soluzione migliore. // Forse un compromesso è la migliore soluzione.`);

  g('g1', `Ana ha una piccola gatta.
La gatta si chiama Luna.
Oggi Ana compra il pesce al mercato.
Mette il pesce sul tavolo.
Poi squilla il telefono.
Ana parla cinque minuti con sua madre.
Il pesce non è più sul tavolo.
Luna è molto felice.`);
  g('g2', `Oggi Pablo lavora per la prima volta in un bar.
È un po' nervoso.
Una donna vuole un caffè senza zucchero.
Pablo porta un tè con molto zucchero.
La donna ride e beve il tè.
Il tè è molto buono, dice.
Adesso Pablo non è più nervoso.`);
  g('g3', `La settimana scorsa sono andato in aereo a Siviglia.
All'aeroporto ho preso la mia valigia blu.
In albergo ho aperto la valigia.
Dentro c'erano solo libri e un cappello rosso.
Quella non era la mia valigia!
Ho chiamato il numero di telefono sulla valigia.
Ha risposto una donna di nome Carmen.
Aveva lei la mia valigia.
Ci siamo incontrati in un bar e abbiamo parlato per due ore.
Domani andiamo a cena insieme.`);
  g('g4', `Lunedì alle otto la fabbrica era al buio.
Il capo ha chiamato l'elettricista Laura.
Laura ha controllato prima l'interruttore principale.
L'interruttore era a posto.
Poi ha aperto il quadro elettrico.
Un morsetto era allentato.
Ha spento l'impianto e ha stretto il morsetto.
Dopo dieci minuti la luce era di nuovo accesa.
Il capo le ha portato un caffè.`);
  g('g5', `Marcos aveva conosciuto Lucía un mese prima a una festa.
Da allora le scriveva ogni giorno, ma mai quello che pensava davvero.
Una sera ha scritto al suo migliore amico: «Credo di essere innamorato di Lucía.»
Quando ha premuto invio, ha visto il nome in alto.
Aveva mandato il messaggio a Lucía.
Per dieci minuti non è successo niente.
Poi è arrivata una risposta: «Finalmente! Pensavo che non l'avresti mai detto.»`);
  g('g6', `Era venerdì, le quattro, e tutti volevano andare a casa.
«Solo un'altra piccola modifica», ha detto Tom e ha avviato la pipeline.
Cinque minuti dopo il sito web non funzionava più.
Il team ha cercato la causa per due ore.
Alla fine hanno trovato un solo carattere sbagliato.
Tom ha annullato la modifica e tutto ha funzionato di nuovo.
Da allora nel team c'è una nuova regola: di venerdì non si rilascia più niente.`);
  g('g7', `L'azienda Keller si era candidata per un grande ordine.
Il cliente trovava il preventivo troppo caro e chiedeva uno sconto del venti per cento.
La signora Keller avrebbe potuto accettare, ma non l'ha fatto.
Invece ha chiesto quanto sarebbe costato al cliente un giorno di fermo.
Il cliente ha fatto un rapido calcolo ed è rimasto in silenzio.
Un solo giorno costava più di tutta la differenza di prezzo.
La mattina dopo il contratto firmato era sul tavolo, senza sconto.`);
  g('g8', `Se quel giorno non avesse piovuto, sarei tornato a casa a piedi.
Invece mi sono riparato in una piccola libreria.
La proprietaria mi ha offerto un tè e mi ha consigliato un libro sul Portogallo.
L'ho letto in una notte.
Tre mesi dopo ho lasciato il lavoro e mi sono trasferito a Lisbona.
A volte mi chiedo dove sarei oggi se ci fosse stato il sole.`);
  g('g9', `L'avvocato aveva appena dato un'occhiata al contratto quando ha aggrottato la fronte.
A pagina diciassette si nascondeva una clausola che nessuno aveva notato.
Secondo questa, il fornitore rispondeva senza limiti di ogni danno, anche se non aveva nessuna colpa.
La controparte giurava che si trattasse di una svista.
Se fosse vero, non si è più potuto chiarire.
Quel che è certo è che da allora nessun contratto viene firmato senza che due persone l'abbiano letto.`);
  g('g11', `Quando la macchina ha deciso da sola per la prima volta, tutti hanno applaudito.
La seconda volta si è fermata tutta la fabbrica.
Il produttore ha dato la colpa al programmatore, il programmatore al gestore.
Il gestore, a sua volta, si è appellato al contratto, in cui la parola «decisione» non compariva affatto.
Ci sono voluti due anni prima che un tribunale facesse la domanda più ovvia.
Perché nessuno aveva previsto un interruttore per fermare la macchina?`);
  g('g12', `La nonna ha lasciato ai tre fratelli una casa e una lettera.
Sulla busta c'era scritto che potevano aprire la lettera solo dopo essersi messi d'accordo.
Per mesi hanno litigato se venderla, affittarla o tenerla.
Alla fine hanno deciso di passarci insieme ogni estate.
Nella lettera c'era una sola frase: «È proprio quello che speravo.»`);
  g('g13', `Se gliel'avessero chiesto, l'avrebbe ammesso senza esitare.
Ma nessuno glielo chiese, e così con gli anni il silenzio diventò una bugia.
Non che ne andasse fiero; al contrario, ogni lode lo faceva vergognare.
Il famoso quadro che portava il suo nome l'aveva in realtà dipinto sua sorella.
Quando finalmente lo disse ad alta voce, la vecchia signora rise soltanto.
«Lo so bene», disse, «perché credi che abbia nascosto una rondine in basso a destra?»`);
  g('g14', `Da quando il faro funzionava da solo, per il guardiano a rigore non c'era più niente da fare.
Eppure ogni sera saliva i duecento gradini, come se il mondo dipendesse da questo.
Le autorità lo lasciavano fare, vuoi per rispetto, vuoi per negligenza.
Nella notte della grande tempesta mancò la corrente, e con essa la luce.
Quattordici navi trovarono comunque la strada per il porto.
In alto c'era un vecchio con una lampada in mano, che a rigore non aveva più niente da fare.`);
  g('g10', `Del vecchio orologiaio si diceva che dal ticchettio sapesse capire se una persona fosse felice.
Lui stesso liquidava queste voci con un'alzata di spalle.
Un giorno una donna gli portò un orologio che era fermo da anni.
«Non voglio che lo ripari», disse, «voglio sapere perché si è fermato.»
Lui aprì la cassa, tacque a lungo e le restituì l'orologio così com'era.
«Non ha niente», disse, «qualcuno ha solo dimenticato di caricarlo.»`);
  const chk = (a, b, id) => { if (!b || a.length !== b.length) throw new Error('Italienisch passt nicht: ' + id); };
  root.DIALOGE.forEach(x => { chk(x.lines, D[x.id], x.id); x.lines.forEach((l, i) => { l.it = D[x.id][i].split(' // '); }); });
  root.STORIES.forEach(x => { chk(x.lines, G[x.id], x.id); x.lines.forEach((l, i) => { l.it = G[x.id][i]; }); });

  root.KLANG.it = L(`
pala|Schaufel|Scavo con la ___.|Ich grabe mit der Schaufel.|palla|Ball|Il bambino gioca con la ___.|Das Kind spielt mit dem Ball.
nono|neunter|Abito al ___ piano.|Ich wohne im neunten Stock.|nonno|Großvater|Mio ___ ha ottant'anni.|Mein Großvater ist achtzig.
casa|Haus|La ___ ha tre stanze.|Das Haus hat drei Zimmer.|cassa|Kasse|Si paga alla ___.|Man bezahlt an der Kasse.
capelli|Haare|Lei ha i ___ lunghi.|Sie hat lange Haare.|cappelli|Hüte|Nel negozio vendono ___ e sciarpe.|Im Laden verkaufen sie Hüte und Schals.
sete|Durst|Ho ___, vorrei dell'acqua.|Ich habe Durst, ich möchte Wasser.|sette|sieben|Il treno parte alle ___.|Der Zug fährt um sieben ab.
anno|Jahr|Quest'___ andiamo in Italia.|Dieses Jahr fahren wir nach Italien.|hanno|sie haben|I miei amici ___ un cane.|Meine Freunde haben einen Hund.
pena|Strafe, Mühe|Ne vale la ___.|Es ist die Mühe wert.|penna|Stift|Scrivo con la ___.|Ich schreibe mit dem Stift.
caro|teuer|L'albergo è molto ___.|Das Hotel ist sehr teuer.|carro|Wagen|Il cavallo tira il ___.|Das Pferd zieht den Wagen.
pesce|Fisch|Il ___ nuota nel mare.|Der Fisch schwimmt im Meer.|pesche|Pfirsiche|Compro tre ___ al mercato.|Ich kaufe drei Pfirsiche auf dem Markt.
tono|Ton (Stimme)|Non mi piace il tuo ___.|Mir gefällt dein Ton nicht.|tonno|Thunfisch|Una pizza con il ___, per favore.|Eine Pizza mit Thunfisch, bitte.
camera|Zimmer|Abbiamo prenotato una ___.|Wir haben ein Zimmer gebucht.|camicia|Hemd|Porta una ___ bianca.|Er trägt ein weißes Hemd.
letto|Bett|Il gatto dorme sul ___.|Die Katze schläft auf dem Bett.|latte|Milch|Bevo un caffè con ___.|Ich trinke einen Kaffee mit Milch.
porto|Hafen|La nave è nel ___.|Das Schiff ist im Hafen.|porta|Tür|Chiudi la ___.|Mach die Tür zu.
carne|Fleisch|Non mangio ___.|Ich esse kein Fleisch.|cane|Hund|Il ___ dorme in giardino.|Der Hund schläft im Garten.
sera|Abend|Ci vediamo domani ___.|Wir sehen uns morgen Abend.|serra|Gewächshaus|I pomodori crescono nella ___.|Die Tomaten wachsen im Gewächshaus.
salire|hinaufgehen|Devo ___ le scale.|Ich muss die Treppe hinaufgehen.|salare|salzen|Devo ___ l'acqua della pasta.|Ich muss das Nudelwasser salzen.
tubo|Rohr|Il ___ è di acciaio.|Das Rohr ist aus Stahl.|tuta|Arbeitsanzug|Il saldatore porta una ___.|Der Schweißer trägt einen Arbeitsanzug.
dita|Finger (Mehrzahl)|Ho freddo alle ___.|Ich habe kalte Finger.|ditta|Firma|La ___ ha cento operai.|Die Firma hat hundert Arbeiter.
note|Noten|Il cantante legge le ___.|Der Sänger liest die Noten.|notte|Nacht|Di ___ fa freddo.|Nachts ist es kalt.
cuoco|Koch|Il ___ prepara la cena.|Der Koch bereitet das Abendessen zu.|cucchiaio|Löffel|Mi serve un ___ per la zuppa.|Ich brauche einen Löffel für die Suppe.
parente|Verwandter|Mio zio è un ___.|Mein Onkel ist ein Verwandter.|parete|Wand|Il quadro è appeso alla ___.|Das Bild hängt an der Wand.
però|aber|È caro, ___ mi piace.|Es ist teuer, aber es gefällt mir.|perciò|deshalb|Ero malato, ___ sono rimasto a casa.|Ich war krank, deshalb bin ich zu Hause geblieben.
rete|Netzwerk|Il server non è in ___.|Der Server ist nicht im Netzwerk.|rate|Raten|Pago la macchina a ___.|Ich bezahle das Auto in Raten.
saldare|schweißen|Dobbiamo ___ i tubi.|Wir müssen die Rohre schweißen.|saltare|springen|Il gatto vuole ___ sul tavolo.|Die Katze will auf den Tisch springen.`)
    .map(l => { const x = l.split('|'); return [{ w: x[0], de: x[1], s: x[2], sde: x[3] }, { w: x[4], de: x[5], s: x[6], sde: x[7] }]; });

  const K = L(`
Dobbiamo ___ una decisione.|prendere|fare|dare|eine Entscheidung treffen|A2
Vorrei ___ una domanda.|fare|chiedere|mettere|eine Frage stellen|A2
___ una passeggiata nel parco?|Facciamo|Prendiamo|Andiamo|einen Spaziergang machen|A2
Oggi ___ molto caldo.|fa|è|sta|es ist heiß|A2
Mi sono ___ conto del mio errore.|reso|fatto|preso|etwas merken|B1
Non ___ retta a quel tipo.|dare|fare|mettere|auf jemanden hören, beachten|B1
Dà sempre la ___ agli altri.|colpa|causa|pena|jemandem die Schuld geben|B1
Devi ___ un appuntamento dal medico.|prendere|mettere|trovare|einen Termin vereinbaren|B1
Ci ___ un'ora per arrivare.|vuole|prende|dura|Zeit brauchen|B1
Mi ___ molto i miei amici.|mancano|perdono|fanno|jemanden vermissen|B1
Vogliamo ___ a termine il progetto.|portare|fare|mettere|ein Projekt zu Ende führen|B2
Bisogna ___ conto dei costi.|tenere|fare|prendere|berücksichtigen|B2
La notizia mi ha ___ alla sprovvista.|colto|fatto|dato|jemanden überraschen|B2
Il contratto ___ in vigore domani.|entra|va|viene|in Kraft treten|B2
Il suo commento ha ___ molte polemiche.|suscitato|fatto|dato|eine Kontroverse auslösen|B2
Devi ___ uno sforzo.|fare|dare|prendere|sich anstrengen|B2
Questa idea non sta né in cielo né in ___.|terra|mare|testa|weder Hand noch Fuß haben|C1
Ci ha ___ in imbarazzo davanti a tutti.|messo|fatto|dato|jemanden in Verlegenheit bringen|C1
Il piano è ___ in fumo.|andato|venuto|fatto|scheitern, sich in Luft auflösen|C1
Bisogna ___ fine a questa situazione.|porre|fare|dare|einer Sache ein Ende setzen|C1
Preferisco ___ fuori dal conflitto.|tenermi|farmi|darmi|sich heraushalten|C1
Questo dato ___ in luce il problema.|mette|fa|dà|etwas deutlich machen|C1
La sua versione non ___ ai fatti.|corrisponde|fa|risponde|den Tatsachen entsprechen|C1
Le sue parole non ___ adito a dubbi.|danno|fanno|mettono|keine Zweifel aufkommen lassen|C1
L'azienda naviga in cattive ___.|acque|onde|strade|in Schwierigkeiten stecken|C2
Ha ___ il cerino in mano al collega.|lasciato|fatto|dato|jemandem die Schuld zuschieben|C2
Non ha ___ di un millimetro.|ceduto|fatto|messo|keinen Zentimeter nachgeben|C2
L'argomento è ___ a galla durante la cena.|venuto|fatto|messo|zur Sprache kommen, ans Licht kommen|C2
La misura ha ___ un vespaio.|sollevato|fatto|dato|für böses Blut sorgen|C2
Questo è il ___!|colmo|fondo|tetto|der Gipfel sein, das Maß ist voll|C2`);
  root.KOLLO.it = K.map(l => l.split('|'));
})(typeof window !== 'undefined' ? window : globalThis);
