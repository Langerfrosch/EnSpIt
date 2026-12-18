/* Wörter, die ähnlich klingen oder aussehen.
   Zeile: Wort A|Deutsch A|Satz A|Satz A deutsch|Wort B|Deutsch B|Satz B|Satz B deutsch. ___ ist die Lücke. */
(function (root) {
  const p = t => t.trim().split('\n').map(l => { const x = l.split('|'); return [{ w: x[0], de: x[1], s: x[2], sde: x[3] }, { w: x[4], de: x[5], s: x[6], sde: x[7] }]; });
  root.KLANG = {
    es: p(`
pero|aber|Es caro, ___ me gusta.|Es ist teuer, aber es gefällt mir.|perro|Hund|El ___ duerme en el sofá.|Der Hund schläft auf dem Sofa.
hombre|Mann|El ___ lee el periódico.|Der Mann liest die Zeitung.|hambre|Hunger|Tengo mucha ___.|Ich habe großen Hunger.
cuenta|Rechnung|La ___, por favor.|Die Rechnung, bitte.|cuento|Märchen|El niño lee un ___.|Das Kind liest ein Märchen.
caro|teuer|El hotel es muy ___.|Das Hotel ist sehr teuer.|cara|Gesicht|Me lavo la ___.|Ich wasche mir das Gesicht.
casa|Haus|Vivo en una ___ grande.|Ich wohne in einem großen Haus.|caza|Jagd|La ___ está prohibida aquí.|Die Jagd ist hier verboten.
pollo|Hähnchen|Quiero ___ con arroz.|Ich möchte Hähnchen mit Reis.|polo|Poloshirt|Lleva un ___ azul.|Er trägt ein blaues Poloshirt.
sueño|Traum|Anoche tuve un ___ raro.|Letzte Nacht hatte ich einen seltsamen Traum.|suelo|Boden|El libro está en el ___.|Das Buch liegt auf dem Boden.
hola|hallo|¡___, buenos días!|Hallo, guten Morgen!|ola|Welle|Una ___ enorme llega a la playa.|Eine riesige Welle erreicht den Strand.
beso|Kuss|Le dio un ___.|Sie gab ihm einen Kuss.|peso|Gewicht|El ___ de la maleta es de diez kilos.|Das Gewicht des Koffers beträgt zehn Kilo.
cocina|Küche|La ___ está limpia.|Die Küche ist sauber.|cochina|Sau|La ___ vive en la granja.|Die Sau lebt auf dem Bauernhof.
mesa|Tisch|La comida está en la ___.|Das Essen steht auf dem Tisch.|misa|Messe (Kirche)|Los domingos va a ___.|Sonntags geht sie zur Messe.
ciudad|Stadt|Madrid es una ___ grande.|Madrid ist eine große Stadt.|cuidado|Vorsicht|¡___, el plato está caliente!|Vorsicht, der Teller ist heiß!
cansado|müde|Estoy muy ___ hoy.|Ich bin heute sehr müde.|casado|verheiratet|Pedro está ___ con Ana.|Pedro ist mit Ana verheiratet.
zapato|Schuh|He perdido un ___.|Ich habe einen Schuh verloren.|sapo|Kröte|Hay un ___ en el jardín.|Im Garten ist eine Kröte.
jugar|spielen|Los niños quieren ___.|Die Kinder wollen spielen.|juzgar|urteilen|No debes ___ a los demás.|Du sollst nicht über andere urteilen.
cuchara|Löffel|Necesito una ___ para la sopa.|Ich brauche einen Löffel für die Suppe.|cuchilla|Klinge|La ___ corta muy bien.|Die Klinge schneidet sehr gut.
seis|sechs|Son las ___ de la tarde.|Es ist sechs Uhr abends.|seta|Pilz|Encontré una ___ en el bosque.|Ich habe im Wald einen Pilz gefunden.
viejo|alt|El edificio es muy ___.|Das Gebäude ist sehr alt.|viaje|Reise|El ___ dura tres horas.|Die Reise dauert drei Stunden.
llave|Schlüssel|No encuentro la ___.|Ich finde den Schlüssel nicht.|llano|flach|El terreno es ___.|Das Gelände ist flach.
tubo|Rohr|El ___ es de acero.|Das Rohr ist aus Stahl.|tuvo|hatte|Ayer ___ un problema.|Gestern hatte er ein Problem.
puerta|Tür|Cierra la ___.|Mach die Tür zu.|puerto|Hafen|El barco está en el ___.|Das Schiff liegt im Hafen.
plato|Teller|El ___ está vacío.|Der Teller ist leer.|plata|Silber|El anillo es de ___.|Der Ring ist aus Silber.
hora|Stunde|La reunión dura una ___.|Die Besprechung dauert eine Stunde.|ahora|jetzt|Tengo que irme ___.|Ich muss jetzt gehen.
soldado|Soldat|El ___ lleva uniforme.|Der Soldat trägt Uniform.|soldador|Schweißer|El ___ une los tubos.|Der Schweißer verbindet die Rohre.`),
    en: p(`
ship|Schiff|The ___ is in the harbour.|Das Schiff liegt im Hafen.|sheep|Schaf|The ___ is eating grass.|Das Schaf frisst Gras.
live|wohnen|I ___ in Berlin.|Ich wohne in Berlin.|leave|losgehen|We have to ___ at six.|Wir müssen um sechs losgehen.
bed|Bett|The cat sleeps in my ___.|Die Katze schläft in meinem Bett.|bad|schlecht|The weather is ___ today.|Das Wetter ist heute schlecht.
than|als|She is taller ___ me.|Sie ist größer als ich.|then|dann|We eat, and ___ we go home.|Wir essen, und dann gehen wir nach Hause.
quiet|ruhig|Please be ___, the baby is asleep.|Bitte sei leise, das Baby schläft.|quite|ziemlich|The film was ___ good.|Der Film war ziemlich gut.
walk|zu Fuß gehen|I ___ to school every day.|Ich gehe jeden Tag zu Fuß zur Schule.|work|arbeiten|I ___ in an office.|Ich arbeite in einem Büro.
thirteen|dreizehn|She is ___ years old, a teenager.|Sie ist dreizehn Jahre alt, ein Teenager.|thirty|dreißig|June has ___ days.|Der Juni hat dreißig Tage.
price|Preis (Kosten)|The ___ of bread has gone up.|Der Brotpreis ist gestiegen.|prize|Preis (Gewinn)|She won first ___.|Sie hat den ersten Preis gewonnen.
dessert|Nachtisch|We had ice cream for ___.|Zum Nachtisch gab es Eis.|desert|Wüste|It is very hot in the ___.|In der Wüste ist es sehr heiß.
lose|verlieren|Don't ___ your keys.|Verlier deine Schlüssel nicht.|loose|locker|This screw is ___.|Diese Schraube ist locker.
affect|beeinflussen|The weather can ___ our mood.|Das Wetter kann unsere Stimmung beeinflussen.|effect|Wirkung|The medicine had no ___.|Die Medizin hatte keine Wirkung.
their|ihr (Besitz)|They love ___ dog.|Sie lieben ihren Hund.|there|dort|The car is over ___.|Das Auto steht dort drüben.
get|bekommen|I ___ a lot of emails.|Ich bekomme viele E-Mails.|become|werden|He wants to ___ a doctor.|Er will Arzt werden.
kitchen|Küche|Dad is cooking in the ___.|Papa kocht in der Küche.|chicken|Hähnchen|We had ___ with rice.|Es gab Hähnchen mit Reis.
hungry|hungrig|I'm ___, let's eat.|Ich bin hungrig, lass uns essen.|angry|wütend|He was ___ because I was late.|Er war wütend, weil ich zu spät kam.
borrow|sich leihen|Can I ___ your pen?|Kann ich mir deinen Stift leihen?|lend|verleihen|Can you ___ me your pen?|Kannst du mir deinen Stift leihen?
advice|Rat|She gave me good ___.|Sie gab mir einen guten Rat.|advise|raten|I ___ you to wait.|Ich rate dir zu warten.
weather|Wetter|The ___ is nice today.|Das Wetter ist heute schön.|whether|ob|I don't know ___ he is coming.|Ich weiß nicht, ob er kommt.
see|sehen|I can ___ the mountains.|Ich kann die Berge sehen.|say|sagen|What did you ___?|Was hast du gesagt?
weld|schweißen|They ___ the pipes together.|Sie schweißen die Rohre zusammen.|well|gut|She speaks English very ___.|Sie spricht sehr gut Englisch.
test|testen|We ___ the code every day.|Wir testen den Code jeden Tag.|taste|schmecken|These apples ___ sweet.|Diese Äpfel schmecken süß.
cute|süß (niedlich)|What a ___ puppy!|Was für ein süßer Welpe!|cut|schneiden|Can you ___ the bread?|Kannst du das Brot schneiden?
want|wollen|I ___ to learn English.|Ich will Englisch lernen.|won't|werde nicht|I ___ be late, I promise.|Ich werde nicht zu spät kommen, versprochen.
branch|Zweig (Git)|Create a new ___ in the repository.|Erstelle einen neuen Branch im Repository.|brunch|Brunch|We are having ___ on Sunday.|Am Sonntag gibt es Brunch.`)
  };
})(typeof window !== 'undefined' ? window : globalThis);
