/* Weitere Grammatik-Happen für Englisch und Spanisch: Mengen, das kleine s und typische Stolperstellen.
   Aufbau: Kennung, Stufe, Titel, Wann?, Regeln (je Zeile eine), Beispiele, Übungen */
(function (root) {
  const mk = root.GRAMMATIK_MK = (id, level, title, when, body, ex, qs) => root.GRAMMAR.push({ id, lang: id.slice(0, 2), level, title, when, body: '<ul>' + body.trim().split('\n').map(x => `<li>${x}</li>`).join('') + '</ul>', ex: ex.trim().split('\n').map(x => x.split('|')), qs });

  /* ---------- Englisch ---------- */
  mk('en-s', 'A1', 'Wann kommt ein -s dran?', 'Ein kleines s hat im Englischen drei Aufgaben. Frag dich: Verb, Mehrzahl oder Besitz?', `
<b>Verb bei he, she, it</b>: I work, aber he work<b>s</b>. Nur in der Gegenwart.
<b>Mehrzahl</b>: one car, two car<b>s</b>.
<b>Besitz</b>: Anna<b>'s</b> car = Annas Auto.
Nach s, sh, ch, x, o kommt <b>-es</b>: he watch<b>es</b>, he go<b>es</b>. Aus Konsonant + y wird <b>-ies</b>: he stud<b>ies</b>.
<b>Kein s</b> nach do/does, can, must, will und in der Vergangenheit: She can swim. Does he work?`,
`He works in an office.|Er arbeitet in einem Büro.
My brother's car is red.|Das Auto meines Bruders ist rot.`, `
She ___ coffee every day.|drinks|drink|drinkes|she: Verb + s.
They ___ in Berlin.|live|lives|living|they ist keine Einzahl: kein s.
He can ___ very well.|swim|swims|swimming|Nach can nie ein s.
This is my ___ house. (meiner Schwester)|sister's|sisters|sister|Besitz: 's.
He ___ TV in the evening.|watches|watchs|watch|Nach ch kommt -es.`);
  mk('en-lets', 'A1', 'Aufforderung: Come! Don’t! Let’s!', 'Wenn du jemanden bittest, etwas zu tun, oder etwas gemeinsam vorschlägst.', `
Aufforderung = Grundform: <b>Open</b> the door, please.
Verneint mit <b>don't</b>: Don't open the door.
Gemeinsam: <b>let's</b> + Grundform: Let's go!`,
`Let's go home.|Gehen wir nach Hause.
Don't wait for me.|Warte nicht auf mich.`, `
___ the window, please.|Close|Closes|Closing|Aufforderung = Grundform.
___ forget your key!|Don't|Not|Doesn't|Verneint: don't.
Let's ___ a break.|take|takes|to take|let's + Grundform ohne to.
___ go to the beach!|Let's|Lets|Let|let's = let us.
Please ___ late.|don't be|not be|aren't|Auch bei be: don't be.`);
  mk('en-muchmany', 'A2', 'much, many, a lot of', 'Wenn du „viel“ oder „viele“ sagst. Die Frage ist: Kann ich es zählen?', `
<b>many</b> + Zählbares in der Mehrzahl: many books = viele Bücher
<b>much</b> + nicht Zählbares: much water, much time, much money = viel Wasser, Zeit, Geld
In normalen Aussagen klingt <b>a lot of</b> am besten und passt immer: a lot of books, a lot of water
much und many vor allem in Fragen, Verneinungen und nach too, so, how: How <b>much</b>? too <b>many</b>
Falle: <b>money</b> ist nicht zählbar: How much money?`,
`How many friends do you have?|Wie viele Freunde hast du?
I don't have much time.|Ich habe nicht viel Zeit.`, `
How ___ water do you drink?|much|many|lots|Wasser kann man nicht zählen: much.
How ___ books do you read?|many|much|lot|Bücher kann man zählen: many.
We don't have ___ money.|much|many|lots|money ist nicht zählbar.
There are too ___ cars here.|many|much|lot|cars: zählbar, Mehrzahl.
She has ___ friends.|a lot of|much|a lot|Aussage: a lot of + Nomen.`);
  mk('en-few', 'A2', 'few, little, fewer, less', 'Wenn es um „wenig“ oder „wenige“ geht. Gleiche Frage wie bei much und many.', `
<b>few</b> + Zählbares: few people = wenige Leute
<b>little</b> + nicht Zählbares: little time = wenig Zeit
Mit <b>a</b> klingt es positiv: <b>a few</b> friends = ein paar Freunde, <b>a little</b> milk = ein bisschen Milch
Weniger: <b>fewer</b> cars (zählbar), <b>less</b> traffic (nicht zählbar). Mehr: immer <b>more</b>`,
`I have a few questions.|Ich habe ein paar Fragen.
Can I have a little milk?|Kann ich ein bisschen Milch haben?`, `
I have ___ friends in London. (ein paar)|a few|a little|little|friends: zählbar.
There is ___ milk in the glass. (ein bisschen)|a little|a few|few|milk: nicht zählbar.
We need ___ time than before.|less|fewer|few|time: nicht zählbar.
There are ___ cars on Sunday.|fewer|less|little|cars: zählbar.
He has very ___ money.|little|few|fewer|money: nicht zählbar.`);
  mk('en-domake', 'A2', 'do oder make?', 'Beides heißt „machen“. do = eine Tätigkeit, make = etwas entsteht.', `
<b>do</b>: do homework, do sport, do the dishes, do a job, do a favour
<b>make</b>: make coffee, make a cake, make a mistake, make a decision, make money
Merkhilfe: Liegt danach etwas Neues auf dem Tisch? Dann <b>make</b>.`,
`I do my homework.|Ich mache meine Hausaufgaben.
She makes a cake.|Sie macht einen Kuchen.`, `
I have to ___ my homework.|do|make|take|Aufgabe = do.
He ___ a mistake yesterday.|made|did|does|Ein Fehler entsteht: make.
Can you ___ me a favour?|do|make|give|Feste Verbindung: do a favour.
Let's ___ some coffee.|make|do|cook|Es entsteht etwas: make.
We must ___ a decision.|make|do|meet|Feste Verbindung: make a decision.`);
  mk('en-saytell', 'A2', 'say, tell, speak, talk', 'Vier Wörter rund ums Sagen und Sprechen.', `
<b>say</b> something: She said hello. Ohne Person dahinter.
<b>tell</b> + Person: Tell <b>me</b> the truth.
<b>speak</b> + Sprache: I speak German. <b>talk to / about</b>: sich unterhalten`,
`She said that she was tired.|Sie sagte, dass sie müde war.
Tell me your name.|Sag mir deinen Namen.`, `
She ___ me a story.|told|said|spoke|Mit Person: tell.
He ___ that he was ill.|said|told|talked|Ohne Person: say.
Do you ___ English?|speak|say|tell|Sprache: speak.
We ___ about the weather.|talked|said|told|sich unterhalten: talk about.
Please ___ me the truth.|tell|say|speak|Mit Person: tell.`);
  mk('en-tags', 'B1', 'Nachfragen: isn’t it? don’t you?', 'Wenn du im Deutschen „oder?“ oder „nicht wahr?“ anhängst.', `
Satz positiv, Anhang negativ: It <b>is</b> cold, <b>isn't</b> it?
Satz negativ, Anhang positiv: You <b>don't</b> smoke, <b>do</b> you?
Ohne Hilfsverb nimmst du do/does/did: She works here, <b>doesn't</b> she?`,
`You are tired, aren't you?|Du bist müde, oder?
He doesn't know, does he?|Er weiß es nicht, oder?`, `
It is cold today, ___?|isn't it|is it|doesn't it|is → isn't.
You speak German, ___?|don't you|aren't you|do you|Gegenwart ohne Hilfsverb: don't.
She can't swim, ___?|can she|can't she|does she|Negativ → positiv.
They were late, ___?|weren't they|didn't they|were they|were → weren't.
He didn't call, ___?|did he|didn't he|does he|didn't → did.`);
  mk('en-perfcont', 'B1', 'have been doing', 'Wenn etwas früher begann und bis jetzt andauert. Die Dauer ist wichtig.', `
<b>have / has been</b> + -ing: I have been learning for two years.
<b>for</b> + Zeitraum: for two hours. <b>since</b> + Zeitpunkt: since Monday.
Ergebnis fertig? Dann einfaches Perfect: I have read the book.
Deutsch „seit“ + Gegenwart wird Englisch <b>have been</b>.`,
`It has been raining for two hours.|Es regnet seit zwei Stunden.
How long have you been waiting?|Wie lange wartest du schon?`, `
I have been ___ for an hour.|waiting|waited|wait|have been + -ing.
She has been working here ___ 2020.|since|for|from|Zeitpunkt: since.
We have been learning English ___ three years.|for|since|during|Zeitraum: for.
How long ___ you been living here?|have|are|do|have been living.
He ___ been sleeping all day.|has|have|is|he → has.`);
  mk('en-self', 'B1', 'myself, yourself, each other', 'Wenn jemand etwas mit sich selbst macht oder zwei sich gegenseitig.', `
<b>myself, yourself, himself, herself, itself, ourselves, yourselves, themselves</b>
Sich gegenseitig: <b>each other</b>: They love each other.
Oft braucht Englisch gar nichts: sich erinnern = remember, sich treffen = meet, sich fühlen = feel.`,
`He cut himself.|Er hat sich geschnitten.
They help each other.|Sie helfen sich gegenseitig.`, `
I hurt ___ yesterday.|myself|me|mine|ich mich: myself.
They love ___ very much. (sich gegenseitig)|each other|themselves|them|gegenseitig: each other.
She made the cake ___.|herself|himself|her|she → herself.
I feel ___ today.|good|myself good|me good|feel ohne sich.
We did it ___.|ourselves|us|ourself|we → ourselves.`);
  mk('en-both', 'B1', 'both, either, neither', 'Wenn es um genau zwei Dinge oder Personen geht.', `
<b>both … and</b> = sowohl … als auch. <b>both</b> + Mehrzahl: both cars
<b>either … or</b> = entweder … oder
<b>neither … nor</b> = weder … noch. Dann kein zweites not.`,
`Both cars are red.|Beide Autos sind rot.
He speaks neither English nor French.|Er spricht weder Englisch noch Französisch.`, `
___ my parents are teachers.|Both|Either|Neither|alle zwei: both.
You can have ___ tea or coffee.|either|both|neither|either … or.
She likes neither fish ___ meat.|nor|or|and|neither … nor.
He speaks ___ English and Spanish.|both|either|neither|both … and.
___ of us was there. (keiner von beiden)|Neither|Both|Either|keiner von zwei: neither.`);
  mk('en-every', 'B1', 'every, each, all, whole', 'Wenn du „jeder“, „alle“ oder „ganz“ sagst.', `
<b>every</b> + Einzahl: every day = jeden Tag
<b>each</b> + Einzahl: jeder einzelne
<b>all</b> + Mehrzahl: all my friends
<b>the whole</b> + Einzahl: the whole day = der ganze Tag
every + Verb mit s: Everybody know<b>s</b>.`,
`Every child needs sleep.|Jedes Kind braucht Schlaf.
I worked the whole day.|Ich habe den ganzen Tag gearbeitet.`, `
I run ___ day.|every|all|whole|jeden Tag: every.
___ my friends live here.|All|Every|Whole|alle + Mehrzahl: all.
We waited the ___ night.|whole|all|every|die ganze Nacht.
Everybody ___ him.|knows|know|knowing|everybody zählt als Einzahl.
Every child ___ a book.|has|have|having|every + Einzahl.`);
  mk('en-sosuch', 'B1', 'so oder such?', 'Wenn du etwas verstärkst: so gut, so ein schöner Tag.', `
<b>so</b> + Adjektiv: so good
<b>such a</b> + Adjektiv + Nomen: such a good film
<b>so much / so many</b>: so much work, so many people`,
`The film was so good.|Der Film war so gut.
It was such a good film.|Es war so ein guter Film.`, `
The coffee is ___ hot!|so|such|such a|Nur Adjektiv: so.
It was ___ beautiful day.|such a|so|so a|Adjektiv + Nomen: such a.
There were so ___ people.|many|much|lot|people: zählbar.
She is ___ nice woman.|such a|so|such|Mit Nomen: such a.
He was ___ tired that he slept for ten hours.|so|such|too|so … that.`);
  mk('en-sodoi', 'B1', 'Ich auch, ich auch nicht', 'Wenn du kurz zustimmst.', `
Positiv: <b>So</b> do I. So am I. So can I. Locker: Me too.
Negativ: <b>Neither</b> do I. Neither can I. Locker: Me neither.
Das Hilfsverb kommt aus dem ersten Satz.`,
`I like coffee. So do I.|Ich mag Kaffee. Ich auch.
I can't swim. Neither can I.|Ich kann nicht schwimmen. Ich auch nicht.`, `
I am tired. So ___ I.|am|do|have|am → am.
I like pizza. So ___ I.|do|am|like|Ohne Hilfsverb: do.
I can't cook. ___ can I.|Neither|So|Also|Negativ: neither.
I have a dog. ___ do I.|So|Neither|Too|Positiv: so.
I don't smoke. Neither ___ I.|do|don't|am|Nach neither steht kein not.`);
  mk('en-although', 'B2', 'although, despite, because of', 'Wenn du einen Gegensatz oder Grund nennst.', `
<b>although</b> + Satz: Although it was raining, we went out.
<b>despite / in spite of</b> + Nomen oder -ing: despite the rain
<b>because</b> + Satz, <b>because of</b> + Nomen
<b>so that</b> + Satz = damit`,
`Although he was ill, he worked.|Obwohl er krank war, arbeitete er.
We stayed at home because of the rain.|Wir blieben wegen des Regens zu Hause.`, `
___ it was late, she kept working.|Although|Despite|Because of|Es folgt ein Satz.
___ the rain, we went for a walk.|Despite|Although|Because|Es folgt nur ein Nomen.
The flight was late ___ the snow.|because of|because|although|wegen + Nomen.
He speaks slowly ___ everybody understands him.|so that|despite|because of|damit = so that.
I stayed at home ___ I was ill.|because|because of|despite|weil + Satz.`);
  mk('en-havedone', 'B2', 'etwas machen lassen', 'Wenn jemand anders die Arbeit für dich erledigt.', `
<b>have / get</b> + Sache + 3. Form: I had my car <b>repaired</b>.
Person veranlassen: <b>have</b> somebody do, <b>get</b> somebody <b>to</b> do
Zulassen: <b>let</b> somebody do. Zwingen: <b>make</b> somebody do`,
`I have my hair cut every month.|Ich lasse mir jeden Monat die Haare schneiden.
She let him go.|Sie ließ ihn gehen.`, `
I had my car ___ yesterday.|repaired|repair|repairing|have + Sache + 3. Form.
My boss made me ___ it again.|do|to do|doing|make + Person + Grundform.
Don't let him ___ the car.|drive|to drive|driving|let + Person + Grundform.
I got him ___ me.|to help|help|helping|get + Person + to.
We need to ___ the roof checked.|have|let|make|prüfen lassen: have checked.`);
  mk('en-themore', 'B2', 'je mehr, desto besser', 'Wenn sich zwei Dinge gemeinsam verändern.', `
<b>the</b> + Vergleich, <b>the</b> + Vergleich: The more you learn, the better you speak.
Immer mehr: <b>more and more</b>, immer größer: <b>bigger and bigger</b>
Verstärken: <b>much</b> bigger, <b>far</b> better. Nie very bigger.`,
`The sooner, the better.|Je früher, desto besser.
It is getting colder and colder.|Es wird immer kälter.`, `
The ___ you practise, the easier it gets.|more|most|much|je mehr: the more.
The sooner, the ___.|better|best|good|desto besser.
It is getting ___ and darker.|darker|dark|darkest|immer dunkler.
This car is ___ more expensive.|much|very|more|viel teurer: much.
The older he gets, ___ he sleeps.|the less|less|the little|the … the.`);
  mk('en-usedto', 'C1', 'used to, be used to, get used to', 'Drei ähnliche Formen mit ganz verschiedener Bedeutung.', `
<b>used to</b> do = früher immer: I used to smoke.
<b>be used to</b> doing = gewohnt sein: I am used to working at night.
<b>get used to</b> doing = sich gewöhnen: You will get used to it.`,
`I am used to getting up early.|Ich bin es gewohnt, früh aufzustehen.
She is getting used to the noise.|Sie gewöhnt sich an den Lärm.`, `
I ___ live in Berlin. (früher)|used to|am used to|get used to|früher: used to + Grundform.
He is used to ___ at night.|working|work|worked|be used to + -ing.
You will ___ used to the cold.|get|have|do|sich gewöhnen: get used to.
She ___ used to the noise. (ist gewohnt)|is|has|does|be used to.
Did you ___ to play football?|use|used|using|Nach did: use.`);

  /* ---------- Spanisch ---------- */
  mk('es-s', 'A2', 'Wann kommt ein -s dran?', 'Auch im Spanischen gibt es ein wichtiges s. Es sitzt aber an anderen Stellen als im Englischen.', `
<b>Verb bei tú</b>: hablas, comes, vives. Bei er und sie kommt <b>kein</b> s: él habla. Genau umgekehrt wie im Englischen!
<b>Mehrzahl</b>: casa<b>s</b>, hotel<b>es</b>. Artikel und Adjektiv gehen mit: la<b>s</b> casa<b>s</b> blanca<b>s</b>.
<b>Besitz ohne s</b>: Annas Auto = el coche <b>de</b> Ana.
Im Indefinido hat tú <b>kein</b> s am Ende: habla<b>ste</b>, comi<b>ste</b>.`,
`Tú hablas muy bien.|Du sprichst sehr gut.
El coche de Ana es rojo.|Annas Auto ist rot.`, `
Tú ___ en Madrid.|vives|vive|vivo|tú: mit s.
Ana ___ español.|habla|hablas|hablan|sie: ohne s.
Las casas son ___.|blancas|blanca|blanco|Mehrzahl: überall s.
Es el coche ___ Pedro.|de|es|s|Besitz mit de, nie mit s.
¿Qué ___ ayer? (du)|compraste|comprastes|compras|Indefinido bei tú: kein s.`);
  mk('es-cantidad', 'A2', 'viel, wenig, zu viel: mucho, poco …', 'Das spanische Gegenstück zu much und many. Hier zählt nicht zählbar oder nicht, sondern die Endung.', `
Vor einem Nomen passt sich alles an: <b>mucho</b> dinero, <b>mucha</b> agua, <b>muchos</b> libros, <b>muchas</b> casas
Genauso: <b>poco</b> wenig, <b>tanto</b> so viel, <b>demasiado</b> zu viel, <b>cuánto</b> wie viel
<b>bastante(s)</b> = ziemlich viel, genug. <b>un poco de</b> = ein bisschen: un poco de leche
Beim Verb oder Adjektiv keine Anpassung: Trabajan <b>mucho</b>. Es <b>demasiado</b> caro.`,
`¿Cuántos libros tienes?|Wie viele Bücher hast du?
Tengo poco tiempo.|Ich habe wenig Zeit.`, `
Tengo ___ amigos.|muchos|mucho|muchas|amigos: männlich, Mehrzahl.
Bebo ___ agua.|mucha|mucho|muchas|agua ist weiblich, Einzahl.
Hay ___ gente aquí. (zu viel)|demasiada|demasiado|demasiados|la gente: weiblich, Einzahl.
¿___ hermanas tienes?|Cuántas|Cuántos|Cuánto|hermanas: weiblich, Mehrzahl.
Quiero un ___ de leche.|poco|poca|mucho|un poco de bleibt immer gleich.`);
  mk('es-corto', 'A2', 'Wo steht das Adjektiv? buen, gran', 'Wenn du etwas beschreibst.', `
Normal steht das Adjektiv <b>nach</b> dem Nomen: una casa blanca
Zahlen und Mengen stehen davor: dos casas, muchas casas
Vor männlichen Nomen in der Einzahl kürzer: <b>buen</b> amigo, <b>mal</b> día, <b>primer</b> piso, <b>tercer</b> piso
<b>gran</b> vor jedem Nomen in der Einzahl heißt großartig: una gran mujer. Danach heißt es groß: una casa grande.`,
`Pedro es un buen amigo.|Pedro ist ein guter Freund.
Vivo en el primer piso.|Ich wohne im ersten Stock.`, `
Es un ___ amigo.|buen|bueno|buena|Vor männlichem Nomen: buen.
Es una ___ idea.|buena|buen|bueno|Weiblich bleibt buena.
Hoy es un ___ día.|mal|malo|mala|Vor männlichem Nomen: mal.
Vivo en el ___ piso. (dritten)|tercer|tercero|tercera|Vor männlichem Nomen: tercer.
Ella es una ___ mujer. (großartige)|gran|grande|grandes|Vor dem Nomen: gran.`);
  mk('es-gerundio', 'A2', 'gerade dabei: estar + -ando', 'Wenn etwas genau in diesem Moment passiert.', `
<b>estar</b> + Gerundium: estoy habl<b>ando</b>, estoy com<b>iendo</b>, estoy escrib<b>iendo</b>
Ausnahmen: leer → <b>leyendo</b>, ir → <b>yendo</b>, dormir → <b>durmiendo</b>, decir → <b>diciendo</b>
Für Pläne nimmt man es nicht: Morgen esse ich mit Ana = Mañana <b>como</b> con Ana.`,
`Estoy leyendo un libro.|Ich lese gerade ein Buch.
¿Qué estás haciendo?|Was machst du gerade?`, `
Estoy ___ con Ana.|hablando|hablado|hablar|-ar → -ando.
Los niños están ___.|durmiendo|dormiendo|dormido|dormir → durmiendo.
Ella ___ comiendo.|está|es|hay|Immer estar.
Estamos ___ el periódico.|leyendo|leiendo|leído|leer → leyendo.
Mañana ___ con mis padres.|como|estoy comiendo|comiendo|Plan für morgen: Gegenwart.`);
  mk('es-traer', 'B1', 'ir oder venir? traer oder llevar?', 'Im Spanischen zählt, wo der Sprecher gerade ist.', `
<b>venir, traer</b>: hierher, zum Sprecher
<b>ir, llevar</b>: dorthin, weg vom Sprecher
Falle: „Ich komme gleich!“ am Telefon heißt <b>¡Voy!</b>, nie vengo.`,
`¿Puedes traer pan?|Kannst du Brot mitbringen?
Llevo a mi hijo a la escuela.|Ich bringe meinen Sohn zur Schule.`, `
¿Vienes a mi casa? Sí, ahora ___.|voy|vengo|viene|Weg vom eigenen Ort: ir.
¿Puedes ___ el vino a mi fiesta?|traer|llevar|ir|Hierher zu mir: traer.
Voy a ___ a Ana al aeropuerto.|llevar|traer|venir|Dorthin: llevar.
Pablo ___ aquí todos los días.|viene|va|lleva|Hierher: venir.
Mañana ___ a Madrid.|voy|vengo|traigo|Dorthin: ir.`);
  mk('es-causa', 'B1', 'weil, deshalb, damit', 'Wenn du etwas begründest.', `
<b>porque</b> weil, mitten im Satz. <b>como</b> da, weil, am Satzanfang.
<b>por eso</b> deshalb. <b>así que</b> also.
<b>para</b> + Grundform um … zu. <b>para que</b> + Subjuntivo damit.
<b>a causa de / por</b> wegen + Nomen`,
`Como llueve, me quedo en casa.|Weil es regnet, bleibe ich zu Hause.
Estudio para hablar mejor.|Ich lerne, um besser zu sprechen.`, `
No voy ___ estoy cansado.|porque|por qué|como|weil mitten im Satz: porque.
___ hace frío, cierro la ventana.|Como|Por eso|Porque|Am Satzanfang: como.
Estoy enfermo, ___ no trabajo.|por eso|porque|como|deshalb: por eso.
Trabajo ___ ganar dinero.|para|por|porque|um … zu: para.
Te lo digo para que lo ___.|sepas|sabes|saber|para que + Subjuntivo.`);
  mk('es-todo', 'B1', 'jeder, alle, einige, keiner', 'Wenn du von allen, manchen oder keinem sprichst.', `
<b>todo el</b> día der ganze Tag, <b>todos los</b> días jeden Tag
<b>cada</b> + Einzahl, immer gleich: cada casa
<b>algún, alguna, algunos</b> irgendein, einige. <b>ningún, ninguna</b> kein
<b>alguien</b> jemand, <b>nadie</b> niemand, <b>algo</b> etwas, <b>nada</b> nichts`,
`Trabajo todos los días.|Ich arbeite jeden Tag.
No hay ningún problema.|Es gibt kein Problem.`, `
Trabajo ___ los días.|todos|todo|cada|jeden Tag: todos los días.
___ niño tiene un libro.|Cada|Todos|Todo|jedes + Einzahl: cada.
No tengo ___ problema.|ningún|ninguno|algún|Vor männlichem Nomen: ningún.
¿Hay ___ en casa?|alguien|algo|nadie|jemand: alguien.
He estado en casa ___ el día.|todo|todos|cada|der ganze Tag: todo el día.`);
  mk('es-mente', 'B1', 'Adverbien auf -mente', 'Wenn du sagst, wie jemand etwas tut.', `
Weibliche Form + <b>-mente</b>: lenta → lenta<b>mente</b>
Mit -e oder Konsonant direkt: fácil → fácilmente
Ausnahmen: bueno → <b>bien</b>, malo → <b>mal</b>
<b>bien</b> beim Verb, <b>bueno</b> beim Nomen`,
`Habla lentamente.|Sie spricht langsam.
Duermes muy bien.|Du schläfst sehr gut.`, `
Pablo conduce ___.|lentamente|lentomente|lenta|Weibliche Form + mente.
Cantas muy ___.|bien|bueno|buen|Beim Verb: bien.
Es un libro ___.|bueno|bien|buen|Beim Nomen: bueno.
Hoy he dormido ___.|mal|malo|mala|Beim Verb: mal.
Lo hace ___.|fácilmente|fácilamente|fácil|Endet auf Konsonant: direkt -mente.`);
  mk('es-superl', 'B1', 'am besten, sehr sehr gut: -ísimo', 'Wenn etwas alles andere übertrifft.', `
<b>el / la / los / las más</b> + Adjektiv <b>de</b>: la ciudad más grande <b>de</b> España
<b>el mejor</b> der beste, <b>el peor</b> der schlechteste
Extrem: <b>-ísimo</b>: grande → grand<b>ísimo</b>, caro → car<b>ísimo</b>
Ausruf: <b>¡Qué</b> bonito! <b>¡Cuánta</b> gente!`,
`Es la casa más cara de la calle.|Es ist das teuerste Haus der Straße.
La sopa está buenísima.|Die Suppe ist richtig lecker.`, `
Es el hotel más caro ___ la ciudad.|de|en|que|Superlativ + de.
Ana es ___ más alta.|la|el|lo|weiblich: la más.
Es el ___ día de mi vida. (beste)|mejor|más bueno|bien|bueno → mejor.
El coche es ___. (extrem teuer)|carísimo|carísima|muy carísimo|el coche: männlich, ohne muy.
¡___ bonita es la casa!|Qué|Cómo|Cuál|Ausruf mit Adjektiv: qué.`);
  mk('es-pluscuam', 'B2', 'Vorvergangenheit: había hablado', 'Wenn etwas schon vor einem anderen Ereignis passiert war.', `
<b>había, habías, había, habíamos, habíais, habían</b> + Partizip
Cuando llegué, el tren ya <b>había salido</b>.
Das Partizip bleibt immer gleich: -o.`,
`Cuando llegué, Ana ya había comido.|Als ich ankam, hatte Ana schon gegessen.
Nunca había visto el mar.|Ich hatte noch nie das Meer gesehen.`, `
Cuando llegamos, el tren ya ___ salido.|había|ha|hubo|Früher als das Ankommen: había.
Nosotros ya ___ comido.|habíamos|hemos|habían|nosotros: habíamos.
Ella había ___ la carta.|escrito|escribido|escrita|escribir → escrito.
Nunca ___ visto la nieve. (ich)|había|habías|habían|yo: había.
Mis padres habían ___ la puerta.|cerrado|cerrados|cerrar|Partizip bleibt auf -o.`);
  mk('es-dimin', 'B2', 'Verkleinern: -ito, -ita', 'Wenn etwas klein, lieb oder harmlos klingen soll. Sehr häufig im Alltag.', `
<b>-ito / -ita</b>: casa → cas<b>ita</b>, perro → perr<b>ito</b>
Nach -n, -r, -e oft <b>-cito</b>: café → cafe<b>cito</b>
Schreibung: poco → po<b>qu</b>ito, amigo → ami<b>gu</b>ito
un momentito = einen kleinen Moment`,
`Espera un momentito.|Warte einen kleinen Moment.
Tienen un perrito.|Sie haben ein Hündchen.`, `
un perro pequeño = un ___|perrito|perrita|perrocito|perro → perrito.
una casa pequeña = una ___|casita|casito|casacita|weiblich: -ita.
Habla un ___ más alto. (kleines bisschen)|poquito|pocito|poquita|c wird zu qu.
¿Tomamos un ___?|cafecito|cafito|cafelita|Nach -e: -cito.
Ana es mi ___. (kleine Freundin)|amiguita|amigita|amiguito|g wird zu gu.`);
  mk('es-cambio', 'C1', 'werden: ponerse, hacerse, volverse', 'Im Spanischen gibt es kein einzelnes Wort für „werden“.', `
<b>ponerse</b> + Adjektiv, kurz: ponerse rojo, nervioso, enfermo
<b>hacerse</b> Beruf, Entwicklung: hacerse médico, hacerse rico
<b>volverse</b> dauerhafter Wesenswandel: volverse loco
<b>quedarse</b> Ergebnis: quedarse solo, quedarse dormido
<b>convertirse en</b> + Nomen: sich verwandeln in`,
`Se puso nervioso.|Er wurde nervös.
Se ha quedado dormida.|Sie ist eingeschlafen.`, `
Pablo se ___ rojo.|puso|hizo|volvió|Kurzer Zustand: ponerse.
Ana quiere ___ médica.|hacerse|ponerse|quedarse|Beruf: hacerse.
El niño se ___ dormido.|quedó|hizo|volvió|einschlafen: quedarse dormido.
La idea se convirtió ___ un problema.|en|a|de|convertirse en.
Con los años se ___ muy generoso.|volvió|puso|quedó|Wesenswandel: volverse.`);
})(typeof window !== 'undefined' ? window : globalThis);
