/* Fachvokabular: Programmierung, Software-Pipelines, Rohrleitungsbau. Format siehe vocab-basis.js */
(function (root) {
  const V = root.VOCAB;

  /* ---------- Programmierung ---------- */
  V.unit('pr-1', 'PROG', 'Grundbegriffe', '💻', `
der Code|the code|el código|Der Code ist gut lesbar.|The *code* is easy to read.|El *código* es fácil de leer.
die Variable|the variable|la variable|Die Variable speichert eine Zahl.|The *variable* stores a number.|La *variable* guarda un número.
die Funktion|the function|la función|Die Funktion gibt einen Wert zurück.|The *function* returns a value.|La *función* devuelve un valor.
die Schleife|the loop|el bucle|Die Schleife läuft zehnmal.|The *loop* runs ten times.|El *bucle* se ejecuta diez veces.
die Bedingung|the condition|la condición|Die Bedingung ist immer wahr.|The *condition* is always true.|La *condición* siempre es verdadera.
die Zeichenkette|the string|la cadena|Diese Zeichenkette ist leer.|This *string* is empty.|Esta *cadena* está vacía.
das Array/die Liste|the array|el arreglo/el array|Das Array enthält fünf Elemente.|The *array* contains five elements.|El *arreglo* contiene cinco elementos.
der Fehler|the error/the bug|el error|Ich finde den Fehler nicht.|I can't find the *error*.|No encuentro el *error*.
ausführen|to run/to execute|ejecutar|Führe das Skript noch einmal aus.|*Run* the script again.|*Ejecuta* el script otra vez.
speichern|to save/to store|guardar|Speichere die Datei, bevor du sie schließt.|*Save* the file before you close it.|*Guarda* el archivo antes de cerrarlo.`);

  V.unit('pr-2', 'PROG', 'Objekte & Typen', '🧱', `
die Klasse|the class|la clase|Die Klasse hat zwei Methoden.|The *class* has two methods.|La *clase* tiene dos métodos.
das Objekt|the object|el objeto|Wir erstellen ein neues Objekt.|We create a new *object*.|Creamos un *objeto* nuevo.
die Vererbung|the inheritance|la herencia|Vererbung vermeidet doppelten Code.|*Inheritance* avoids duplicate code.|La *herencia* evita el código duplicado.
die Schnittstelle|the interface|la interfaz|Die Schnittstelle definiert drei Methoden.|The *interface* defines three methods.|La *interfaz* define tres métodos.
der Datentyp|the data type|el tipo de dato/el tipo de datos|Welchen Datentyp hat dieses Feld?|What *data type* does this field have?|¿Qué *tipo de dato* tiene este campo?
der Rückgabewert|the return value|el valor de retorno|Prüfe immer den Rückgabewert.|Always check the *return value*.|Comprueba siempre el *valor de retorno*.
der Parameter|the parameter|el parámetro|Der zweite Parameter ist optional.|The second *parameter* is optional.|El segundo *parámetro* es opcional.
aufrufen (Funktion)|to call|llamar/invocar|Die Funktion ruft sich selbst auf.|The function *calls* itself.|La función se *llama* a sí misma.
zuweisen|to assign|asignar|Hier weisen wir der Variable einen Wert zu.|Here we *assign* a value to the variable.|Aquí *asignamos* un valor a la variable.
die Ausnahme|the exception|la excepción|Der Server wirft eine Ausnahme.|The server throws an *exception*.|El servidor lanza una *excepción*.`);

  V.unit('pr-3', 'PROG', 'Arbeiten mit Git', '🌿', `
der Branch/der Zweig|the branch|la rama|Erstelle einen neuen Branch.|Create a new *branch*.|Crea una *rama* nueva.
zusammenführen|to merge|fusionar|Wir führen die Änderungen morgen zusammen.|We will *merge* the changes tomorrow.|Mañana vamos a *fusionar* los cambios.
der Konflikt|the conflict|el conflicto|Es gibt einen Konflikt in dieser Datei.|There is a *conflict* in this file.|Hay un *conflicto* en este archivo.
das Repository|the repository|el repositorio|Das Repository ist öffentlich.|The *repository* is public.|El *repositorio* es público.
die Änderung (Code)|the change|el cambio|Beschreibe jede Änderung kurz.|Describe each *change* briefly.|Describe cada *cambio* brevemente.
überprüfen (Code)|to review|revisar|Kannst du meinen Code überprüfen?|Can you *review* my code?|¿Puedes *revisar* mi código?
rückgängig machen|to undo/to revert|deshacer/revertir|Ich muss den letzten Schritt rückgängig machen.|I have to *undo* the last step.|Tengo que *deshacer* el último paso.
klonen|to clone|clonar|Klone zuerst das Projekt.|First *clone* the project.|Primero *clona* el proyecto.
die Version|the version|la versión|Welche Version benutzt du?|Which *version* are you using?|¿Qué *versión* usas?
hochladen|to upload|subir/cargar|Lade die Dateien auf den Server hoch.|*Upload* the files to the server.|*Sube* los archivos al servidor.`);

  V.unit('pr-4', 'PROG', 'Web & Datenbanken', '🗄️', `
die Datenbank|the database|la base de datos|Die Datenbank ist zu langsam.|The *database* is too slow.|La *base de datos* es demasiado lenta.
die Abfrage|the query|la consulta|Diese Abfrage dauert zwei Sekunden.|This *query* takes two seconds.|Esta *consulta* tarda dos segundos.
die Tabelle|the table|la tabla|Die Tabelle hat keine Indizes.|The *table* has no indexes.|La *tabla* no tiene índices.
der Server|the server|el servidor|Der Server antwortet nicht.|The *server* is not responding.|El *servidor* no responde.
die Anfrage|the request|la solicitud/la petición|Die Anfrage wurde abgelehnt.|The *request* was rejected.|La *solicitud* fue rechazada.
der Benutzer|the user|el usuario|Der Benutzer ist nicht angemeldet.|The *user* is not logged in.|El *usuario* no ha iniciado sesión.
der Schlüssel (Datenbank)|the key|la clave|Jede Zeile braucht einen eindeutigen Schlüssel.|Every row needs a unique *key*.|Cada fila necesita una *clave* única.
die Berechtigung|the permission|el permiso|Dir fehlt die Berechtigung.|You don't have *permission*.|No tienes *permiso*.
das Framework|the framework|el framework|Wir benutzen kein Framework.|We don't use a *framework*.|No usamos ningún *framework*.
verschlüsseln|to encrypt|cifrar/encriptar|Man muss Passwörter immer schützen und Daten verschlüsseln.|You must always protect passwords and *encrypt* data.|Siempre hay que proteger las contraseñas y *cifrar* los datos.`);

  V.unit('pr-5', 'PROG', 'Qualität & Architektur', '🏗️', `
die Fehlersuche|the debugging|la depuración|Die Fehlersuche dauerte den ganzen Tag.|The *debugging* took all day.|La *depuración* duró todo el día.
die Abhängigkeit (Software)|the dependency|la dependencia|Diese Abhängigkeit ist veraltet.|This *dependency* is outdated.|Esta *dependencia* está obsoleta.
die Leistung (Performance)|the performance|el rendimiento|Der Cache verbessert die Leistung.|The cache improves *performance*.|La caché mejora el *rendimiento*.
skalierbar|scalable|escalable|Die Architektur ist skalierbar.|The architecture is *scalable*.|La arquitectura es *escalable*.
die Wartung|the maintenance|el mantenimiento|Die Wartung kostet mehr als die Entwicklung.|*Maintenance* costs more than development.|El *mantenimiento* cuesta más que el desarrollo.
die technischen Schulden|the technical debt|la deuda técnica|Wir müssen technische Schulden abbauen.|We need to reduce *technical debt*.|Tenemos que reducir la *deuda técnica*.
der Speicher (RAM)|the memory|la memoria|Das Programm braucht zu viel Speicher.|The program uses too much *memory*.|El programa usa demasiada *memoria*.
nebenläufig|concurrent|concurrente|Nebenläufige Zugriffe sind riskant.|*Concurrent* access is risky.|El acceso *concurrente* es arriesgado.
die Sicherheitslücke|the vulnerability|la vulnerabilidad|Gestern wurde eine Sicherheitslücke entdeckt.|A *vulnerability* was discovered yesterday.|Ayer se descubrió una *vulnerabilidad*.
die Anforderung|the requirement|el requisito|Die Anforderung hat sich geändert.|The *requirement* has changed.|El *requisito* ha cambiado.`);

  /* ---------- Software-Pipelines ---------- */
  V.unit('sp-1', 'CICD', 'Build & Test', '⚙️', `
die Pipeline (Software)|the pipeline|el pipeline/la canalización|Die Pipeline startet bei jedem Commit.|The *pipeline* starts on every commit.|El *pipeline* se inicia con cada commit.
der Build|the build|la compilación|Der Build ist fehlgeschlagen.|The *build* failed.|La *compilación* falló.
kompilieren|to compile|compilar|Das Projekt lässt sich nicht kompilieren.|The project does not *compile*.|El proyecto no se puede *compilar*.
testen|to test|probar|Wir testen jede Änderung automatisch.|We *test* every change automatically.|Vamos a *probar* cada cambio automáticamente.
die Testabdeckung|the test coverage|la cobertura de pruebas|Die Testabdeckung liegt bei achtzig Prozent.|*Test coverage* is eighty percent.|La *cobertura de pruebas* es del ochenta por ciento.
der Schritt|the step|el paso|Der dritte Schritt ist optional.|The third *step* is optional.|El tercer *paso* es opcional.
automatisieren|to automate|automatizar|Diesen Vorgang sollten wir automatisieren.|We should *automate* this process.|Deberíamos *automatizar* este proceso.
der Auslöser|the trigger|el disparador/el desencadenante|Der Auslöser ist ein neuer Tag.|The *trigger* is a new tag.|El *disparador* es una etiqueta nueva.
das Artefakt|the artifact|el artefacto|Der Build erzeugt ein Artefakt.|The build produces an *artifact*.|La compilación genera un *artefacto*.
fehlschlagen|to fail|fallar|Wenn ein Test fehlschlägt, stoppt alles.|If a test *fails*, everything stops.|Si una prueba *falla*, todo se detiene.`);

  V.unit('sp-2', 'CICD', 'Deployment & Betrieb', '🚀', `
bereitstellen|to deploy|desplegar|Wir stellen jeden Freitag bereit.|We *deploy* every Friday.|*Desplegamos* cada viernes.
die Umgebung|the environment|el entorno|Teste es zuerst in einer sicheren Umgebung.|First test it in a safe *environment*.|Pruébalo primero en un *entorno* seguro.
der Container|the container|el contenedor|Der Container startet in einer Sekunde.|The *container* starts in one second.|El *contenedor* arranca en un segundo.
die Überwachung (Systeme)|the monitoring|la monitorización/el monitoreo|Ohne Überwachung sind wir blind.|Without *monitoring* we are blind.|Sin *monitorización* estamos ciegos.
der Ausfall|the outage|la interrupción|Der Ausfall dauerte zwanzig Minuten.|The *outage* lasted twenty minutes.|La *interrupción* duró veinte minutos.
das Zurückrollen|the rollback|la reversión|Das Zurückrollen hat funktioniert.|The *rollback* worked.|La *reversión* funcionó.
die Konfiguration|the configuration|la configuración|Die Konfiguration liegt im Repository.|The *configuration* is in the repository.|La *configuración* está en el repositorio.
das Protokoll (Log)|the log|el registro|Schau zuerst ins Protokoll.|Look at the *log* first.|Mira primero el *registro*.
die Freigabe (manuell)|the approval|la aprobación|Die Freigabe erfolgt manuell.|The *approval* is manual.|La *aprobación* es manual.
die Lastverteilung|the load balancing|el balanceo de carga|Die Lastverteilung ist falsch eingestellt.|The *load balancing* is set up incorrectly.|El *balanceo de carga* está mal configurado.`);

  V.unit('sp-3', 'CICD', 'Datenpipelines', '📊', `
die Datenquelle|the data source|la fuente de datos|Jede Datenquelle hat ein anderes Format.|Each *data source* has a different format.|Cada *fuente de datos* tiene un formato distinto.
extrahieren|to extract|extraer|Zuerst extrahieren wir die Rohdaten.|First we *extract* the raw data.|Primero *extraemos* los datos sin procesar.
umwandeln|to transform/to convert|transformar/convertir|Das Skript wandelt die Daten um.|The script *transforms* the data.|El script *transforma* los datos.
laden|to load|cargar|Danach laden wir alles in die Datenbank.|Then we *load* everything into the database.|Después *cargamos* todo en la base de datos.
der Durchsatz|the throughput|el rendimiento/el caudal|Der Durchsatz hat sich verdoppelt.|The *throughput* has doubled.|El *rendimiento* se ha duplicado.
die Warteschlange|the queue|la cola|In der Warteschlange stehen tausend Nachrichten.|There are a thousand messages in the *queue*.|Hay mil mensajes en la *cola*.
die Latenz|the latency|la latencia|Die Latenz muss niedrig bleiben.|The *latency* must stay low.|La *latencia* debe mantenerse baja.
planen (zeitlich)|to schedule|programar|Wir planen den Job für Mitternacht.|We *schedule* the job for midnight.|*Programamos* la tarea para la medianoche.
bereinigen|to clean|limpiar|Man muss die Daten erst bereinigen.|You have to *clean* the data first.|Primero hay que *limpiar* los datos.
der Datensatz (Zeile)|the record|el registro|Ein Datensatz fehlt.|One *record* is missing.|Falta un *registro*.`);

  V.unit('sp-4', 'CICD', 'Team & Incident', '🚨', `
der Vorfall|the incident|el incidente|Der Vorfall begann um drei Uhr.|The *incident* began at three o'clock.|El *incidente* empezó a las tres.
beheben|to fix/to resolve|solucionar/resolver|Wir haben das Problem behoben.|We have *fixed* the problem.|Hemos *solucionado* el problema.
die Grundursache|the root cause|la causa raíz|Die Grundursache war ein Tippfehler.|The *root cause* was a typo.|La *causa raíz* fue una errata.
der Bereitschaftsdienst|the on-call duty|la guardia|Sie hat heute Bereitschaftsdienst.|She has *on-call duty* today.|Hoy está de *guardia*.
die Warnmeldung|the alert|la alerta|Die Warnmeldung kam zu spät.|The *alert* came too late.|La *alerta* llegó demasiado tarde.
blockieren|to block|bloquear|Dieser Fehler blockiert die Veröffentlichung.|This bug *blocks* the release.|Este error *bloquea* el lanzamiento.
die Veröffentlichung (Release)|the release|el lanzamiento|Die Veröffentlichung ist für Juni geplant.|The *release* is planned for June.|El *lanzamiento* está previsto para junio.
schätzen (Aufwand)|to estimate|estimar|Wir haben die Arbeit auf drei Tage geschätzt.|We *estimated* the work at three days.|*Estimamos* el trabajo en tres días.
die Zusammenarbeit|the collaboration|la colaboración|Danke für die gute Zusammenarbeit.|Thank you for the good *collaboration*.|Gracias por la buena *colaboración*.
dokumentieren|to document|documentar|Wir müssen den Ablauf dokumentieren.|We have to *document* the process.|Tenemos que *documentar* el proceso.`);

  /* ---------- Rohrleitungsbau ---------- */
  V.unit('rb-1', 'ROHR', 'Rohre & Bauteile', '🔩', `
das Rohr|the pipe|el tubo/la tubería|Das Rohr ist zwölf Meter lang.|The *pipe* is twelve metres long.|El *tubo* mide doce metros.
die Rohrleitung|the pipeline|el ducto/la tubería|Die Rohrleitung transportiert Gas.|The *pipeline* transports gas.|El *ducto* transporta gas.
der Rohrbogen|the pipe bend/the elbow|el codo|Hier brauchen wir einen Rohrbogen.|We need a *pipe bend* here.|Aquí necesitamos un *codo*.
der Flansch|the flange|la brida|Der Flansch ist verschraubt.|The *flange* is bolted.|La *brida* está atornillada.
das Ventil|the valve|la válvula|Schließen Sie sofort das Ventil.|Close the *valve* immediately.|Cierre la *válvula* de inmediato.
die Dichtung|the gasket/the seal|la junta|Die Dichtung muss ersetzt werden.|The *gasket* must be replaced.|Hay que cambiar la *junta*.
der Durchmesser|the diameter|el diámetro|Der Durchmesser beträgt achtzig Zentimeter.|The *diameter* is eighty centimetres.|El *diámetro* es de ochenta centímetros.
die Wanddicke|the wall thickness|el espesor de pared|Wir prüfen die Wanddicke.|We check the *wall thickness*.|Comprobamos el *espesor de pared*.
der Stahl|the steel|el acero|Die Rohre sind aus Stahl.|The pipes are made of *steel*.|Los tubos son de *acero*.
die Pumpstation|the pumping station/the pump station|la estación de bombeo|Die Pumpstation ist außer Betrieb.|The *pumping station* is out of service.|La *estación de bombeo* está fuera de servicio.`);

  V.unit('rb-2', 'ROHR', 'Schweißen & Verbinden', '🔥', `
schweißen|to weld|soldar|Er schweißt seit zwanzig Jahren.|He has been *welding* for twenty years.|Lleva veinte años *soldando*.
die Schweißnaht|the weld/the weld seam|el cordón de soldadura/la soldadura|Die Schweißnaht hat einen Riss.|The *weld* has a crack.|El *cordón de soldadura* tiene una grieta.
der Schweißer|the welder|el soldador|Der Schweißer trägt einen Helm.|The *welder* wears a helmet.|El *soldador* lleva un casco.
die Elektrode|the electrode|el electrodo|Die Elektrode muss trocken sein.|The *electrode* must be dry.|El *electrodo* debe estar seco.
vorwärmen|to preheat|precalentar|Man muss den Stahl vorwärmen.|The steel has to be *preheated*.|Hay que *precalentar* el acero.
schleifen|to grind|esmerilar/amolar|Wir müssen die Kanten schleifen.|We have to *grind* the edges.|Tenemos que *esmerilar* los bordes.
der Riss|the crack|la grieta|Der Riss ist kaum sichtbar.|The *crack* is barely visible.|La *grieta* apenas se ve.
die Schraube|the bolt/the screw|el tornillo/el perno|Ziehen Sie jede Schraube fest.|Tighten every *bolt*.|Apriete cada *tornillo*.
ausrichten|to align|alinear|Zuerst richten wir die Rohre aus.|First we *align* the pipes.|Primero *alineamos* los tubos.
die Verbindungsstelle|the joint|la unión|Die Verbindungsstelle ist dicht.|The *joint* is tight.|La *unión* es hermética.`);

  V.unit('rb-3', 'ROHR', 'Graben & Verlegen', '🚜', `
der Graben|the trench|la zanja|Der Graben ist zwei Meter tief.|The *trench* is two metres deep.|La *zanja* tiene dos metros de profundidad.
ausheben|to excavate/to dig|excavar|Morgen heben wir den Graben aus.|Tomorrow we will *excavate* the trench.|Mañana vamos a *excavar* la zanja.
verlegen (Rohr)|to lay|tender/colocar|Das Team verlegt einen Kilometer pro Tag.|The team *lays* one kilometre a day.|El equipo *tiende* un kilómetro al día.
der Bagger|the excavator/the digger|la excavadora|Der Bagger arbeitet am Hang.|The *excavator* is working on the slope.|La *excavadora* trabaja en la ladera.
der Kran|the crane|la grúa|Der Kran hebt das Rohr an.|The *crane* lifts the pipe.|La *grúa* levanta el tubo.
die Trasse|the route/the right-of-way|el trazado|Die Trasse verläuft durch den Wald.|The *route* runs through the forest.|El *trazado* pasa por el bosque.
verfüllen|to backfill|rellenar|Danach verfüllen wir den Graben.|Then we *backfill* the trench.|Después *rellenamos* la zanja.
die Baustelle|the construction site/the building site|la obra|Die Baustelle ist gesperrt.|The *construction site* is closed.|La *obra* está cerrada.
die Beschichtung|the coating|el revestimiento|Die Beschichtung schützt vor Rost.|The *coating* protects against rust.|El *revestimiento* protege contra el óxido.
der Boden (Erdreich)|the soil|el suelo|Der Boden ist hier sehr hart.|The *soil* is very hard here.|El *suelo* aquí es muy duro.`);

  V.unit('rb-4', 'ROHR', 'Prüfung & Druck', '🧪', `
der Druck (Rohr)|the pressure|la presión|Der Druck ist zu hoch.|The *pressure* is too high.|La *presión* es demasiado alta.
die Druckprüfung|the pressure test|la prueba de presión|Die Druckprüfung dauert 24 Stunden.|The *pressure test* takes 24 hours.|La *prueba de presión* dura 24 horas.
das Leck|the leak|la fuga|Wir haben ein kleines Leck gefunden.|We have found a small *leak*.|Hemos encontrado una pequeña *fuga*.
die Korrosion|the corrosion|la corrosión|Korrosion ist der größte Feind des Stahls.|*Corrosion* is steel's greatest enemy.|La *corrosión* es el mayor enemigo del acero.
der Durchfluss|the flow rate/the flow|el caudal|Der Durchfluss wird ständig gemessen.|The *flow rate* is measured constantly.|El *caudal* se mide constantemente.
die Abnahme (Bauabnahme)|the final acceptance/the acceptance|la recepción|Die Abnahme ist nächste Woche.|The *final acceptance* is next week.|La *recepción* de la obra es la próxima semana.
der Prüfbericht|the test report|el informe de prueba|Unterschreiben Sie bitte den Prüfbericht.|Please sign the *test report*.|Firme el *informe de prueba*, por favor.
die Durchstrahlungsprüfung|the radiographic testing|la radiografía industrial|Die Durchstrahlungsprüfung zeigt innere Fehler.|*Radiographic testing* shows internal defects.|La *radiografía industrial* muestra defectos internos.
die Toleranz|the tolerance|la tolerancia|Das Maß liegt außerhalb der Toleranz.|The dimension is outside the *tolerance*.|La medida está fuera de la *tolerancia*.
die Norm|the standard|la norma|Die Arbeit entspricht der Norm.|The work meets the *standard*.|El trabajo cumple la *norma*.`);

  V.unit('rb-5', 'ROHR', 'Arbeitssicherheit', '🦺', `
die Sicherheit|the safety|la seguridad|Sicherheit geht vor.|*Safety* comes first.|La *seguridad* es lo primero.
der Schutzhelm|the hard hat/the safety helmet|el casco|Ohne Schutzhelm kein Zutritt.|No entry without a *hard hat*.|Prohibido entrar sin *casco*.
die Handschuhe|the gloves|los guantes|Tragen Sie immer Handschuhe.|Always wear *gloves*.|Lleve siempre *guantes*.
die Schutzbrille|the safety glasses/the safety goggles|las gafas de seguridad|Setz die Schutzbrille auf.|Put on your *safety glasses*.|Ponte las *gafas de seguridad*.
die Gefahr|the danger|el peligro|Achtung, Gefahr!|Attention, *danger*!|¡Atención, *peligro*!
der Unfall|the accident|el accidente|Zum Glück gab es keinen Unfall.|Luckily there was no *accident*.|Por suerte no hubo ningún *accidente*.
der Feuerlöscher|the fire extinguisher|el extintor|Wo ist der nächste Feuerlöscher?|Where is the nearest *fire extinguisher*?|¿Dónde está el *extintor* más cercano?
der Notausgang|the emergency exit|la salida de emergencia|Der Notausgang muss frei bleiben.|The *emergency exit* must be kept clear.|La *salida de emergencia* debe quedar libre.
die Schulung|the training|la formación/la capacitación|Die Schulung ist Pflicht.|The *training* is mandatory.|La *formación* es obligatoria.
absperren|to cordon off|acordonar|Sperren Sie den Bereich ab.|*Cordon off* the area.|*Acordone* la zona.`);
})(typeof window !== 'undefined' ? window : globalThis);
