/* Italienisch zum gesamten Wortschatz. Gleiche Einheiten und gleiche Reihenfolge wie in den anderen vocab-Dateien.
   Mit Satz: eine Zeile pro Wort, Wort|Satz mit *Lösung*. Ohne Satz: Wörter durch ; getrennt. */
(function (root) {
  const IT = root.VOCAB_IT = {}, v = (id, t) => IT[id] = (t.includes('|') ? t.trim().split('\n') : t.split(';')).map(x => x.trim());

  v('a1-1', `
ciao/salve|*Ciao*, sono Ana.
grazie|*Grazie* per il tuo aiuto.
per favore/per piacere|Un'acqua, *per favore*.
buongiorno|*Buongiorno*, come stai?
buonanotte|*Buonanotte*, a domani.
arrivederci/ciao|*Arrivederci*, a presto!
sì|*Sì*, parlo un po' di tedesco.
no|*No*, oggi no.
il nome|Il mio *nome* è Pablo.
scusa/scusi|*Scusi*, dov'è la stazione?`);
  v('a1-2', `
la donna|La *donna* legge un libro.
l'uomo|L'*uomo* beve un caffè.
il bambino|Il *bambino* gioca in giardino.
la madre/la mamma|Mia *madre* lavora molto.
il padre/il papà|Suo *padre* è insegnante.
il fratello|Ho un *fratello*.
la sorella|Mia *sorella* abita a Madrid.
l'amico|Pedro è un buon *amico*.
la famiglia|La mia *famiglia* è grande.
la gente|La *gente* qui è simpatica.`);
  v('a1-3', `
l'acqua|Bevo molta *acqua*.
il pane|Compriamo il *pane* fresco.
il caffè|Un *caffè* con latte, per favore.
il latte|Il *latte* è freddo.
la mela|La *mela* è rossa.
la carne|Non mangio *carne*.
il pesce|Il *pesce* è molto buono.
mangiare|*Mangiamo* alle due.
bere|Che cosa vuoi *bere*?
il conto|Il *conto*, per favore.`);
  v('a1-4', `
uno|È l'*una*.
due|Ho *due* gatti.
cinque|Sono *cinque* euro.
dieci|Il corso comincia alle *dieci*.
cento|Costa *cento* euro.
oggi|*Oggi* è lunedì.
domani|Vengo *domani*.
ieri|*Ieri* ero a casa.
la settimana|Una *settimana* ha sette giorni.
l'anno|Quest'*anno* imparo l'italiano.`);
  v('a1-5', `
avere|*Ho* una macchina.
andare|*Vado* al lavoro.
fare|Che cosa *fai* oggi?
parlare|Lei *parla* tre lingue.
abitare/vivere|*Abitiamo* a Berlino.
lavorare|*Lavoro* da lunedì a venerdì.
volere|*Voglio* imparare l'italiano.
potere|*Puoi* aiutarmi?
vedere|*Vedo* il mare.
comprare|Lei *compra* una mela.`);
  v('a1-6', `
la casa|La *casa* è vecchia.
l'appartamento|L'*appartamento* ha tre stanze.
la porta|Chiudi la *porta*, per favore.
la finestra|La *finestra* è aperta.
il tavolo|Il libro è sul *tavolo*.
la sedia|Questa *sedia* è comoda.
il letto|Il gatto dorme nel *letto*.
la cucina|Mia madre è in *cucina*.
il bagno|Dov'è il *bagno*?
la chiave|Non trovo la *chiave*.`);
  v('a1-7', `
grande|La città è molto *grande*.
piccolo|Il cane è *piccolo*.
buono|È un libro molto *buono*.
cattivo/brutto|Il tempo è *brutto*.
nuovo|Il mio cellulare è *nuovo*.
caro/costoso|L'albergo è *caro*.
economico|Il mercato è *economico*.
rosso|L'auto è di colore *rosso*.
blu|Il cielo è *blu*.
stanco|Pablo è *stanco* oggi.`);
  v('a1-8', `
la strada/la via|La *strada* è lunga.
a sinistra|La banca è *a sinistra*.
a destra|Il museo è *a destra*.
sempre dritto/dritto|Vada *sempre dritto*.
la stazione|La *stazione* non è lontana.
il treno|Il *treno* parte alle nove.
la macchina/l'auto|Andiamo in *macchina*.
il negozio|Il *negozio* è chiuso.
vicino|L'albergo è *vicino* alla spiaggia.
lontano|L'aeroporto è *lontano*?`);

  v('a2-1', `
alzarsi|Mi *alzo* alle sette.
fare la doccia|*Fa la doccia* ogni mattina.
fare colazione|*Facciamo colazione* insieme.
cominciare/iniziare|Il film *comincia* alle otto.
tornare/ritornare|Quando *torni*?
andare a letto|I bambini *vanno a letto* presto.
sempre|È *sempre* in ritardo.
a volte/qualche volta|*A volte* cucino la sera.
mai|Non bevo *mai* alcol.
riordinare/mettere in ordine|Devo *riordinare* la mia stanza.`);
  v('a2-2', `
il viaggio|Il *viaggio* è stato meraviglioso.
l'aeroporto|Ci vediamo all'*aeroporto*.
la valigia|La mia *valigia* è troppo pesante.
il passaporto|Hai con te il *passaporto*?
il biglietto|Vorrei un *biglietto* per Siviglia.
prenotare|Abbiamo *prenotato* una camera.
la spiaggia|La *spiaggia* era quasi vuota.
la montagna|D'inverno andiamo in *montagna*.
arrivare|L'autobus *arriva* alle sei.
il ritardo|Il volo ha un'ora di *ritardo*.`);
  v('a2-3', `
la camicia|Mi piace questa *camicia*.
i pantaloni|I *pantaloni* sono troppo corti per me.
le scarpe|Ho bisogno di *scarpe* nuove.
la giacca|Porta con te una *giacca*.
provare|Posso *provarlo*?
la taglia|Che *taglia* porta?
il prezzo|Il *prezzo* è troppo alto.
pagare|Posso *pagare* con la carta?
l'offerta|Oggi c'è un'*offerta*.
cambiare|Vorrei *cambiare* queste scarpe.`);
  v('a2-4', `
la testa|Mi fa male la *testa*.
la mano|Dammi la *mano*.
la gamba|Si è rotto la *gamba*.
la schiena|Mi fa male la *schiena*.
malato|È *malato* da lunedì.
il medico/il dottore|Dovresti andare dal *medico*.
la farmacia|C'è una *farmacia* qui?
la febbre|Il bambino ha la *febbre*.
sano|È giovane e *sano*.
riposarsi/riposare|Devi *riposarti*.`);
  v('a2-5', `
il capo|Il mio *capo* è molto giusto.
il collega|Il mio *collega* mi aiuta spesso.
l'ufficio|L'*ufficio* è al terzo piano.
la riunione|La *riunione* dura un'ora.
lo stipendio|Lo *stipendio* è buono.
imparare|*Imparo* qualcosa di nuovo ogni giorno.
l'esame|L'*esame* era facile.
la domanda|Ho una *domanda*.
la risposta|Nessuno conosce la *risposta*.
difficile|Questo compito è *difficile*.`);
  v('a2-6', `
la pioggia|Non mi piace la *pioggia*.
il sole|Splende il *sole*.
la neve|In montagna c'è la *neve*.
il vento|Oggi c'è molto *vento*.
caldo|Attenzione, il brodo è *caldo*.
freddo|Il mare è *freddo*.
l'albero|L'*albero* ha cento anni.
il fiume|Nuotiamo nel *fiume*.
il bosco|Nel *bosco* c'è silenzio.
l'animale|Quale *animale* ti piace di più?`);
  v('a2-7', `
perché|Resto qui *perché* piove.
ma/però|È piccolo, *ma* bello.
se|*Se* vuoi, andiamo.
quando|*Quando* parte il treno?
perché|*Perché* impari l'italiano?
quanto|*Quanto* costa?
anche|Vengo *anche* io.
forse|*Forse* domani.
poi/dopo|Mangiamo e *poi* andiamo via.
mentre|Ascolto musica *mentre* cucino.`);

  v('b1-1', `
rallegrarsi/essere contento|*Sono contento* di vederti.
preoccuparsi|Non ti *preoccupare*.
mancare|Mi *manca* la mia famiglia.
deluso|Era molto *deluso*.
la fiducia|La *fiducia* ha bisogno di tempo.
litigare|*Litigano* spesso per i soldi.
perdonare|Puoi *perdonarmi*?
orgoglioso/fiero|Sono *orgoglioso* di te.
la paura|Non ha *paura* di volare.
innamorarsi|Si sono *innamorati* a Roma.`);
  v('b1-2', `
l'opinione/il parere|Secondo la mia *opinione*, è sbagliato.
essere d'accordo|*Sono d'accordo* con te.
il vantaggio|Questo ha un grande *vantaggio*.
lo svantaggio|L'unico *svantaggio* è il prezzo.
tuttavia|È caro; *tuttavia*, ne vale la pena.
anche se/benché|*Anche se* è tardi, sta lavorando.
perciò/per questo|Ero malato, *perciò* sono rimasto a casa.
convincere|Mi hai *convinto*.
proporre/suggerire|*Propongo* una pausa.
l'esempio|Puoi darmi un *esempio*?`);
  v('b1-3', `
l'affitto|L'*affitto* è aumentato di nuovo.
il contratto|Leggi il *contratto* prima di firmare.
firmare|Dove devo *firmare*?
traslocare/trasferirsi|*Traslochiamo* a maggio.
il vicino|Il *vicino* è molto rumoroso.
riparare/aggiustare|Qualcuno deve *riparare* il riscaldamento.
rotto|Il bicchiere è *rotto*.
lamentarsi|Si *lamenta* del rumore.
l'assicurazione|L'*assicurazione* paga i danni.
il modulo|Compili questo *modulo*, per favore.`);
  v('b1-4', `
le notizie/il telegiornale|Hai visto le *notizie*?
lo schermo|Lo *schermo* è troppo scuro.
scaricare|Puoi *scaricare* l'app gratis.
la password|Ho dimenticato la mia *password*.
caricare/ricaricare|Devo *caricare* il cellulare.
la connessione|La *connessione* è molto lenta.
condividere|*Condividi* il link con i tuoi amici.
cancellare/eliminare|Ho *cancellato* il file.
la pubblicità|C'è troppa *pubblicità*.
il dispositivo/l'apparecchio|Spenga il *dispositivo*.`);
  v('b1-5', `
l'obiettivo/la meta|Il mio *obiettivo* è parlare bene.
raggiungere/ottenere|Ha *raggiunto* molto.
l'esperienza|Ha molta *esperienza*.
cercare di/tentare di|*Cerco di* esercitarmi ogni giorno.
fallire|Il progetto è *fallito*.
il successo|Il concerto è stato un *successo*.
candidarsi|Lei si *candida* per il posto.
la capacità/l'abilità|La pazienza è una *capacità* importante.
arrendersi|Non *arrenderti* mai!
abituarsi a|Mi sto *abituando al* caldo.`);
  v('b1-6', `
l'ambiente|Dobbiamo proteggere l'*ambiente*.
proteggere|Il casco *protegge* la testa.
la spazzatura/i rifiuti|Porta fuori la *spazzatura*, per favore.
la società|La *società* sta cambiando.
la legge|La nuova *legge* vale da gennaio.
il governo|Il *governo* ha promesso aiuto.
la povertà|La *povertà* è un problema mondiale.
sprecare|Non dobbiamo *sprecare* l'acqua.
aumentare|Il traffico sta *aumentando*.
il futuro|Nessuno conosce il *futuro*.`);

  v('b2-1', `
negoziare/trattare|Dobbiamo *negoziare* di nuovo il prezzo.
la scadenza/il termine|La *scadenza* è venerdì.
la responsabilità|Lei si assume la *responsabilità*.
il fatturato/i ricavi|Il *fatturato* è aumentato del dieci per cento.
assumere|L'azienda vuole *assumere* ingegneri.
licenziare|Hanno dovuto *licenziare* cento persone.
affidabile|È un socio *affidabile*.
il compromesso|Abbiamo trovato un *compromesso*.
rimandare/posticipare|La riunione è stata *rimandata*.
il fornitore|Il *fornitore* ci ha delusi.`);
  v('b2-2', `
l'affermazione|Questa *affermazione* non è dimostrata.
la prova|Non c'è nessuna *prova* di questo.
contraddire|Le cifre *contraddicono* questa idea.
da un lato/da una parte|*Da un lato* è economico, dall'altro è lento.
nonostante/malgrado|*Nonostante* la pioggia, siamo usciti.
inoltre|*Inoltre*, fa risparmiare tempo.
sottolineare|Vorrei *sottolineare* un punto.
l'impatto/l'effetto|L'*impatto* non è ancora chiaro.
la causa|Non si conosce la *causa*.
purché/a condizione che|*Purché* tu sia puntuale, non c'è problema.`);
  v('b2-3', `
la tassa/l'imposta|Hanno abbassato la *tassa*.
il prestito|Hanno chiesto un *prestito*.
i debiti|Ha pagato tutti i suoi *debiti*.
risparmiare|Stiamo *risparmiando* per una casa.
la domanda|La *domanda* è più grande dell'offerta.
la crescita|La *crescita* è rallentata.
il profitto/il guadagno|L'azienda ha finalmente un *profitto*.
la perdita|L'anno è finito con una *perdita*.
permettersi|Non posso *permettermelo*.
gli interessi|La banca chiede *interessi* alti.`);
  v('b2-4', `
la ricerca|La *ricerca* è durata dieci anni.
sviluppare|Stanno *sviluppando* un nuovo materiale.
il risultato|Il *risultato* ha sorpreso tutti.
l'ipotesi/la supposizione|Questa *ipotesi* è sbagliata.
misurare|*Misuriamo* la temperatura ogni ora.
confrontare/paragonare|Non si possono *confrontare* i due casi.
dimostrare/provare|Sono riusciti a *dimostrare* l'effetto.
la media|La *media* è trenta.
la scoperta|È stata una *scoperta* casuale.
significativo/importante|È una differenza *significativa*.`);
  v('b2-5', `
scoprire/venire a sapere|Dobbiamo *scoprire* la verità.
annullare/cancellare|Hanno *annullato* la partita.
continuare/andare avanti|*Continuiamo*, per favore.
rifiutare|Ha *rifiutato* l'offerta.
occuparsi di|Chi *si occupa del* cane?
sopportare|Non riesco a *sopportare* questo rumore.
rivelarsi/risultare|Si è *rivelato* falso.
rimanere senza/restare senza|Siamo *rimasti senza* tempo.
recuperare|Devo *recuperare* il lavoro.
fondare/creare|Ha *fondato* la sua azienda.`);
  v('b2-6', `
ambizioso|È giovane e *ambizioso*.
generoso|Mio zio è molto *generoso*.
testardo/cocciuto|È *testardo* come un mulo.
modesto/umile|Nonostante il successo, è rimasto *modesto*.
vigliacco/codardo|È stata una decisione da *vigliacco*.
comportarsi|I bambini si sono *comportati* bene.
fingere/fare finta|*Finge* di dormire.
pentirsi di/rimpiangere|Non mi *pento di* niente.
il pregiudizio|Tutti hanno qualche *pregiudizio*.
curioso|Il bambino è molto *curioso*.`);

  v('c1-1', `
sebbene/pur|*Sebbene* sia caro, è molto buono.
evidenziare/mettere in rilievo|Il rapporto *evidenzia* due problemi.
riguardo a/quanto a|*Riguardo ai* costi, ci sono dubbi.
presupporre|Questo *presuppone* molta fiducia.
di conseguenza/pertanto|Nessuno ha accettato; *di conseguenza*, il piano è fallito.
innegabile/indiscutibile|Il progresso è *innegabile*.
insinuare/lasciare intendere|Che cosa vuoi *insinuare*?
confutare/smentire|Ha *confutato* ogni argomento.
la sfumatura|Nella traduzione si perde ogni *sfumatura*.
superfluo/ridondante|L'ultimo paragrafo è *superfluo*.`);
  v('c1-2', `
attuare/mettere in pratica|Vogliamo *attuare* la strategia in autunno.
soppesare/valutare|Bisogna *soppesare* i rischi.
il collo di bottiglia|Il *collo di bottiglia* è la logistica.
il presupposto/il prerequisito|L'esperienza non è un *presupposto*.
promuovere/favorire|I buoni capi *promuovono* l'iniziativa.
sostenibile|Il modello non è *sostenibile*.
l'ostacolo|L'*ostacolo* più grande è la burocrazia.
delegare|Deve imparare a *delegare*.
anticipare/prevedere|Hanno *anticipato* ogni obiezione.
la preoccupazione|Prendiamo sul serio la sua *preoccupazione*.`);
  v('c1-3', `
prendere due piccioni con una fava|Così *prendiamo due piccioni con una fava*.
fare una gaffe|Ho di nuovo *fatto una gaffe*.
costare un occhio della testa|La macchina è *costata un occhio della testa*.
un gioco da ragazzi|L'esame è stato *un gioco da ragazzi*.
menare il can per l'aia|Non *menare il can per l'aia*.
cogliere nel segno|Hai *colto nel segno*.
ogni tanto/di tanto in tanto|*Ogni tanto* andiamo a teatro.
partire da zero/ricominciare da zero|Siamo dovuti *partire da zero*.
prendere in giro qualcuno|Mi stai *prendendo in giro*?
tirarla per le lunghe|Non *tirarla per le lunghe*.`);
  v('c1-4', `
accurato/approfondito|Hanno fatto un'analisi molto *accurata*.
discutibile/dubbio|I suoi metodi sono *discutibili*.
persistente/tenace|Sono rimasti dubbi *persistenti*.
inevitabile|Il conflitto era *inevitabile*.
ambiguo|Il testo è *ambiguo* di proposito.
aggravare/inasprire|La crisi ha *aggravato* il problema.
frenare/contenere|Vogliono *frenare* l'inflazione.
minare|Le bugie *minano* la fiducia.
scatenare/provocare|Il discorso ha *scatenato* proteste.
superare/affrontare|Ha *superato* la crisi.`);
  v('c2-1', `
ciononostante/nondimeno|*Ciononostante*, resta un dubbio.
onnipresente|Internet è *onnipresente*.
effimero/fugace|La fama è *effimera*.
meticoloso|Il suo *meticoloso* lavoro ha dato frutti.
conciso/succinto|La sua risposta è stata *concisa*.
il dilemma|Si trova davanti a un *dilemma*.
denigrare|Non si deve *denigrare* nessuno.
alleviare/lenire|La misura *allevia* il bisogno.
l'emblema/la quintessenza|Lei è l'*emblema* dell'eleganza.
ineludibile/imprescindibile|È un dovere *ineludibile*.`);
  v('c2-2', `
gettare benzina sul fuoco|Non *gettare benzina sul fuoco*.
perdere il filo|Ho *perso il filo*.
gettare la spugna|Ha *gettato la spugna*.
stare in guardia|Dovremmo *stare in guardia*.
entrare nella tana del lupo|È *entrato nella tana del lupo*.
leggere tra le righe|Bisogna *leggere tra le righe*.
solo la punta dell'iceberg|Questa è *solo la punta dell'iceberg*.
un'arma a doppio taglio|La tecnologia è *un'arma a doppio taglio*.
non esagerare|*Non esageriamo*.
meglio tardi che mai|È arrivato alle undici; *meglio tardi che mai*.`);
  v('c2-3', `
la facoltà|Non ha la *facoltà* di farlo.
abrogare/revocare|Il Parlamento ha *abrogato* la legge.
vincolante|L'accordo è *vincolante*.
la scappatoia|Hanno sfruttato una *scappatoia*.
appellarsi a/avvalersi di|Si è *appellato al* diritto di tacere.
la clemenza/l'indulgenza|Il giudice ha mostrato *clemenza*.
deliberato/intenzionale|È stata una bugia *deliberata*.
il precedente|La sentenza crea un *precedente*.
impugnare|Vuole *impugnare* il testamento.
il rendiconto|I cittadini chiedono un *rendiconto*.`);
  v('c2-4', `
l'intuizione|Il libro ha offerto un'*intuizione* importante.
svelare/decifrare|Nessuno ha potuto *svelare* il mistero.
perspicace/acuto|È stata un'osservazione *perspicace*.
imperscrutabile/insondabile|Il suo volto era *imperscrutabile*.
il presentimento|Avevo un *presentimento*.
immaginarsi/figurarsi|È difficile *immaginarselo*.
sfocato/sbiadito|Il ricordo è *sfocato*.
la parzialità|Ogni studio ha una certa *parzialità*.
rimuginare|Ha *rimuginato* tutta la notte.
convincente/plausibile|È un argomento *convincente*.`);

  v('pr-1', `
il codice|Il *codice* è facile da leggere.
la variabile|La *variabile* salva un numero.
la funzione|La *funzione* restituisce un valore.
il ciclo|Il *ciclo* viene eseguito dieci volte.
la condizione|La *condizione* è sempre vera.
la stringa|Questa *stringa* è vuota.
l'array/la lista|L'*array* contiene cinque elementi.
l'errore|Non trovo l'*errore*.
eseguire|*Esegui* di nuovo lo script.
salvare|*Salva* il file prima di chiuderlo.`);
  v('pr-2', `
la classe|La *classe* ha due metodi.
l'oggetto|Creiamo un nuovo *oggetto*.
l'ereditarietà|L'*ereditarietà* evita il codice doppio.
l'interfaccia|L'*interfaccia* definisce tre metodi.
il tipo di dato/il tipo di dati|Che *tipo di dato* ha questo campo?
il valore di ritorno|Controlla sempre il *valore di ritorno*.
il parametro|Il secondo *parametro* è facoltativo.
chiamare/richiamare|La funzione *chiama* se stessa.
assegnare|Qui *assegniamo* un valore alla variabile.
l'eccezione|Il server genera un'*eccezione*.`);
  v('pr-3', `
il branch/il ramo|Crea un nuovo *branch*.
unire/fondere|Domani vogliamo *unire* le modifiche.
il conflitto|C'è un *conflitto* in questo file.
il repository|Il *repository* è pubblico.
la modifica/il cambiamento|Descrivi brevemente ogni *modifica*.
controllare/rivedere|Puoi *controllare* il mio codice?
annullare|Devo *annullare* l'ultimo passaggio.
clonare|Prima *clona* il progetto.
la versione|Che *versione* usi?
caricare|*Carica* i file sul server.`);
  v('pr-4', `
il database/la base di dati|Il *database* è troppo lento.
la query/l'interrogazione|Questa *query* dura due secondi.
la tabella|La *tabella* non ha indici.
il server|Il *server* non risponde.
la richiesta|La *richiesta* è stata rifiutata.
l'utente|L'*utente* non ha effettuato l'accesso.
la chiave|Ogni riga ha bisogno di una *chiave* unica.
il permesso|Non hai il *permesso*.
il framework|Non usiamo nessun *framework*.
crittografare/cifrare|Bisogna sempre proteggere le password e *crittografare* i dati.`);
  v('pr-5', `
il debug/il debugging|Il *debug* è durato tutto il giorno.
la dipendenza|Questa *dipendenza* è obsoleta.
le prestazioni/la performance|La cache migliora le *prestazioni*.
scalabile|L'architettura è *scalabile*.
la manutenzione|La *manutenzione* costa più dello sviluppo.
il debito tecnico|Dobbiamo ridurre il *debito tecnico*.
la memoria|Il programma usa troppa *memoria*.
concorrente|L'accesso *concorrente* è rischioso.
la vulnerabilità|Ieri è stata scoperta una *vulnerabilità*.
il requisito|Il *requisito* è cambiato.`);
  v('sp-1', `
la pipeline|La *pipeline* parte a ogni commit.
la build/la compilazione|La *build* è fallita.
compilare|Non si riesce a *compilare* il progetto.
testare|Vogliamo *testare* ogni modifica automaticamente.
la copertura dei test|La *copertura dei test* è dell'ottanta per cento.
il passo/il passaggio|Il terzo *passo* è facoltativo.
automatizzare|Dovremmo *automatizzare* questo processo.
il trigger|Il *trigger* è un nuovo tag.
l'artefatto|La build genera un *artefatto*.
fallire|Se un test *fallisce*, tutto si ferma.`);
  v('sp-2', `
distribuire/rilasciare|*Distribuiamo* ogni venerdì.
l'ambiente|Provalo prima in un *ambiente* sicuro.
il container|Il *container* parte in un secondo.
il monitoraggio|Senza *monitoraggio* siamo ciechi.
l'interruzione/il disservizio|L'*interruzione* è durata venti minuti.
il ripristino|Il *ripristino* ha funzionato.
la configurazione|La *configurazione* è nel repository.
il registro/il log|Guarda prima il *registro*.
l'approvazione|L'*approvazione* è manuale.
il bilanciamento del carico|Il *bilanciamento del carico* è impostato male.`);
  v('sp-3', `
la fonte di dati|Ogni *fonte di dati* ha un formato diverso.
estrarre|Prima *estraiamo* i dati grezzi.
trasformare/convertire|Lo script *trasforma* i dati.
caricare|Poi *carichiamo* tutto nel database.
il throughput/la portata|Il *throughput* è raddoppiato.
la coda|Nella *coda* ci sono mille messaggi.
la latenza|La *latenza* deve restare bassa.
programmare/pianificare|*Programmiamo* il job per mezzanotte.
pulire|Prima bisogna *pulire* i dati.
il record|Manca un *record*.`);
  v('sp-4', `
l'incidente|L'*incidente* è cominciato alle tre.
risolvere|Abbiamo *risolto* il problema.
la causa principale|La *causa principale* era un errore di battitura.
la reperibilità|Oggi lei è in *reperibilità*.
l'avviso/l'allarme|L'*avviso* è arrivato troppo tardi.
bloccare|Questo errore *blocca* il rilascio.
il rilascio|Il *rilascio* è previsto per giugno.
stimare|Abbiamo *stimato* il lavoro in tre giorni.
la collaborazione|Grazie per la buona *collaborazione*.
documentare|Dobbiamo *documentare* il processo.`);
  v('rb-1', `
il tubo|Il *tubo* è lungo dodici metri.
la condotta/la tubazione|La *condotta* trasporta gas.
la curva/il gomito|Qui ci serve una *curva*.
la flangia|La *flangia* è avvitata.
la valvola|Chiuda subito la *valvola*.
la guarnizione|Bisogna sostituire la *guarnizione*.
il diametro|Il *diametro* è di ottanta centimetri.
lo spessore della parete|Controlliamo lo *spessore della parete*.
l'acciaio|I tubi sono di *acciaio*.
la stazione di pompaggio|La *stazione di pompaggio* è fuori servizio.`);
  v('rb-2', `
saldare|*Salda* da vent'anni.
il cordone di saldatura/la saldatura|Il *cordone di saldatura* ha una crepa.
il saldatore|Il *saldatore* porta un casco.
l'elettrodo|L'*elettrodo* deve essere asciutto.
preriscaldare|Bisogna *preriscaldare* l'acciaio.
molare/smerigliare|Dobbiamo *molare* i bordi.
la crepa|La *crepa* si vede appena.
la vite/il bullone|Stringa ogni *vite*.
allineare|Prima *allineiamo* i tubi.
la giunzione/il giunto|La *giunzione* è ermetica.`);
  v('rb-3', `
la trincea/lo scavo|La *trincea* è profonda due metri.
scavare|Domani vogliamo *scavare* la trincea.
posare|La squadra *posa* un chilometro al giorno.
l'escavatore/la scavatrice|L'*escavatore* lavora sul pendio.
la gru|La *gru* solleva il tubo.
il tracciato|Il *tracciato* passa per il bosco.
riempire|Poi *riempiamo* la trincea.
il cantiere|Il *cantiere* è chiuso.
il rivestimento|Il *rivestimento* protegge dalla ruggine.
il terreno/il suolo|Il *terreno* qui è molto duro.`);
  v('rb-4', `
la pressione|La *pressione* è troppo alta.
la prova di pressione|La *prova di pressione* dura 24 ore.
la perdita|Abbiamo trovato una piccola *perdita*.
la corrosione|La *corrosione* è il più grande nemico dell'acciaio.
la portata/il flusso|La *portata* viene misurata di continuo.
il collaudo|Il *collaudo* è la settimana prossima.
il verbale di prova|Firmi il *verbale di prova*, per favore.
la radiografia industriale|La *radiografia industriale* mostra difetti interni.
la tolleranza|La misura è fuori *tolleranza*.
la norma|Il lavoro rispetta la *norma*.`);
  v('rb-5', `
la sicurezza|La *sicurezza* viene prima di tutto.
il casco/l'elmetto|Vietato entrare senza *casco*.
i guanti|Porti sempre i *guanti*.
gli occhiali di protezione|Mettiti gli *occhiali di protezione*.
il pericolo|Attenzione, *pericolo*!
l'incidente|Per fortuna non c'è stato nessun *incidente*.
l'estintore|Dov'è l'*estintore* più vicino?
l'uscita di emergenza|L'*uscita di emergenza* deve restare libera.
la formazione|La *formazione* è obbligatoria.
transennare/delimitare|*Transenni* la zona.`);
  v('ge-1', `
come va?/come stai?|Ciao Marta, *come va?*
piacere/molto piacere|Sono Leo. *Piacere*.
di dove sei?|E tu, *di dove sei?*
che lavoro fai?|*Che lavoro fai*, Ana?
a proposito|*A proposito*, mi chiamo Max.
davvero?/sul serio?|*Davvero?* Non lo sapevo.
che cosa hai detto?/cosa hai detto?|Scusa, *che cosa hai detto?*
più lentamente/più piano|Puoi parlare *più lentamente*?
che cosa significa?/cosa vuol dire?|Non conosco questa parola. *Che cosa significa?*
ci vediamo!|Devo andare. *Ci vediamo!*`);
  v('ge-2', `
raccontami di più/dimmi di più|Sembra interessante. *Raccontami di più*.
dipende|*Dipende* dal giorno.
hai ragione|*Hai ragione*, è troppo tardi.
voglio dire/cioè|Alle nove, *voglio dire*, alle dieci.
a dire la verità/sinceramente|*A dire la verità*, non mi piace.
è vero|*È vero*, non ci avevo pensato.
non importa/non fa niente|Sei in ritardo, ma *non importa*.
per esempio/ad esempio|Mi piace lo sport, *per esempio* il tennis.
comunque/in ogni caso|*Comunque*, parliamo di altro.
che ne pensi?/che ne dici?|Ci andiamo domani. *Che ne pensi?*`);
  v('fl-1', `
il sorriso|Hai un *sorriso* bellissimo.
bello/carino|Oggi sei molto *bella*.
il complimento|Grazie per il *complimento*.
flirtare|Stai *flirtando* con me?
posso sedermi?|Ciao! *Posso sedermi?*
offrire/invitare|Posso *offrirti* un caffè?
affascinante|Sei davvero *affascinante*.
divertente/spiritoso|Ti trovo *divertente*.
timido|All'inizio sono un po' *timido*.
gli occhi|Mi piacciono i tuoi *occhi*.`);
  v('fl-2', `
l'appuntamento|Il nostro primo *appuntamento* è stato perfetto.
uscire con qualcuno|Ti va di *uscire con me*?
il numero di telefono|Mi dai il tuo *numero di telefono*?
hai voglia di/ti va di|*Hai voglia di* un gelato?
single/celibe|Sei *single*?
impegnato/occupato|Mi dispiace, sono *impegnato*.
mi piaci|Sai, *mi piaci*.
il bacio|Lei gli ha dato un *bacio*.
passare a prendere/venire a prendere|*Passo a prenderti* alle otto.
non essere interessato|Grazie, ma *non sono interessata*.`);
  v('fl-3', `
ti penso/penso a te|Buongiorno, *ti penso*.
mi manchi|*Mi manchi*, torna presto.
ti amo/ti voglio bene|*Ti amo* più di ieri.
abbracciare|Posso *abbracciarti*?
tesoro/amore|Buonanotte, *tesoro*.
innamorato|Credo di essere *innamorato*.
geloso|Non essere *geloso*.
avere in comune|*Abbiamo* molto *in comune*.
la relazione/il rapporto|Cerco una *relazione* seria.
lasciarsi/rompere|Si sono *lasciati* in estate.`);
  v('pr-6', `
il software|Il *software* è gratuito.
installare|Prima devi *installare* l'aggiornamento.
l'aggiornamento|L'*aggiornamento* corregge tre errori.
le impostazioni|Apri le *impostazioni*.
il file|Il *file* è danneggiato.
la cartella|La *cartella* è vuota.
l'interfaccia utente|L'*interfaccia utente* è semplice.
accedere/fare il login|Non riesco ad *accedere*.
bloccarsi/andare in crash|L'app continua a *bloccarsi*.
lo sviluppatore|Lo *sviluppatore* lavora da casa.`);

  v('wp-1', "la banana;l'arancia;il limone;l'uva;la fragola;la pera;la pesca;l'ananas;l'anguria/il cocomero;la ciliegia;il pomodoro;la patata;la cipolla;l'aglio;la carota;il cetriolo;la lattuga/l'insalata;il fungo;i fagioli;il mais");
  v('wp-2', "l'uovo;il formaggio;il burro;il riso;la pasta;l'olio;l'aceto;il sale;il pepe;lo zucchero;il miele;il pollo;il prosciutto;il piatto;il bicchiere;la forchetta;il coltello;il cucchiaio;la padella;la pentola");
  v('wp-3', "il cane;il gatto;il cavallo;la mucca;il maiale;la pecora;la capra;la gallina;l'uccello;il topo;il coniglio;l'orso;il lupo;il leone;la scimmia;il serpente;la tartaruga;l'ape;il ragno;lo squalo");
  v('wp-4', "il viso/la faccia;l'occhio;l'orecchio;il naso;la bocca;il dente;la lingua;i capelli;il collo;la spalla;il braccio;il gomito;il dito;la pancia/il ventre;il cuore;il ginocchio;il piede;la pelle;il sangue;l'osso");
  v('wp-5', "lunedì;martedì;mercoledì;giovedì;venerdì;sabato;domenica;gennaio;febbraio;marzo;giugno;luglio;agosto;ottobre;dicembre;la primavera;l'estate;l'autunno;l'inverno;il giorno festivo/la festa");
  v('wp-6', "tre;quattro;sei;sette;otto;nove;undici;dodici;quindici;venti;trenta;cinquanta;mille;il milione;la metà;il quarto;molto/tanto;poco;abbastanza;niente/nulla");
  v('wp-7', "dare;prendere;dire;sapere;conoscere;pensare;credere;avere bisogno di;cercare;trovare;chiedere/domandare;rispondere;aprire;chiudere;leggere;scrivere;ascoltare;capire;aspettare;aiutare");
  v('wp-8', "correre;camminare/andare a piedi;saltare;nuotare;volare;guidare;ballare;cantare;giocare;cucinare;pulire;lavare;portare;trasportare/portare;vendere;perdere;vincere;dimenticare;ricordare/ricordarsi;sognare");
  v('wp-9', "bello;brutto;vecchio;giovane;lungo;corto;alto;basso;veloce/rapido;lento;forte;debole;facile;pesante;pieno;vuoto;pulito;sporco;ricco;povero");
  v('wp-10', "l'insegnante/il professore;l'infermiere;l'ingegnere;l'avvocato;il poliziotto;il pompiere/il vigile del fuoco;il cuoco;il cameriere;il commesso/il venditore;l'elettricista;l'idraulico;il muratore;il meccanico;il parrucchiere;il contadino/l'agricoltore;il giornalista;l'attore;lo scrittore;l'artista;il pensionato");
  v('wp-11', "la scuola;l'ospedale;la chiesa;il ponte;la piazza;il semaforo;l'angolo;il marciapiede;il municipio/il comune;la biblioteca;la libreria;la panetteria/il panificio;il supermercato;il cinema;la piscina;il parcheggio;il distributore/la stazione di servizio;la fabbrica;la torre;la fermata");
  v('wp-12', "il divano;l'armadio;lo scaffale;la lampada;il tappeto;lo specchio;il frigorifero/il frigo;il forno;la lavatrice;le scale/la scala;il tetto;la parete/il muro;il pavimento;la coperta;il cuscino;l'asciugamano;il sapone;la scopa;il secchio;la presa");
  v('wp-13', "il vestito;la gonna;la maglietta;il maglione;il cappotto;il cappello;il berretto;i calzini/le calze;gli stivali;la cintura;la sciarpa;gli occhiali;l'orologio;l'anello;la collana;la borsa;il portafoglio;l'ombrello;il bottone;la biancheria intima");
  v('wp-14', "il mare;il lago;l'isola;il deserto;la valle;la collina;la cascata;la pietra/il sasso;la sabbia;il fiore;l'erba;la foglia;la radice;il cielo;la luna;la stella;la nuvola;la tempesta/il temporale;il fuoco;la terra");
  v('wp-15', "e;o/oppure;con;senza;per;in;su/sopra;sotto;tra/fra;davanti a;dietro;accanto a;di fronte a;fino a;da;contro;qui/qua;lì/là;adesso/ora;già");
  v('wp-16', "l'ora;il minuto;il giorno;il mese;il secolo;la mattina/il mattino;il pomeriggio;la notte;il fine settimana;presto;tardi;presto/tra poco;ancora;spesso;raramente;quasi;all'improvviso/improvvisamente;dopodomani;l'altro ieri;finalmente");
  v('wp-17', "il calcio;la partita;la squadra;il gol;la palla/il pallone;la bicicletta/la bici;la palestra;fare escursioni;la musica;la canzone;la chitarra;il film;il libro;il giornale;la foto;dipingere;il giocattolo;la festa;il regalo;la vacanza/le vacanze");
  v('wp-18', "felice/contento;triste;arrabbiato;nervoso;tranquillo/calmo;annoiato;sorpreso;confuso;solo/solitario;laborioso/diligente;pigro;intelligente;stupido;serio;onesto/sincero;educato/gentile;maleducato;paziente;coraggioso;gentile/cordiale");
  v('wp-19', "l'attrezzo/l'utensile;il martello;il cacciavite;la sega;le pinze/la pinza;la chiave inglese;il chiodo;il trapano;il metro a nastro;la livella;la scala;la pala;il legno;il metallo;il ferro;il calcestruzzo/il cemento;il cavo;la plastica;il tubo flessibile;la vernice");
  v('wp-20', "il computer;la tastiera;il portatile;la stampante;il disco rigido;la rete;il link/il collegamento;il sito web;il browser;la ricerca;copiare;incollare;tagliare;premere/cliccare;l'icona;il backup/la copia di sicurezza;il cloud;l'intelligenza artificiale;l'algoritmo;la libreria");
  v('wp-21', "l'intero/il numero intero;il commento;la riga;la parentesi;il punto e virgola;vero;falso;restituire;dichiarare;iterare;ordinare;filtrare;fare il refactoring;l'errore di sintassi;il tempo di esecuzione;il punto di interruzione;il codice sorgente;il linguaggio di programmazione;l'input/l'ingresso;l'output/l'uscita");
  v('wp-22', "decidere;permettere;vietare/proibire;evitare;descrivere;spiegare;inventare;soffrire;mentire;rubare;nascondere;crescere;sparire/scomparire;apparire;migliorare;peggiorare;prestare;restituire;guadagnare;aggiungere");
  v('wp-23', "la verità;la bugia;la libertà;la giustizia;la pace;la guerra;la vita;la morte;l'amore;l'odio;la speranza;il sogno;la forza;il potere;la conoscenza/il sapere;la decisione;la soluzione;il dubbio;l'abitudine;la pazienza");
  v('wp-24', "l'azienda/la ditta;il cliente;la fattura;il budget/il preventivo;il datore di lavoro;il dipendente/l'impiegato;il curriculum;il colloquio di lavoro;le dimissioni;il sindacato;l'appuntamento;il rapporto/la relazione;la firma;l'allegato;il reparto;gli straordinari;la dichiarazione dei redditi;la concorrenza;consegnare;ordinare");

  v('el-1', `
il quadro elettrico/l'armadio elettrico|Il *quadro elettrico* è nel capannone due.
la guida DIN|Il relè è montato sulla *guida DIN*.
la piastra di montaggio|Facciamo dei fori nella *piastra di montaggio*.
la canalina|I cavi sono nella *canalina*.
la barra collettrice/la sbarra|La *barra collettrice* è di rame.
il pressacavo|Stringi il *pressacavo*.
la ventola/il ventilatore|La *ventola* raffredda il quadro.
la messa a terra|Controlla prima la *messa a terra*.
l'etichettatura|Manca ancora l'*etichettatura*.
il grado di protezione|Che *grado di protezione* ha la custodia?`);
  v('el-2', `
il morsetto|Il *morsetto* è allentato.
la morsettiera|La *morsettiera* è in basso nel quadro.
il filo/il conduttore|Il *filo* blu è il neutro.
il puntalino|Ogni cavo flessibile ha bisogno di un *puntalino*.
la sezione|La *sezione* è troppo piccola.
spelare|Devi *spelare* il cavo.
crimpare|Dobbiamo *crimpare* i connettori.
il ponticello|Metti un *ponticello* tra i morsetti.
il conduttore di protezione|Il *conduttore di protezione* è giallo e verde.
cablare|Domani vogliamo *cablare* il quadro.`);
  v('el-3', `
l'interruttore|L'*interruttore* è spento.
il pulsante|Prema il *pulsante* verde.
l'arresto di emergenza|Hanno premuto l'*arresto di emergenza*.
il contattore|Il *contattore* accende il motore.
il relè|Il *relè* fa clic, ma non succede niente.
l'interruttore automatico|È scattato l'*interruttore automatico*.
l'interruttore differenziale/il salvavita|Prova regolarmente l'*interruttore differenziale*.
il fusibile|Il *fusibile* è bruciato.
l'interruttore principale|Prima spegni l'*interruttore principale*.
il salvamotore|Il *salvamotore* è regolato male.`);
  v('el-4', `
il componente|Questo *componente* è difettoso.
la resistenza|La *resistenza* si scalda.
il condensatore|Il *condensatore* accumula energia.
la bobina|La *bobina* genera un campo magnetico.
il diodo|Un *diodo* conduce in una sola direzione.
il transistor|Il *transistor* funziona come interruttore.
il circuito stampato/la scheda|Il *circuito stampato* ha quattro strati.
saldare|Devo *saldare* il cavo.
il sensore|Il *sensore* misura la temperatura.
il trasformatore|Il *trasformatore* ronza forte.`);
  v('el-5', `
la tensione/il voltaggio|La *tensione* è di 24 volt.
la corrente|La *corrente* è troppo alta.
la potenza|Il motore ha una *potenza* di due chilowatt.
la corrente continua|La batteria fornisce *corrente continua*.
la corrente alternata|La presa fornisce *corrente alternata*.
il cortocircuito|Un *cortocircuito* ha causato l'incendio.
l'alimentatore|L'*alimentatore* fornisce 24 volt.
lo strumento di misura|Bisogna calibrare lo *strumento di misura*.
senza tensione|L'impianto è ora *senza tensione*.
il circuito|Il *circuito* è aperto.`);
  v('el-6', `
il PLC/il controllore logico programmabile|Il *PLC* controlla tutto l'impianto.
l'ingresso|L'*ingresso* non è occupato.
l'uscita|L'*uscita* attiva la valvola.
il modulo|Il *modulo* ha 16 ingressi.
il tempo di ciclo|Il *tempo di ciclo* è sotto i dieci millisecondi.
il blocco dati|Il valore è nel *blocco dati*.
il blocco funzione|Il *blocco funzione* controlla la pompa.
il temporizzatore|Il *temporizzatore* funziona per cinque secondi.
il contatore|Il *contatore* è a zero.
il pannello operatore/l'HMI|Il *pannello operatore* mostra un guasto.`);
  v('el-7', `
l'accoppiatore DP/DP|L'*accoppiatore DP/DP* collega due reti.
il bus di campo|Il *bus di campo* è interrotto.
la resistenza di terminazione|Alla fine manca la *resistenza di terminazione*.
il nodo/la stazione|Un *nodo* non risponde.
lo switch|Lo *switch* ha otto porte.
il router|Il *router* collega entrambe le reti.
il firewall|Il *firewall* blocca l'accesso.
l'indirizzo IP|L'*indirizzo IP* è assegnato due volte.
la maschera di sottorete|La *maschera di sottorete* non è corretta.
il connettore|Il *connettore* non entra.`);
  v('el-8', `
il convertitore di frequenza/l'inverter|Il *convertitore di frequenza* regola la velocità.
il motore|Il *motore* gira troppo veloce.
la messa in servizio|La *messa in servizio* comincia lunedì.
il guasto|Il *guasto* è risolto.
la velocità di rotazione|La *velocità di rotazione* è troppo bassa.
il senso di rotazione|Controlla il *senso di rotazione* del motore.
il valore limite|Il *valore limite* è stato superato.
la manovra|Dopo ogni *manovra* aspettiamo un po'.
calibrare/tarare|Dobbiamo *calibrare* il sensore.
l'impianto|L'*impianto* è fermo da questa mattina.`);
  v('pl-1', `
lo schema elettrico|Lo *schema elettrico* ha venti pagine.
il disegno tecnico|Il *disegno tecnico* non è aggiornato.
la scala|La *scala* è uno a cinquanta.
la misura/la quota|Nel disegno manca una *misura*.
la distinta dei materiali|La *distinta dei materiali* è completa.
la planimetria/la pianta|La *planimetria* mostra tre stanze.
lo schema dei morsetti|Lo *schema dei morsetti* è nel quadro.
la bozza|È solo una prima *bozza*.
disegnare|Devo *disegnare* di nuovo il piano.
la revisione|L'ultima *revisione* è di maggio.`);
  v('pl-2', `
il capitolato|Il cliente scrive il *capitolato*.
la specifica funzionale|La *specifica funzionale* descrive la soluzione.
la pietra miliare|Abbiamo raggiunto la prima *pietra miliare*.
il cronoprogramma/il calendario|Siamo in ritardo sul *cronoprogramma*.
la stima dei costi|La *stima dei costi* era troppo bassa.
il tempo di consegna|Il *tempo di consegna* è di sei settimane.
l'ambito|Questo non fa parte dell'*ambito*.
la fattibilità|Prima controlliamo la *fattibilità*.
il committente|Il *committente* vuole più dettagli.
concludere/portare a termine|Vogliamo *concludere* il progetto a maggio.`);
  v('pl-3', `
il preventivo/l'offerta|Domani le mando il *preventivo*.
l'ordine/l'incarico|Abbiamo ricevuto l'*ordine*.
la gara d'appalto|La *gara d'appalto* si chiude a marzo.
lo sconto|Può farci uno *sconto*?
l'IVA|Il prezzo è senza *IVA*.
le condizioni di pagamento|Le *condizioni di pagamento* sono a pagina tre.
valido|Il preventivo è *valido* per trenta giorni.
la tariffa oraria|Qual è la sua *tariffa oraria*?
l'acconto|Chiediamo un *acconto*.
la conferma d'ordine|Ci mandi una *conferma d'ordine*, per favore.`);
  v('pl-4', `
la responsabilità civile/la responsabilità|La *responsabilità civile* è regolata nel contratto.
la garanzia|La *garanzia* è di due anni.
la penale|In caso di ritardo c'è una *penale*.
l'accordo di riservatezza|Prima firmiamo un *accordo di riservatezza*.
il diritto d'autore|Il *diritto d'autore* protegge anche il software.
la licenza|La *licenza* scade a dicembre.
la protezione dei dati|La *protezione dei dati* è obbligatoria.
la dichiarazione di conformità|Senza *dichiarazione di conformità* non possiamo consegnare.
il periodo di preavviso|Il *periodo di preavviso* è di tre mesi.
il risarcimento|Il cliente chiede un *risarcimento*.`);
  v('pr-7', `
lo sviluppo software|Lo *sviluppo software* è un lavoro di squadra.
il caso d'uso|Questo *caso d'uso* è raro.
il prototipo|Il *prototipo* sarà pronto tra due settimane.
il test di accettazione|Il cliente fa il *test di accettazione*.
la progettazione del software|Una buona *progettazione del software* fa risparmiare tempo.
il modello di dati|Il *modello di dati* è troppo complicato.
il diagramma di flusso|Il *diagramma di flusso* mostra ogni passo.
lo sforzo|Lo *sforzo* è più grande del previsto.
dare priorità a|Dobbiamo *dare priorità ai* compiti.
retrocompatibile|La nuova versione è *retrocompatibile*.`);

  v('wp-25', "il motore elettrico;l'avvolgimento;il filo metallico;la batteria/la pila;la batteria ricaricabile;il caricabatterie/il caricatore;la lampadina;la prolunga;l'adattatore;la custodia/l'involucro;la saldatura;il saldatore;la spelafili;il tronchese/le tronchesi;il cercafase;il conduttore di fase/la fase;il conduttore neutro/il neutro;l'isolamento;il falso contatto;il blackout/l'interruzione di corrente");
  v('wp-26', "il programma;il linguaggio ladder/il diagramma a contatti;il fronte;il fronte di salita;il bit;il byte;il segnale;il merker;l'indirizzo;il valore nominale/il setpoint;il valore effettivo;il regolatore/il controllore;il feedback/la retroazione;l'interblocco;la modalità manuale;la modalità automatica;confermare/tacitare;trasferire;simulare;l'azionamento");
  v('wp-27', "il cavo di rete;la porta;il gateway;l'accesso;la larghezza di banda;il pacchetto di dati;l'indirizzo MAC;senza fili/wireless;connesso/collegato;disconnesso/scollegato;la crittografia;il certificato;l'accesso remoto;il messaggio di errore;riavviare;configurare;impostare/installare;il centro dati;il servizio;lo spazio di archiviazione");
  v('wp-28', "il progetto;il compito;il piano;il responsabile di progetto/il capoprogetto;la data di consegna;la priorità;il rischio;l'ordine/la sequenza;la consegna;il verbale;la persona di contatto/il referente;l'autorizzazione/il permesso;il subappaltatore;l'interfaccia;i costi dei materiali;l'orario di lavoro;puntuale;in ritardo;finito/pronto;riassumere");
  v('wp-29', "la clausola;la parte contraente;la durata;rescindere/disdire;prolungare/rinnovare;la normativa/il regolamento;il tribunale;il giudice;la causa/la denuncia;il testimone;il brevetto;il marchio/la marca;essere responsabile;obbligato;autorizzato;per iscritto;a voce/orale;legalmente valido;la procura;la multa");
  v('wp-30', "elettrico;meccanico;impermeabile;inossidabile;flessibile;rigido;cavo;spesso;sottile;stretto;largo;profondo;piatto;liscio;ruvido;affilato;allentato/lento;saldo/stretto;difettoso/guasto;intercambiabile");
  v('wp-31', "le fondamenta;l'impalcatura/il ponteggio;il cemento;il mattone;la lamiera;il camion;il carrello elevatore/il muletto;il rimorchio;l'operaio edile/l'operaio;il caposquadra;forare/trapanare;misurare;sollevare;tagliare;fissare;smontare;montare;il rumore;la polvere;il gilet ad alta visibilità/il giubbotto catarifrangente");
  v('wp-32', "la lunghezza;la larghezza;l'altezza;la profondità;il peso;la velocità;la temperatura;la quantità;l'angolo;il cerchio;il quadrato;il triangolo;il rettangolo;la linea;la superficie/l'area;il volume;la distanza;doppio;mezzo;circa/più o meno");
  v('wp-33', "il dolore;il raffreddore;l'influenza;la tosse;la ferita;il cerotto;la fasciatura/la benda;la compressa/la pastiglia;la ricetta;l'allergia;l'ambulanza;l'emergenza;il dentista;stordito/che ha le vertigini;ferito;incinta;aiuto!;l'assicurazione sanitaria;sanguinare;riprendersi/rimettersi");
  v('wp-34', "il ragazzo/il fidanzato;la ragazza/la fidanzata;la coppia;il fidanzamento;il matrimonio;il marito;la moglie;attraente;carino/dolce;romantico;tenero/affettuoso;fedele;infedele;divorziato;l'abbraccio;il rifiuto;baciare;sposarsi;fidarsi;conoscere qualcuno");
  v('wp-35', "il menù/la carta;l'antipasto;il piatto principale;il dolce/il dessert;la bevanda;la mancia;la zuppa/la minestra;il gelato;la torta;il vino;la birra;il succo;il tovagliolo;la bottiglia;vegetariano;squisito/delizioso;piccante;salato;amaro;prenotare/riservare");
  v('wp-36', "l'autostrada;l'ingorgo;la patente;la gomma/lo pneumatico;il freno;il volante;la cintura di sicurezza;la benzina;l'officina;il guasto;l'aereo;la nave;l'autobus;la metropolitana/la metro;la moto;girare/svoltare;fermarsi;parcheggiare;sorpassare;il pedone");
  v('wp-37', "mostrare;raccontare;restare/rimanere;seguire;sentire;sperare;scegliere;smettere di;finire/terminare;usare/utilizzare;provare;mandare/spedire;ricevere;mettere;tirare;spingere;lanciare/gettare;prendere/afferrare;cadere;rompere");
  v('wp-38', "sorridere;ridere;piangere;gridare/urlare;sussurrare;respirare;svegliarsi;sedersi;vestirsi;sbrigarsi;organizzare;raccogliere/collezionare;separare;collegare/unire;ripetere;tradurre;compitare;imparare a memoria;esercitarsi;correggere");
  v('wp-39', "sostenere/affermare;confermare;rifiutarsi di;influenzare;menzionare/accennare;consigliare/raccomandare;avvertire/avvisare;esigere/pretendere;sostituire;adattare/adeguare;tenere conto di/considerare;impedire;contribuire;riferirsi a;constatare/accorgersi di;distribuire;ampliare/espandere;ridurre/diminuire;assumersi/incaricarsi di;riflettere");
  v('wp-40', "garantire/assicurare;illustrare;sostenere/appoggiare;alimentare/fomentare;discutere/dibattere;accelerare;ostacolare/complicare;insabbiare/occultare;immischiarsi/intromettersi;ammettere/riconoscere;minimizzare/sminuire;prevalere/predominare;ingannare;imporsi/affermarsi;mediare/conciliare;sfruttare;stimolare/incoraggiare;superare/vincere;criticare;interiorizzare");
  v('wp-41', "importante;possibile;impossibile;necessario;semplice;complicato;interessante;noioso;pericoloso;sicuro;giusto/corretto;sbagliato;uguale/stesso;diverso/differente;utile;gratis/gratuito;occupato;disponibile;aperto;chiuso");
  v('wp-42', "adeguato/appropriato;vistoso/appariscente;dettagliato;notevole;urgente;chiaro/inequivocabile;definitivo;necessario/richiesto;adatto/idoneo;coscienzioso;credibile;fondamentale/basilare;eccellente;a breve termine;a lungo termine;evidente/ovvio;travolgente/schiacciante;controverso/discusso;inaspettato/imprevisto;efficace");
  v('wp-43', "molto;troppo;piuttosto/abbastanza;solo/soltanto;perfino/addirittura;probabilmente;naturalmente/certo;purtroppo;magari/speriamo;insieme;da solo/solo;dappertutto/ovunque;da nessuna parte;da qualche parte;dentro;fuori;soprattutto/specialmente;normalmente/di solito;subito/immediatamente;proprio adesso/appena");
  v('wp-44', "prima/innanzitutto;infine/alla fine;inoltre;invece;a differenza di/al contrario di;a causa di;grazie a;affinché/perché;a meno che;appena/non appena;più si fa, meglio è;in fondo/fondamentalmente;in generale/generalmente;in altre parole/cioè;in sintesi/riassumendo;per quanto riguarda/quanto a;o o;né né;altrimenti/se no;nel frattempo/intanto");
  v('wp-45', "il denaro/i soldi;la moneta;la banconota;il conto;il bonifico;il bancomat/lo sportello automatico;la carta di credito;in contanti;la ricevuta/lo scontrino;la commissione/la tassa;le spese;il reddito;l'azione;la pensione;prendere in prestito;spendere;prelevare/ritirare;valere;conveniente/economico;cambiare");
  v('wp-46', "l'università;l'alunno/lo studente;lo studente;la lezione;la materia;il voto;il dizionario/il vocabolario;la frase;la parola;la pronuncia;la grammatica;l'esercizio;i compiti;la pagina;la penna;la matita;il quaderno;la formazione professionale/la formazione;superare/passare;essere bocciato/non superare");
  v('wp-47', "telefonare/chiamare;riattaccare;rispondere;il messaggio;la segreteria telefonica;il cellulare/il telefonino;il prefisso;occupato;la lettera;la busta;il francobollo;il pacco;il mittente;il destinatario;l'oggetto;cordiali saluti/distinti saluti;gentili signore e signori;richiamare;inoltrare;rispondere");
  v('wp-48', "il paese;la capitale;il cittadino;le elezioni/l'elezione;il partito;il presidente;il diritto;il dovere/l'obbligo;l'uguaglianza;l'economia;la disoccupazione;lo sciopero;il confine/la frontiera;il rifugiato/il profugo;la maggioranza;la minoranza;il progresso;l'inquinamento;il cambiamento climatico;le energie rinnovabili");
  v('wp-49', "la Germania;l'Austria;la Svizzera;la Spagna;l'Inghilterra;la Francia;l'Italia;i Paesi Bassi;la Polonia;la Turchia;gli Stati Uniti;il Messico;tedesco;spagnolo;inglese;francese;italiano;lo straniero;all'estero;la lingua madre/la madrelingua");
  v('wp-50', "la disputa/lo scontro;la misura/il provvedimento;l'incentivo/lo stimolo;la facciata;la credibilità;l'approccio;lo sfondo/il retroscena;il divario;il malinteso/l'equivoco;la battuta d'arresto/il contrattempo;la conclusione;l'ovvietà;la portata;lo sconvolgimento;la discrepanza/l'incongruenza;l'eredità/il lascito;la diversità/la varietà;la contraddizione;il nesso/il contesto;la fiducia/l'ottimismo");

  v('b2-7', `
il titolo/il titolone|Il *titolo* era ingannevole.
la fonte|Dimmi qual è la tua *fonte*.
la voce/la diceria|È solo una *voce*.
pubblicare|Vogliono *pubblicare* l'articolo domani.
il sondaggio|Secondo il *sondaggio*, la maggioranza è a favore.
parziale/di parte|Il rapporto è *parziale*.
la libertà di espressione|La *libertà di espressione* è un diritto fondamentale.
diffondere|Non si devono *diffondere* bugie.
lo spettatore|Ogni *spettatore* poteva votare.
informazioni affidabili|Abbiamo bisogno di *informazioni affidabili*.`);
  v('b2-8', `
trovare una soluzione|Dobbiamo *trovare una soluzione*.
affrontare|Dobbiamo *affrontare* il problema.
la sfida|È una vera *sfida*.
al primo colpo/al primo tentativo|Ha funzionato *al primo colpo*.
la deviazione|Abbiamo dovuto fare una *deviazione*.
temporaneo/provvisorio|È solo una soluzione *temporanea*.
contare su/fare affidamento su|Puoi *contare su* di me.
la scusa|Non è una buona *scusa*.
sotto pressione|Lavora bene *sotto pressione*.
la via d'uscita|C'è sempre una *via d'uscita*.`);
  v('b2-9', `
in anticipo|Bisogna pagare *in anticipo*.
a poco a poco/pian piano|*A poco a poco* è migliorato.
d'ora in poi/da ora in poi|*D'ora in poi* lo faremo in modo diverso.
allo stesso tempo/contemporaneamente|Parlavano tutti e due *allo stesso tempo*.
alla lunga/a lungo andare|*Alla lunga* è troppo caro.
allora/a quel tempo|*Allora* non c'era internet.
la durata|La *durata* dipende dal tempo.
il periodo|In questo *periodo* eravamo chiusi.
imminente|Parliamo delle elezioni *imminenti*.
in arretrato/scaduto|Il pagamento è *scaduto*.`);
  v('b2-10', `
l'intenzione|Non era mia *intenzione*.
apposta/di proposito|L'ha fatto *apposta*.
per sbaglio/senza volere|L'ho cancellato *per sbaglio*.
desiderare/avere nostalgia di|Lei *desidera* la tranquillità.
esitare|Non *esitare* a chiedermi.
deciso/determinato|È assolutamente *decisa*.
fare a meno di/rinunciare a|Possiamo *fare a meno della* macchina.
il proposito|Il mio *proposito* è dormire di più.
allettante/invitante|L'offerta è *allettante*.
cambiare idea|Ho *cambiato idea*.`);
  v('c1-5', `
però/certo|È buono; *però* è anche caro.
nella misura in cui|È vero *nella misura in cui* tutti sono coinvolti.
indipendentemente da|Tutti possono partecipare, *indipendentemente dall'*età.
dunque/quindi|Mancano i dati, *dunque* non c'è nessun rapporto.
non da ultimo/soprattutto|È stato un successo, *non da ultimo* grazie alla squadra.
in breve/in poche parole|*In breve*, non ha funzionato.
a questo proposito/in questo senso|*A questo proposito* hai ragione.
il nocciolo della questione|È questo *il nocciolo della questione*.
supponendo che/ammesso che|*Supponendo che* non piova, andremo.
per mezzo di/mediante|Lo spiega *per mezzo di* un esempio.`);
  v('c1-6', `
la competitività|L'innovazione rafforza la *competitività*.
il gruppo aziendale/la multinazionale|Il *gruppo aziendale* ha dieci filiali.
l'acquisizione|L'*acquisizione* è costata miliardi.
la quota|La loro *quota* di mercato cresce; è del venti per cento.
oscillare/fluttuare|I prezzi *oscillano* molto.
la ripresa/il boom|La *ripresa* non è durata molto.
la bancarotta/il fallimento|L'azienda è sull'orlo della *bancarotta*.
la catena di fornitura|La *catena di fornitura* è interrotta.
redditizio|Lo stabilimento non è più *redditizio*.
esternalizzare|Vogliono *esternalizzare* la produzione.`);
  v('c1-7', `
l'autostima|Le lodi rafforzano l'*autostima*.
reprimere/rimuovere|Ha *represso* il ricordo.
rancoroso/permaloso|Per fortuna non è *rancorosa*.
la motivazione/la spinta|Gli manca la *motivazione*.
l'empatia|L'*empatia* si può imparare.
sopraffatto/oberato|Mi sento completamente *sopraffatto*.
sereno/pacato|È rimasta sorprendentemente *serena*.
il rancore|Serba un vecchio *rancore*.
confidarsi con|Si è *confidata con* suo fratello.
la resilienza|Qui ci vuole *resilienza*.`);
  v('c1-8', `
la concessione|Entrambe le parti hanno fatto una *concessione*.
insistere su|*Insiste su* una risposta.
il vicolo cieco/lo stallo|Le trattative sono in un *vicolo cieco*.
fondato/solido|Non è un argomento *fondato*.
cedere|Alla fine ha dovuto *cedere*.
il potere contrattuale|Senza alternativa non abbiamo *potere contrattuale*.
fare da mediatore|Qualcuno deve *fare da mediatore* tra loro.
venire incontro|Può *venirci incontro*?
l'intesa/l'accordo|La nostra *intesa* vale ancora.
far cambiare idea|Nessuno è riuscito a *fargli cambiare idea*.`);
  v('c1-9', `
la svolta|I ricercatori hanno ottenuto una *svolta*.
rivoluzionario/pionieristico|È stata un'invenzione *rivoluzionaria*.
obsoleto/antiquato|La tecnologia è *obsoleta* da tempo.
la sorveglianza|La *sorveglianza* è in aumento.
l'effetto collaterale|Ogni tecnologia ha un *effetto collaterale*.
eticamente accettabile|È *eticamente accettabile*?
sfruttare|Dobbiamo *sfruttare* meglio l'energia solare.
l'entità|L'*entità* del danno non è chiara.
la dipendenza|Il cellulare può diventare una *dipendenza*.
tenere il passo/stare al passo|Riusciamo appena a *tenere il passo*.`);
  v('c1-10', `
di punto in bianco|Ha chiamato *di punto in bianco*.
svelare il segreto|Chi ha *svelato il segreto*?
chiudere un occhio|Il capo ha *chiuso un occhio*.
avere un sacco da fare|Al momento *ho un sacco da fare*.
buttarsi|*Buttati* e basta.
incrociare le dita|*Incrocio le dita* per te.
mantenere il sangue freddo|In una crisi bisogna *mantenere il sangue freddo*.
dettare legge|Qui è lei a *dettare legge*.
essere sulla stessa barca|*Siamo* tutti *sulla stessa barca*.
rompere il ghiaccio|Una barzelletta può *rompere il ghiaccio*.`);
  v('c1-11', `
sobrio/semplice|L'ambiente è *sobrio*, ma elegante.
rigoglioso/lussureggiante|Il giardino è *rigoglioso*.
delicato/spinoso|È un tema *delicato*.
vago/impreciso|Ha dato solo una risposta *vaga*.
monotono|Il lavoro alla catena è *monotono*.
di sfuggita|L'ha menzionato solo *di sfuggita*.
impeccabile/perfetto|La sua pronuncia è *impeccabile*.
ambivalente/contrastante|Ho sentimenti *ambivalenti*.
brullo/arido|Il paesaggio è *brullo*.
tangibile/concreto|Non c'è ancora nessun risultato *tangibile*.`);
  v('c1-12', `
la tesi|La sua *tesi* è audace.
esporre|Nel primo capitolo *espone* il suo metodo.
il campione|Il *campione* era troppo piccolo.
comprovare/avvalorare|Non ha potuto *comprovare* l'affermazione.
mettere in discussione|Bisogna *mettere in discussione* tutto.
dedurre/concludere|Da questo non si può *dedurre* niente.
la nota a piè di pagina|La fonte è nella *nota a piè di pagina*.
lo stato della ricerca|Prima descrivo lo *stato della ricerca*.
probante/significativo|Le cifre non sono molto *probanti*.
citare|Bisogna *citare* bene la fonte.`);
  v('c2-5', `
l'allusione|Nessuno ha capito l'*allusione*.
con ironia/tra il serio e il faceto|Lo dicevo *con ironia*.
beffardo/canzonatorio|Aveva un sorriso *beffardo*.
l'eufemismo|Dire così è un *eufemismo*.
mordace/pungente|Ha scritto una critica *mordace*.
equivoco|Le sue parole erano *equivoche*.
simulare/ostentare|Ha *simulato* interesse.
smascherare|L'ho *smascherato* subito.
la frecciata|È stata una *frecciata* al capo.
taciturno|Il vecchio era *taciturno*.`);
  v('c2-6', `
l'abuso di potere|L'hanno accusato di *abuso di potere*.
l'arbitrio|I cittadini soffrivano per l'*arbitrio*.
trattare con condiscendenza|Smettila di *trattarmi con condiscendenza*.
ribellarsi/insorgere|Il popolo si è *ribellato*.
latente/subliminale|C'era un conflitto *latente*.
la mente/il burattinaio|Non hanno mai preso la *mente*.
placare/rabbonire|Ha cercato di *placare* la folla.
cedere/rinunciare a|Il re ha dovuto *cedere* il potere.
di propria iniziativa|Ha agito *di propria iniziativa*.
la supremazia|Hanno perso la loro *supremazia*.`);
  v('c2-7', `
la malinconia|C'era *malinconia* nella sua voce.
caduco/transitorio|Ogni cosa bella è *caduca*.
lo struggimento/l'anelito|Lo *struggimento* non lo lasciava.
luccicare|Il mare *luccicava* al chiaro di luna.
il crepuscolo/l'imbrunire|Al *crepuscolo* tutto sembrava strano.
vagare/girovagare|Di notte *vagava* per la città.
l'abisso|Guardava nell'*abisso*.
inebriante/ammaliante|Il profumo era *inebriante*.
ammutolire|All'improvviso la folla è *ammutolita*.
il conforto|Ha trovato *conforto* da sua nonna.`);
  v('c2-8', `
trovarsi a proprio agio|Sul palco *si trova a proprio agio*.
andare controcorrente|Gli piace *andare controcorrente*.
darsi la zappa sui piedi|Ti stai *dando la zappa sui piedi*.
cercare il pelo nell'uovo|Non *cerchiamo il pelo nell'uovo*.
essere appeso a un filo|Il progetto *è appeso a un filo*.
spifferare i segreti|Le piace *spifferare i segreti*.
fasciarsi la testa prima di rompersela|Non *fasciarti la testa prima di rompertela*.
farsi bello con le penne altrui|Gli piace *farsi bello con le penne altrui*.
il terzo incomodo|Io ero *il terzo incomodo*.
pagarne le conseguenze|Adesso devi *pagarne le conseguenze*.`);
  v('c2-9', `
disdegnare|Ha *disdegnato* ogni aiuto.
evocare|La canzone *evoca* vecchi tempi.
sventare/vanificare|La polizia ha *sventato* il piano.
contorcersi|Si *contorceva* a ogni domanda.
sfuggire di mano|Il dibattito è *sfuggito di mano*.
denunciare|Ha *denunciato* gli abusi.
tramare/ordire|Che cosa state *tramando*?
travisare/distorcere|L'articolo *travisa* i fatti.
trapelare|Niente deve *trapelare*.
fare tesoro di|*Fai tesoro del* mio consiglio.`);
  v('c2-10', `
passato in giudicato/definitivo|La sentenza è *definitiva*.
la negligenza|Risponde in caso di *negligenza*.
la forza maggiore|Un terremoto è considerato *forza maggiore*.
nullo/privo di effetto|Così il contratto è *nullo*.
l'accordo extragiudiziale/la transazione|Hanno raggiunto un *accordo extragiudiziale*.
la giurisdizione|Quale *giurisdizione* è competente?
la prescrizione|La *prescrizione* scatta dopo tre anni.
fatto salvo/senza pregiudizio di|Questo vale, *fatto salvo* ogni altro diritto.
la clausola/la condizione|Rispettiamo ogni *clausola*.
l'inadempimento contrattuale|Sarebbe un chiaro *inadempimento contrattuale*.`);
  v('c2-11', `
l'essenza|Questo coglie l'*essenza* della questione.
la fallacia/il sofisma|Questa idea è una *fallacia*.
la casualità|Lo disturbava la *casualità* della scelta.
essere insito in|Il rischio *è insito nella* libertà.
indispensabile/irrinunciabile|La fiducia è *indispensabile*.
il paradosso|Qui sta il *paradosso*.
il libero arbitrio|Esiste il *libero arbitrio*?
la percezione|La *percezione* spesso ci inganna.
aperto|Conduciamo un dibattito *aperto*.
la ricerca/l'aspirazione|La *ricerca* della felicità è antichissima.`);
  v('c2-12', `
va da sé/inutile dire|*Va da sé* che aiuteremo.
volente o nolente|*Volente o nolente*, ci devi andare.
tanto di cappello|*Tanto di cappello* per il tuo risultato!
ci mancava solo questa|Adesso piove anche. *Ci mancava solo questa*.
a pensarci bene/visto così|*A pensarci bene*, hai ragione.
di punto in bianco/così|Se n'è andato *di punto in bianco*.
per un pelo/per un soffio|Ho evitato l'incidente *per un pelo*.
alla cieca/a caso|Sono passato *a caso*.
nel complesso/tutto sommato|*Nel complesso* sono soddisfatto.
figuriamoci/tanto meno|Non sa cucinare, *figuriamoci* fare dolci.`);
})(typeof window !== 'undefined' ? window : globalThis);
