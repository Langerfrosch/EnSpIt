/* Schaltschrankbau, Elektronik, SPS, Netzwerk, Planung, Angebote, Recht. Format siehe vocab-basis.js */
(function (root) {
  const V = root.VOCAB;

  V.unit('el-1', 'ELEK', 'Schaltschrank', '🗄️', `
der Schaltschrank|the control cabinet/the switch cabinet|el armario eléctrico/el cuadro eléctrico|Der Schaltschrank steht in Halle zwei.|The *control cabinet* is in hall two.|El *armario eléctrico* está en la nave dos.
die Hutschiene|the DIN rail|el carril DIN|Das Relais sitzt auf der Hutschiene.|The relay is mounted on the *DIN rail*.|El relé va montado en el *carril DIN*.
die Montageplatte|the mounting plate|la placa de montaje|Wir bohren Löcher in die Montageplatte.|We drill holes in the *mounting plate*.|Hacemos agujeros en la *placa de montaje*.
der Verdrahtungskanal|the wiring duct/the cable duct|la canaleta|Die Kabel liegen im Verdrahtungskanal.|The cables are in the *wiring duct*.|Los cables van por la *canaleta*.
die Sammelschiene|the busbar|la barra colectora/el embarrado|Die Sammelschiene ist aus Kupfer.|The *busbar* is made of copper.|La *barra colectora* es de cobre.
die Kabelverschraubung|the cable gland|el prensaestopas|Zieh die Kabelverschraubung fest.|Tighten the *cable gland*.|Aprieta el *prensaestopas*.
der Lüfter|the fan|el ventilador|Der Lüfter kühlt den Schrank.|The *fan* cools the cabinet.|El *ventilador* enfría el armario.
die Erdung|the earthing/the grounding|la puesta a tierra|Prüfe zuerst die Erdung.|Check the *earthing* first.|Comprueba primero la *puesta a tierra*.
die Beschriftung|the labelling/the labeling|el etiquetado|Die Beschriftung fehlt noch.|The *labelling* is still missing.|Todavía falta el *etiquetado*.
die Schutzart|the degree of protection/the IP rating|el grado de protección|Welche Schutzart hat das Gehäuse?|What *degree of protection* does the enclosure have?|¿Qué *grado de protección* tiene la caja?`);

  V.unit('el-2', 'ELEK', 'Klemmen & Verdrahtung', '🔌', `
die Klemme|the terminal|el borne/la borna|Die Klemme ist locker.|The *terminal* is loose.|El *borne* está flojo.
die Klemmleiste|the terminal strip/the terminal block|la regleta de bornes|Die Klemmleiste ist unten im Schrank.|The *terminal strip* is at the bottom of the cabinet.|La *regleta de bornes* está en la parte inferior del armario.
die Ader|the wire/the conductor|el hilo/el conductor|Die blaue Ader ist der Neutralleiter.|The blue *wire* is the neutral.|El *hilo* azul es el neutro.
die Aderendhülse|the ferrule/the wire end ferrule|la puntera|Jede Litze braucht eine Aderendhülse.|Every stranded wire needs a *ferrule*.|Cada cable flexible necesita una *puntera*.
der Querschnitt|the cross-section|la sección|Der Querschnitt ist zu klein.|The *cross-section* is too small.|La *sección* es demasiado pequeña.
abisolieren|to strip|pelar|Du musst das Kabel abisolieren.|You have to *strip* the cable.|Tienes que *pelar* el cable.
crimpen|to crimp|crimpar/engastar|Wir müssen die Stecker crimpen.|We have to *crimp* the connectors.|Tenemos que *crimpar* los conectores.
die Brücke (Klemmen)|the jumper/the bridge|el puente|Setz eine Brücke zwischen die Klemmen.|Put a *jumper* between the terminals.|Pon un *puente* entre los bornes.
der Schutzleiter|the protective earth conductor/the protective conductor|el conductor de protección|Der Schutzleiter ist grün-gelb.|The *protective earth conductor* is green and yellow.|El *conductor de protección* es verde y amarillo.
verdrahten|to wire|cablear|Morgen verdrahten wir den Schrank.|Tomorrow we will *wire* the cabinet.|Mañana vamos a *cablear* el armario.`);

  V.unit('el-3', 'ELEK', 'Schalter & Schutzgeräte', '🎚️', `
der Schalter|the switch|el interruptor|Der Schalter ist aus.|The *switch* is off.|El *interruptor* está apagado.
der Taster|the push button|el pulsador|Drücken Sie den grünen Taster.|Press the green *push button*.|Presione el *pulsador* verde.
der Not-Halt|the emergency stop|la parada de emergencia|Der Not-Halt wurde betätigt.|The *emergency stop* was pressed.|Se activó la *parada de emergencia*.
das Schütz|the contactor|el contactor|Das Schütz schaltet den Motor.|The *contactor* switches the motor.|El *contactor* conecta el motor.
das Relais|the relay|el relé|Das Relais klickt, aber nichts passiert.|The *relay* clicks, but nothing happens.|El *relé* hace clic, pero no pasa nada.
der Leitungsschutzschalter|the circuit breaker|el interruptor automático/el disyuntor|Der Leitungsschutzschalter hat ausgelöst.|The *circuit breaker* has tripped.|Ha saltado el *interruptor automático*.
der FI-Schutzschalter|the residual current device/the RCD|el interruptor diferencial|Teste den FI-Schutzschalter regelmäßig.|Test the *residual current device* regularly.|Prueba el *interruptor diferencial* con regularidad.
die Sicherung|the fuse|el fusible|Die Sicherung ist durchgebrannt.|The *fuse* has blown.|El *fusible* se ha fundido.
der Hauptschalter|the main switch|el interruptor principal|Schalte zuerst den Hauptschalter aus.|First turn off the *main switch*.|Primero apaga el *interruptor principal*.
der Motorschutzschalter|the motor protection switch/the motor circuit breaker|el guardamotor|Der Motorschutzschalter ist falsch eingestellt.|The *motor protection switch* is set incorrectly.|El *guardamotor* está mal ajustado.`);

  V.unit('el-4', 'ELEK', 'Elektronische Bauteile', '🔋', `
das Bauteil|the component|el componente|Dieses Bauteil ist defekt.|This *component* is faulty.|Este *componente* está defectuoso.
der Widerstand|the resistor|la resistencia|Der Widerstand wird heiß.|The *resistor* is getting hot.|La *resistencia* se calienta.
der Kondensator|the capacitor|el condensador/el capacitor|Der Kondensator speichert Energie.|The *capacitor* stores energy.|El *condensador* almacena energía.
die Spule|the coil|la bobina|Die Spule erzeugt ein Magnetfeld.|The *coil* creates a magnetic field.|La *bobina* genera un campo magnético.
die Diode|the diode|el diodo|Eine Diode leitet nur in eine Richtung.|A *diode* conducts in one direction only.|Un *diodo* conduce en una sola dirección.
der Transistor|the transistor|el transistor|Der Transistor arbeitet als Schalter.|The *transistor* works as a switch.|El *transistor* funciona como interruptor.
die Leiterplatte|the circuit board/the printed circuit board/the PCB|la placa de circuito impreso/el circuito impreso|Die Leiterplatte hat vier Lagen.|The *circuit board* has four layers.|La *placa de circuito impreso* tiene cuatro capas.
löten|to solder|soldar|Ich muss das Kabel löten.|I have to *solder* the cable.|Tengo que *soldar* el cable.
der Sensor|the sensor|el sensor|Der Sensor misst die Temperatur.|The *sensor* measures the temperature.|El *sensor* mide la temperatura.
der Transformator|the transformer|el transformador|Der Transformator brummt laut.|The *transformer* hums loudly.|El *transformador* zumba mucho.`);

  V.unit('el-5', 'ELEK', 'Strom & Messen', '⚡', `
die Spannung|the voltage|la tensión/el voltaje|Die Spannung beträgt 24 Volt.|The *voltage* is 24 volts.|La *tensión* es de 24 voltios.
der Strom|the current|la corriente|Der Strom ist zu hoch.|The *current* is too high.|La *corriente* es demasiado alta.
die Leistung (Watt)|the power|la potencia|Der Motor hat eine Leistung von zwei Kilowatt.|The motor has a *power* of two kilowatts.|El motor tiene una *potencia* de dos kilovatios.
der Gleichstrom|the direct current|la corriente continua|Die Batterie liefert Gleichstrom.|The battery supplies *direct current*.|La batería suministra *corriente continua*.
der Wechselstrom|the alternating current|la corriente alterna|Aus der Steckdose kommt Wechselstrom.|The socket supplies *alternating current*.|El enchufe suministra *corriente alterna*.
der Kurzschluss|the short circuit|el cortocircuito|Ein Kurzschluss hat den Brand verursacht.|A *short circuit* caused the fire.|Un *cortocircuito* causó el incendio.
das Netzteil|the power supply/the power supply unit|la fuente de alimentación|Das Netzteil liefert 24 Volt.|The *power supply* delivers 24 volts.|La *fuente de alimentación* da 24 voltios.
das Messgerät|the measuring device/the meter|el instrumento de medición/el medidor|Das Messgerät muss kalibriert werden.|The *measuring device* has to be calibrated.|Hay que calibrar el *instrumento de medición*.
spannungsfrei|de-energized/dead|sin tensión|Die Anlage ist jetzt spannungsfrei.|The system is now *de-energized*.|La instalación está ahora *sin tensión*.
der Stromkreis|the circuit|el circuito|Der Stromkreis ist offen.|The *circuit* is open.|El *circuito* está abierto.`);

  V.unit('el-6', 'ELEK', 'SPS & Steuerung', '🤖', `
die SPS|the PLC/the programmable logic controller|el PLC/el autómata programable|Die SPS steuert die ganze Anlage.|The *PLC* controls the whole system.|El *PLC* controla toda la instalación.
der Eingang (Signal)|the input|la entrada|Der Eingang ist nicht belegt.|The *input* is not in use.|La *entrada* no está ocupada.
der Ausgang (Signal)|the output|la salida|Der Ausgang schaltet das Ventil.|The *output* switches the valve.|La *salida* activa la válvula.
die Baugruppe|the module|el módulo|Die Baugruppe hat 16 Eingänge.|The *module* has 16 inputs.|El *módulo* tiene 16 entradas.
die Zykluszeit|the cycle time|el tiempo de ciclo|Die Zykluszeit liegt unter zehn Millisekunden.|The *cycle time* is below ten milliseconds.|El *tiempo de ciclo* es inferior a diez milisegundos.
der Datenbaustein|the data block|el bloque de datos|Der Wert steht im Datenbaustein.|The value is in the *data block*.|El valor está en el *bloque de datos*.
der Funktionsbaustein|the function block|el bloque de función|Der Funktionsbaustein steuert die Pumpe.|The *function block* controls the pump.|El *bloque de función* controla la bomba.
das Zeitglied|the timer|el temporizador|Das Zeitglied läuft fünf Sekunden.|The *timer* runs for five seconds.|El *temporizador* funciona cinco segundos.
der Zähler|the counter|el contador|Der Zähler steht auf null.|The *counter* is at zero.|El *contador* está a cero.
das Bedienpanel|the operator panel/the HMI|el panel de operador/el HMI|Das Bedienpanel zeigt eine Störung an.|The *operator panel* shows a fault.|El *panel de operador* muestra una avería.`);

  V.unit('el-7', 'ELEK', 'Feldbus & Netzwerk', '🌐', `
der DP/DP-Koppler|the DP/DP coupler|el acoplador DP/DP|Der DP/DP-Koppler verbindet zwei Netze.|The *DP/DP coupler* connects two networks.|El *acoplador DP/DP* conecta dos redes.
der Feldbus|the fieldbus|el bus de campo|Der Feldbus ist unterbrochen.|The *fieldbus* is interrupted.|El *bus de campo* está interrumpido.
der Abschlusswiderstand|the terminating resistor|la resistencia de terminación|Am Ende fehlt der Abschlusswiderstand.|The *terminating resistor* is missing at the end.|Al final falta la *resistencia de terminación*.
der Teilnehmer (Bus)|the node/the station|el nodo/la estación|Ein Teilnehmer antwortet nicht.|One *node* is not responding.|Un *nodo* no responde.
der Switch (Netzwerk)|the network switch/the switch|el switch/el conmutador|Der Switch hat acht Ports.|The *network switch* has eight ports.|El *switch* tiene ocho puertos.
der Router|the router|el router/el enrutador|Der Router verbindet beide Netze.|The *router* connects both networks.|El *router* conecta ambas redes.
die Firewall|the firewall|el cortafuegos/el firewall|Die Firewall blockiert den Zugriff.|The *firewall* blocks the access.|El *cortafuegos* bloquea el acceso.
die IP-Adresse|the IP address|la dirección IP|Die IP-Adresse ist doppelt vergeben.|The *IP address* is assigned twice.|La *dirección IP* está asignada dos veces.
die Subnetzmaske|the subnet mask|la máscara de subred|Die Subnetzmaske stimmt nicht.|The *subnet mask* is wrong.|La *máscara de subred* no es correcta.
der Stecker|the connector/the plug|el conector|Der Stecker passt nicht.|The *connector* doesn't fit.|El *conector* no encaja.`);

  V.unit('el-8', 'ELEK', 'Antriebe & Inbetriebnahme', '⚙️', `
der Frequenzumrichter|the frequency converter/the variable frequency drive|el variador de frecuencia|Der Frequenzumrichter regelt die Drehzahl.|The *frequency converter* controls the speed.|El *variador de frecuencia* regula la velocidad.
der Motor|the motor|el motor|Der Motor läuft zu schnell.|The *motor* is running too fast.|El *motor* gira demasiado rápido.
die Inbetriebnahme|the commissioning|la puesta en marcha|Die Inbetriebnahme beginnt am Montag.|*Commissioning* starts on Monday.|La *puesta en marcha* empieza el lunes.
die Störung|the fault|la avería/el fallo|Die Störung ist behoben.|The *fault* has been fixed.|La *avería* está solucionada.
die Drehzahl|the rotational speed/the speed|la velocidad de giro|Die Drehzahl ist zu niedrig.|The *rotational speed* is too low.|La *velocidad de giro* es demasiado baja.
die Drehrichtung|the direction of rotation|el sentido de giro|Prüfe die Drehrichtung des Motors.|Check the motor's *direction of rotation*.|Comprueba el *sentido de giro* del motor.
der Grenzwert|the limit value/the limit|el valor límite|Der Grenzwert wurde überschritten.|The *limit value* was exceeded.|Se superó el *valor límite*.
der Schaltvorgang|the switching operation|la maniobra|Nach jedem Schaltvorgang warten wir kurz.|After every *switching operation* we wait briefly.|Después de cada *maniobra* esperamos un poco.
kalibrieren|to calibrate|calibrar|Wir müssen den Sensor kalibrieren.|We have to *calibrate* the sensor.|Tenemos que *calibrar* el sensor.
die Anlage|the system/the plant|la instalación/la planta|Die Anlage steht seit heute Morgen.|The *system* has been down since this morning.|La *instalación* está parada desde esta mañana.`);

  /* ---------- Planung, Angebote, Recht ---------- */
  V.unit('pl-1', 'PLAN', 'Zeichnungen & Pläne', '📐', `
der Schaltplan|the circuit diagram/the wiring diagram|el esquema eléctrico|Der Schaltplan hat zwanzig Seiten.|The *circuit diagram* has twenty pages.|El *esquema eléctrico* tiene veinte páginas.
die technische Zeichnung|the technical drawing|el plano técnico/el dibujo técnico|Die technische Zeichnung ist veraltet.|The *technical drawing* is out of date.|El *plano técnico* está desactualizado.
der Maßstab|the scale|la escala|Der Maßstab ist eins zu fünfzig.|The *scale* is one to fifty.|La *escala* es de uno a cincuenta.
das Maß|the dimension|la medida/la cota|Auf der Zeichnung fehlt ein Maß.|A *dimension* is missing on the drawing.|En el plano falta una *medida*.
die Stückliste|the parts list/the bill of materials|la lista de materiales|Die Stückliste ist vollständig.|The *parts list* is complete.|La *lista de materiales* está completa.
der Grundriss|the floor plan|el plano de planta|Der Grundriss zeigt drei Räume.|The *floor plan* shows three rooms.|El *plano de planta* muestra tres salas.
der Klemmenplan|the terminal diagram|el plano de bornes|Der Klemmenplan liegt im Schrank.|The *terminal diagram* is in the cabinet.|El *plano de bornes* está en el armario.
der Entwurf|the draft/the design|el borrador/el diseño|Das ist nur ein erster Entwurf.|This is only a first *draft*.|Es solo un primer *borrador*.
zeichnen|to draw|dibujar|Ich muss den Plan neu zeichnen.|I have to *draw* the plan again.|Tengo que *dibujar* el plano otra vez.
die Änderung (Zeichnung)|the revision|la revisión|Die letzte Änderung ist vom Mai.|The last *revision* is from May.|La última *revisión* es de mayo.`);

  V.unit('pl-2', 'PLAN', 'Projektplanung', '🗓️', `
das Lastenheft|the requirements specification|el pliego de condiciones|Der Kunde schreibt das Lastenheft.|The customer writes the *requirements specification*.|El cliente redacta el *pliego de condiciones*.
das Pflichtenheft|the functional specification|la especificación funcional|Das Pflichtenheft beschreibt die Lösung.|The *functional specification* describes the solution.|La *especificación funcional* describe la solución.
der Meilenstein|the milestone|el hito|Der erste Meilenstein ist erreicht.|The first *milestone* has been reached.|Se ha alcanzado el primer *hito*.
der Zeitplan|the schedule|el cronograma/el calendario|Wir sind hinter dem Zeitplan.|We are behind *schedule*.|Vamos retrasados con el *cronograma*.
die Kostenschätzung|the cost estimate|la estimación de costes/la estimación de costos|Die Kostenschätzung war zu niedrig.|The *cost estimate* was too low.|La *estimación de costes* era demasiado baja.
die Lieferzeit|the delivery time/the lead time|el plazo de entrega|Die Lieferzeit beträgt sechs Wochen.|The *delivery time* is six weeks.|El *plazo de entrega* es de seis semanas.
der Umfang|the scope|el alcance|Das gehört nicht zum Umfang.|That is not part of the *scope*.|Eso no forma parte del *alcance*.
die Machbarkeit|the feasibility|la viabilidad|Zuerst prüfen wir die Machbarkeit.|First we check the *feasibility*.|Primero comprobamos la *viabilidad*.
der Auftraggeber|the client|el cliente|Der Auftraggeber will mehr Details.|The *client* wants more details.|El *cliente* quiere más detalles.
abschließen (Projekt)|to complete|finalizar/terminar|Wir wollen das Projekt im Mai abschließen.|We want to *complete* the project in May.|Queremos *finalizar* el proyecto en mayo.`);

  V.unit('pl-3', 'PLAN', 'Angebote & Aufträge', '🧾', `
das Angebot (Preisangebot)|the quote/the quotation|el presupuesto/la oferta|Ich schicke Ihnen morgen das Angebot.|I will send you the *quote* tomorrow.|Mañana le envío el *presupuesto*.
der Auftrag|the order|el pedido/el encargo|Wir haben den Auftrag bekommen.|We have received the *order*.|Hemos recibido el *pedido*.
die Ausschreibung|the tender/the call for tenders|la licitación|Die Ausschreibung endet im März.|The *tender* closes in March.|La *licitación* se cierra en marzo.
der Rabatt|the discount|el descuento|Können Sie uns einen Rabatt geben?|Can you give us a *discount*?|¿Nos puede hacer un *descuento*?
die Mehrwertsteuer|the VAT/the value added tax|el IVA|Der Preis ist ohne Mehrwertsteuer.|The price does not include *VAT*.|El precio es sin *IVA*.
die Zahlungsbedingungen|the payment terms|las condiciones de pago|Die Zahlungsbedingungen stehen auf Seite drei.|The *payment terms* are on page three.|Las *condiciones de pago* están en la página tres.
gültig|valid|válido/vigente|Das Angebot ist dreißig Tage gültig.|The quote is *valid* for thirty days.|El presupuesto es *válido* durante treinta días.
der Stundensatz|the hourly rate|la tarifa por hora|Wie hoch ist Ihr Stundensatz?|What is your *hourly rate*?|¿Cuál es su *tarifa por hora*?
die Anzahlung|the down payment/the deposit|el anticipo|Wir verlangen eine Anzahlung.|We require a *down payment*.|Pedimos un *anticipo*.
die Auftragsbestätigung|the order confirmation|la confirmación del pedido/la confirmación de pedido|Bitte senden Sie uns eine Auftragsbestätigung.|Please send us an *order confirmation*.|Envíenos una *confirmación del pedido*, por favor.`);

  V.unit('pl-4', 'PLAN', 'Recht & Verträge', '⚖️', `
die Haftung|the liability|la responsabilidad civil/la responsabilidad|Die Haftung ist im Vertrag geregelt.|*Liability* is covered in the contract.|La *responsabilidad civil* está regulada en el contrato.
die Gewährleistung|the warranty|la garantía|Die Gewährleistung beträgt zwei Jahre.|The *warranty* is two years.|La *garantía* es de dos años.
die Vertragsstrafe|the contractual penalty|la penalización contractual|Bei Verspätung droht eine Vertragsstrafe.|Delays may lead to a *contractual penalty*.|Un retraso puede causar una *penalización contractual*.
die Geheimhaltungsvereinbarung|the non-disclosure agreement/the NDA|el acuerdo de confidencialidad|Zuerst unterschreiben wir eine Geheimhaltungsvereinbarung.|First we sign a *non-disclosure agreement*.|Primero firmamos un *acuerdo de confidencialidad*.
das Urheberrecht|the copyright|los derechos de autor|Das Urheberrecht schützt auch Software.|*Copyright* also protects software.|Los *derechos de autor* también protegen el software.
die Lizenz|the licence/the license|la licencia|Die Lizenz läuft im Dezember ab.|The *licence* expires in December.|La *licencia* vence en diciembre.
der Datenschutz|the data protection|la protección de datos|Datenschutz ist Pflicht.|*Data protection* is mandatory.|La *protección de datos* es obligatoria.
die Konformitätserklärung|the declaration of conformity|la declaración de conformidad|Ohne Konformitätserklärung dürfen wir nicht liefern.|We may not deliver without a *declaration of conformity*.|Sin *declaración de conformidad* no podemos entregar.
die Kündigungsfrist|the notice period|el plazo de preaviso|Die Kündigungsfrist beträgt drei Monate.|The *notice period* is three months.|El *plazo de preaviso* es de tres meses.
der Schadensersatz|the damages/the compensation|la indemnización|Der Kunde fordert Schadensersatz.|The customer is claiming *damages*.|El cliente reclama una *indemnización*.`);

  /* ---------- Softwareentwicklung ---------- */
  V.unit('pr-7', 'PROG', 'Software planen', '🧭', `
die Softwareentwicklung|the software development|el desarrollo de software|Softwareentwicklung ist Teamarbeit.|*Software development* is teamwork.|El *desarrollo de software* es un trabajo en equipo.
der Anwendungsfall|the use case|el caso de uso|Dieser Anwendungsfall ist selten.|This *use case* is rare.|Este *caso de uso* es poco frecuente.
der Prototyp|the prototype|el prototipo|Der Prototyp ist in zwei Wochen fertig.|The *prototype* will be ready in two weeks.|El *prototipo* estará listo en dos semanas.
der Abnahmetest|the acceptance test|la prueba de aceptación|Der Kunde macht den Abnahmetest.|The customer carries out the *acceptance test*.|El cliente realiza la *prueba de aceptación*.
der Softwareentwurf|the software design|el diseño de software|Ein guter Softwareentwurf spart Zeit.|Good *software design* saves time.|Un buen *diseño de software* ahorra tiempo.
das Datenmodell|the data model|el modelo de datos|Das Datenmodell ist zu kompliziert.|The *data model* is too complicated.|El *modelo de datos* es demasiado complicado.
das Ablaufdiagramm|the flowchart|el diagrama de flujo|Das Ablaufdiagramm zeigt jeden Schritt.|The *flowchart* shows every step.|El *diagrama de flujo* muestra cada paso.
der Aufwand|the effort|el esfuerzo|Der Aufwand ist größer als gedacht.|The *effort* is greater than expected.|El *esfuerzo* es mayor de lo previsto.
priorisieren|to prioritize/to prioritise|priorizar|Wir müssen die Aufgaben priorisieren.|We have to *prioritize* the tasks.|Tenemos que *priorizar* las tareas.
abwärtskompatibel|backward compatible/backwards compatible|retrocompatible|Die neue Version ist abwärtskompatibel.|The new version is *backward compatible*.|La nueva versión es *retrocompatible*.`);
})(typeof window !== 'undefined' ? window : globalThis);
