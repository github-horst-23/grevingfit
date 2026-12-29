# GrevingFit - Bedienungsanleitung

Stand: 29. Dezember 2026. App-Version 92.

Alle Funktionen für Smartphone und Webbrowser. Mit aktuellen Bedienungshinweisen und praktischen Beispielen.

## 01 - Start am Smartphone

GrevingFit läuft im Browser und kann als App installiert werden. Nutze die veröffentlichte HTTPS-Adresse. Eine Vorschau mit **127.0.0.1** funktioniert nur auf dem Computer, auf dem sie gestartet wurde.

### Installieren und beginnen

- Die GrevingFit-Adresse auf dem Smartphone öffnen. Im Browser die angebotene Funktion zum Installieren oder Hinzufügen zum Startbildschirm wählen.

- Unter **Einstellungen > Konto** anmelden, oder zunächst lokal als Gast beginnen.

- Eine Vorlage starten oder **Freies Training starten** wählen.

- Satzwerte eintragen, ausgeführte Sätze abhaken und Übungen abschließen. Anschließend **Training speichern** wählen.

Die Smartphone-Darstellung ist für schmale Bildschirme einschließlich des Samsung S24 FE ausgelegt. Über die Schriftgröße in den Einstellungen lässt sie sich weiter anpassen.

> GrevingFit und GrevingShop haben getrennte App-IDs und können gleichzeitig installiert werden.

## 02 - Navigation und Startseite

**Heute** zeigt deine Trainingszahlen, Vorlagen und die letzten drei Einheiten. Tippe eine Einheit an, um ihre Details im Verlauf zu öffnen. Von hier startest du ein freies Training oder setzt einen gespeicherten Entwurf fort.

- **Einheiten & Vorlagen:** Vorlagen verwalten und starten.

- **Übungskatalog:** persönliche Übungen und Trainingsziele.

- **Verlauf:** abgeschlossene Einheiten und ihre Details.

- **Auswertung:** Kennzahlen, Fortschritt, Kalender und Bestleistungen.

- **Einstellungen:** Konto, Darstellung und Sicherungen.

Auf dem Smartphone wechselst du die Bereiche über die Leiste am unteren Rand: **Heute, Einheiten, Übungen, Verlauf** und **Auswertung**. Auf größeren Bildschirmen stehen sie in der Kopfzeile. Das runde Kontozeichen oben rechts öffnet die **Einstellungen**. Die Anmeldung steht dort unter Konto; angemeldet erscheint die Initiale.

> Der farbige Punkt am Kontozeichen zeigt den Stand des Datenabgleichs. **Jetzt synchronisieren** und **App installieren** stehen unter **Einstellungen > App und Hilfe**. Das separate Update-Symbol betrifft neue App-Versionen.


## 03 - Profile und Anmeldung

Es gibt vier Familienprofile: **Carsten, Kathrin, Mathilda und Mariette**. Jedes Konto besitzt eigene Vorlagen, einen eigenen Katalog, Verlauf und Einstellungen.

### Anmelden

- Unter **Einstellungen > Konto** auf **Anmelden** tippen.

- Die freigegebene E-Mail-Adresse und das bestehende Kontopasswort eingeben.

- **Anmelden** wählen. Das Profil wird automatisch zugeordnet.

Eine Registrierung ist in der App nicht vorgesehen. Bei der ersten Anmeldung gilt das in Supabase eingerichtete Initialpasswort. Fehlt ein Konto oder ist das Passwort unbekannt, muss die Kontoverwaltung dies klären.

GrevingFit und GrevingShop verwenden dieselben Konten. Ein Passwortwechsel in den Einstellungen gilt für dasselbe Konto in allen GrevingApps. Dafür aktuelles Passwort, neues Passwort mit mindestens acht Zeichen und Wiederholung eingeben.

> Die Sitzung wird lokal bis zu 30 Tage seit Nutzung oder Token-Erneuerung aufbewahrt. Serverregeln oder gelöschte Browserdaten können eine frühere Neuanmeldung auslösen.


## 04 - Cloud und mehrere Geräte

Nach der Anmeldung synchronisiert GrevingFit die Daten des aktiven Profils mit Supabase. Melde dich auf weiteren Geräten mit demselben Konto an. Das Gastprofil bleibt eine getrennte lokale Ablage.

### Beim ersten Verbinden

Bei einem neuen Profil bietet die App einen persönlichen Katalog mit eigenen Beispielkopien oder einen leeren Katalog an. Vorhandene Gastdaten werden nur nach ausdrücklicher Auswahl kopiert.

### Wenn zwei Datenstände vorhanden sind

Eigene Änderungen lädt die App automatisch hoch, auch nach einem Training ohne Netz. Ein neuerer Cloud-Stand wird ohne Nachfrage übernommen, wenn auf diesem Gerät nichts Ungesichertes liegt. Gefragt wirst du nur, wenn auf zwei Geräten unterschiedliche Änderungen entstanden sind oder die Daten sich nicht sicher zuordnen lassen.

Lies den Auswahldialog dann sorgfältig. Lokale Änderungen und neuere Cloud-Daten können voneinander abweichen. Wähle den gewünschten Stand; eine Auswahl kann den anderen Stand ersetzen. Sichere wichtige Daten vorher als JSON.

- **Jetzt synchronisieren** in den Einstellungen erneut auslösen, wenn der Abgleich aussteht.

- Bei fehlender Verbindung lokal weiterarbeiten und später den Abgleich prüfen.

- Ein laufender Trainingsentwurf bleibt auf diesem Gerät. Er wird nicht als geräteübergreifender Entwurf synchronisiert.

> Abmelden beendet nur die aktuelle App-Sitzung. Die Sitzungen anderer Geräte oder von GrevingShop werden dadurch nicht pauschal beendet.

## 05 - Persönlicher Übungskatalog

Der Katalog ist individuell für jedes Konto. Änderungen in deinem Profil verändern nicht die Kataloge der anderen Personen.

- Über **Neue Katalogübung** oben im Katalog eine Übung anlegen.

- Name, Muskelgruppe, Satzanzahl und Ziel eintragen; anschließend speichern. Satzanzahl und Ziel ändern sich nur, wenn du sie selbst bearbeitest.

- Mit **Übung suchen** nach Namen oder Muskelgruppe filtern.

- Die Übung über den Bearbeiten-Knopf anpassen oder mit dem Entfernen-Knopf löschen.

Zur Auswahl stehen **Beine, Rumpf, Rücken, Brust, Arme, Schultern, Cardio** und **Sonstige**. Laufband wird der Gruppe Cardio zugeordnet.

Ziele können Wiederholungen oder eine Dauer beschreiben, zum Beispiel **12**, **30 Sek.** oder **20 Min.**. Die tatsächlich ausgeführten Werte erfasst du im Training.

> Bei einer Umbenennung aktualisiert die App auch passende Namen in Vorlagen, Verlauf und laufendem Entwurf. Alte Aufzeichnungen können deshalb unter dem neuen Namen erscheinen.


## 06 - Einheiten und Vorlagen

Über **Vorlage erstellen** legst du eine wiederverwendbare Einheit an. Mit **+ Übung** ergänzt du Katalogübungen. Mit **Einheit starten** beginnst du die Aufzeichnung.

### Kompakte Übungsdarstellung

Der Übungsname nutzt die volle Breite und bis zu zwei Zeilen. Tippe den Namen an, um ihn vollständig aufzuklappen; erneutes Tippen klappt ihn wieder ein.

Darunter stehen Satzangaben, Pfeile zum Verschieben und das **Drei-Punkte-Menü (...)**. Dieses enthält **Bearbeiten** und **Entfernen**. Antippen außerhalb schließt das Menü; am Computer funktioniert auch Escape.

- Mit den Pfeilen nach oben oder unten die Reihenfolge der Vorlage ändern.

- Bearbeiten öffnet den vollständigen Namen und die Trainingsziele.

- Entfernen verlangt eine Bestätigung. Danach ist unmittelbar **Rückgängig** möglich.

> Nach dem Start kannst du Übungen ebenfalls umsortieren und weitere hinzufügen. Änderungen am laufenden Training bearbeiten dessen Entwurf; die ursprüngliche Vorlage bleibt dabei eigenständig.


## 07 - Training aufzeichnen

Beim Training ist immer eine Übung groß zu sehen. Die übrigen stehen darunter unter **Weitere Übungen** und öffnen sich mit einem Tipp. Die Striche oben zeigen, wie weit du bist. Kopfzeile und Leiste sind auf dem Smartphone währenddessen ausgeblendet; das **×** oben links führt zurück, der Zwischenstand bleibt erhalten.

Jeder Satz besteht aus **kg**, **Wdh.**, **Sek.** beziehungsweise **Min.** und einem Häkchen. Vorherige Satzwerte werden als Ausgangswerte angezeigt, sofern sie vorhanden sind.

- Gewicht mit Komma eingeben, zum Beispiel **12,5**. Ein Punkt wird automatisch zum Komma.

- Wiederholungen und Sekunden als ganze Zahlen ab 0 eintragen.

- Nach dem ersten abgehakten Satz übernehmen noch leere Folgesätze dessen Werte. Sie zählen erst, wenn du sie abhakst.

- Pro Satz entweder Wiederholungen oder eine Dauer verwenden.

- Nach dem ausgeführten Satz dessen Häkchen setzen, unten **Satz abhaken** tippen oder die Werte eintragen und am Ende **Fertig** tippen. Angezeigte Vorwerte allein gelten noch nicht als ausgeführt.

Der Knopf am unteren Rand zeigt immer den nächsten Schritt: den nächsten Satz abhaken, zur nächsten offenen Übung wechseln oder am Ende das Training speichern.

Mit **Früher** und **Später** lässt sich die Reihenfolge ändern. Über **+ Übung hinzufügen** kannst du auch in einem Vorlagen-Training weitere Übungen auswählen. Sie werden oben eingefügt und gleich geöffnet; vorhandene Eingaben bleiben erhalten.

> Mit **+ Satz** und **− Satz** änderst du die Satzanzahl. Neue und freie Übungen lassen sich zusätzlich entfernen. Eine Übungsnotiz kann direkt an der Übung erfasst werden.


## 08 - Sätze, Fertig und Auslassen

### Die Häkchen erfassen die Leistung

Sind alle Sätze einer Übung abgehakt, wird die Übung automatisch fertig. Entfernst du einen Haken, wird sie wieder offen. Nur abgehakte Sätze werden als ausgeführt gespeichert. Nach dem letzten Satz bleibt die Übung sichtbar, bis du unten **Weiter** tippst.

### Fertig übernimmt eingetragene Sätze

Der Knopf **Fertig** hakt alle Sätze ab, deren Werte du in diesem Training eingetragen oder geändert hast. Stehen in Sätzen nur die Werte vom letzten Mal und ist noch kein Satz abgehakt, fragt die App nach, ob du sie so ausgeführt hast. Einen bewusst entfernten Haken setzt Fertig nicht wieder.

Du kannst mit Fertig auch eine Übung nach beispielsweise zwei von drei Sätzen abschließen. Der Verlauf zeigt dann einen teilweisen Abschluss. Ist noch gar kein Satz abgehakt, fragt die App nach.

### Heute auslassen

**Heute auslassen** kennzeichnet die Übung als nicht durchgeführt. Ihre Eingaben bleiben während des Trainings zum Wiederaufnehmen erhalten. Ausgelassene Übungen zählen nicht zu Volumen, Satzleistung, Fortschritt oder ausgeführten Übungen.

### Training speichern

Gespeichert wird über **Speichern** oben rechts oder den Knopf am unteren Rand. Vor dem Speichern müssen alle Übungen entweder fertig oder ausgelassen sein; ist noch eine offen, springt die App dorthin. Abgehakte Sätze müssen gültige Werte enthalten. Anschließend wird die Einheit am aktuellen Speichertag protokolliert und eine Zusammenfassung mit Dauer, Volumen und neuen Bestleistungen angezeigt.

> Ein Start vor Mitternacht und Speichern nach Mitternacht ordnet die Einheit dem neuen Speichertag zu. Die Trainingsdauer zählt nur die Zeit in der Trainingsansicht. Unterbrechungen durch Verlassen des Trainings und Lücken von mehr als 90 Minuten zählen nicht mit.

## 09 - Cardio in Minuten oder Sekunden

Bei Übungen der Muskelgruppe **Cardio** gibt es eine Auswahl **Zeiteinheit**. Standardmäßig werden Minuten angeboten; du kannst jederzeit auf Sekunden wechseln.

- Für 12 Minuten und 30 Sekunden **12,5** in das Minutenfeld eingeben.

- Beim Wechsel zu Sekunden erscheint dafür **750**.

- Den Satz abhaken und die Übung fertigstellen. Die Zeit bleibt auch im gespeicherten Entwurf erhalten.

Intern rechnet die App Minuten in Sekunden um. Minuten-Eingaben werden auf ganze Sekunden gerundet. Im Verlauf und bei den letzten Werten werden Cardio-Zeiten ab einer Minute in Minuten angezeigt.

Fortschrittskurven und Bestleistungen verwenden für Zeitvergleiche weiterhin Sekunden. Dadurch bleiben neue Minuten-Eingaben mit älteren Sekundenwerten vergleichbar.

> Fehlt die Auswahl, prüfe im Übungskatalog die Muskelgruppe. Das Trainingsziel darf beispielsweise 20 Min. lauten; die tatsächliche Dauer wird erst über die Satzwerte erfasst.


## 10 - Pausieren, Notizen und Vorschläge

### Zwischenspeichern und fortsetzen

**Zwischenspeichern** sichert den laufenden Entwurf lokal und führt zur Startseite. Dort kannst du das Training fortsetzen. Ein anderer Trainingsstart kann einen vorhandenen Entwurf ersetzen; lies die Rückfrage vor dem Bestätigen.

Ein Entwurf gehört zum lokalen Profil und diesem Browser beziehungsweise Gerät. Er ist kein abgeschlossenes Training und erscheint noch nicht im Verlauf. Auch das **×** oben links behält den Zwischenstand. **Training verwerfen** löscht ihn nach einer Rückfrage; unmittelbar danach ist **Rückgängig** möglich.

### Freies Training benennen

Bei einem freien Training kannst du unten einen **Namen der Einheit** eintragen. Ohne Eingabe heißt sie „Spontanes Training“.

### Bildschirm

Während des Trainings bleibt der Bildschirm an, soweit Browser und Energiesparmodus das zulassen.

### Notizen

Die optionale Notiz an einer Übung wird mit dem Training gespeichert. Bei einem späteren Einsatz erscheint die zuletzt gespeicherte Übungsnotiz als Orientierung. Ein separates Notizfeld für die gesamte Einheit gibt es nicht.

### Nächstes Ziel

Automatische Vorschläge orientieren sich an den letzten Satzwerten und dem Trainingsziel. Mit **Übernehmen** werden vorgeschlagene Werte in die Sätze eingetragen und ihre Haken zurückgesetzt. Prüfe die Werte und hake erst tatsächlich ausgeführte Sätze ab.

> Vorschläge sind einfache Rechenhilfen aus Aufzeichnungen. Sie beurteilen weder Tagesform noch Trainingsqualität. Übernommene Werte können frei geändert werden.

## 11 - Verlauf und Zusammenführen

Öffne **Verlauf** und tippe eine Einheit an. Die Details zeigen die Übungen, Satzwerte, Notizen sowie fertige, teilweise abgeschlossene und ausgelassene Übungen.

### Eine Vorlage erstellen

Über **Als Vorlage speichern** wird aus einem vergangenen Training eine neue Vorlage. Ausgelassene Übungen werden dabei nicht übernommen. Danach kannst du die neue Vorlage bearbeiten.

### Einheiten desselben Tages

Sind an einem Tag mehrere Einheiten vorhanden, schlägt die App das Zusammenführen vor. Prüfe die angebotenen Einheiten und bestätige die Auswahl. So werden getrennte Aufzeichnungen in einem Verlaufseintrag zusammengefasst.

### Löschen und Rückgängig

**Einheit löschen** entfernt eine Einheit erst nach Bestätigung. Die Rückgängig-Aktion ist unmittelbar danach erreichbar. Nutze für eine dauerhafte Wiederherstellung eine vorher exportierte Sicherung.

> Ein manuell angelegter Verlaufseintrag ohne Satzdetails liefert keine Übungsleistung für Fortschrittskurven. Die Startseite zeigt die letzten drei gespeicherten Einheiten.


## 12 - Auswertung und Übungsfortschritt

Die Auswertung zeigt Einheiten und Volumen der letzten 30 Tage, Trainingsserie und erfasste Arbeitssätze. Das wöchentliche Trainingsvolumen wird für die letzten acht Wochen dargestellt.

**Volumen** bedeutet Gewicht mal Wiederholungen, aufsummiert über gespeicherte ausgeführte Sätze. Zeitwerte ohne Wiederholungen erzeugen kein gewichtsbezogenes Volumen.

### Eine Übung auswählen

Das Auswahlfeld listet Übungen nach **Muskelgruppe - Übungsname** alphabetisch auf. Auch neu angelegte Übungen können ausgewählt werden; eine Kurve erscheint erst nach gespeicherten Messwerten.

Pro Einheit zählt der höchste Gewichtswert. Ohne Gewicht werden längste Dauer oder höchste Wiederholungszahl verwendet. Bei Gewichten liegen Achsenintervalle bei 2,5 kg oder einem Vielfachen davon.

> Ein einzelner Messpunkt liefert noch keine prozentuale Veränderung. Diagramme vergleichen aufgezeichnete Werte; Gerätewechsel oder unterschiedliche Ausführung können den Vergleich beeinflussen.


## 13 - Fortschritt nach Muskelgruppen

Dieser Bereich zeigt zunächst nur **Muskelgruppe und prozentuale Veränderung**. Tippe eine Gruppe an, um Kurve und Übungsdetails aufzuklappen.

- Zeitraum wählen: **8 Wochen**, **6 Monate** oder **Gesamt**.

- Eine Gruppe öffnen und die beteiligten Übungen mit ihren Messwerten prüfen.

- Über den Übungsnamen direkt zum Einzelverlauf wechseln.

Der erste Messwert einer Übung im gewählten Zeitraum entspricht 0 Prozent. Die Gruppenlinie mittelt die relativen Veränderungen vergleichbarer Übungen gleichgewichtet. Für einen Vergleich werden Messungen an mindestens zwei Tagen benötigt.

Zwischen Messungen bleibt der letzte Stand bestehen. Ein Tag ohne Messung wird nicht als Leistungseinbruch bewertet. Ausgelassene Übungen zählen nicht. Die Gruppenzuordnung richtet sich nach dem aktuellen Katalog.

> Mehr Gewicht, Dauer oder Wiederholungen bezeichnet eine Veränderung deiner Aufzeichnungen und ist keine pauschale Bewertung der Trainingsqualität. Die Berechnung ist auch in der App aufklappbar erläutert.


## 14 - Kalender und Bestleistungen

### Monatskalender

Mit den Pfeilen wechselst du den Monat; **Heute** führt zum aktuellen Monat zurück. Die Zahl über dem Kalender nennt die ausgeführten Übungen des ausgewählten Monats.

Die Farbe eines Trainingstags richtet sich nach seiner Übungsanzahl. Referenz ist der Tag mit den meisten ausgeführten Übungen in der **gesamten Historie**, nicht nur im ausgewählten Monat. Dieselbe Anzahl hat deshalb über Monate dieselbe Farbintensität.

Mehrere Einheiten eines Tages werden addiert. Ausgelassene Übungen zählen nicht. Wird später ein neuer Tageshöchstwert gespeichert, passt sich die gemeinsame Farbskala an.

### Persönliche Bestleistungen

Bestleistungen sind nach Muskelgruppen eingeklappt. Öffne eine Gruppe, um die höchsten gespeicherten Gewichte, Wiederholungszahlen und Zeitwerte je Übung zu sehen. Zeitvergleiche verwenden Sekunden.

> Die Kalenderfarbe verwendet Übungsanzahlen, nicht bewegte Kilogramm oder die Zahl der Einheiten. Sie misst keine medizinische oder sportwissenschaftliche Trainingsintensität.


## 15 - Einstellungen und Darstellung

Unter **Einstellungen** passt du die App an das verwendete Profil an. Das Farbschema wird mit deinem Konto abgeglichen; Design, Schriftgröße, Dichte und Startbereich bleiben auf diesem Gerät.

- **Startbereich:** Heute, Vorlagen, Katalog, Verlauf oder Auswertung.

- **Farbschema:** Hauptfarbe, Akzent, Hintergründe und Flächen gemeinsam ändern.

- **Schriftgröße:** Standard oder größer.

- **Darstellungsdichte:** komfortabel oder kompakt.

- **Helles/dunkles Design:** im Feld Design auswählen.

Verfügbare Farbschemata: **Energy, Lavender, Lagoon, Apricot, Verdelia, Noctara, Iriselle, Maréa und Rosavelle**. Mit **Einstellungen übernehmen** speichern.

> Gast-Einstellungen bleiben von angemeldeten Profilen getrennt. Auf gemeinsam verwendeten Geräten vor Änderungen prüfen, welches Profil aktiv ist.


## 16 - Sicherung, Offline und Updates

### Sicherungen

Unter **Einstellungen - Daten auf diesem Gerät** eine JSON-Sicherung exportieren. Sie enthält Vorlagen, Katalog, Verlauf und Einstellungen des aktuellen Datenstands, jedoch keine Login-Passwörter oder Auth-Sitzung. Laufende Entwürfe sind nicht Bestandteil dieses Exports.

Ein Import ersetzt die aktuellen Trainingsdaten nach Rückfrage. Vorher im richtigen Profil anmelden und eine eigene Sicherung anlegen. Auf angemeldeten Geräten kann der importierte Stand anschließend synchronisiert werden.

### Offline

Nach dem ersten erfolgreichen Laden kann die installierte App gespeicherte Dateien und lokale Daten verwenden. Anmeldung, Passwortwechsel und Cloud-Abgleich benötigen eine Verbindung. Browserdaten nicht löschen, solange wichtige Daten nur lokal vorliegen.

### App aktualisieren

Der Hinweis bietet **Jetzt aktualisieren** und **Später**. Das Update-Symbol im Kopfbereich öffnet einen verschobenen Hinweis erneut. Eine neue Fassung wird erst nach Bestätigung aktiviert.

> Vor dem Aktualisieren laufende Trainings zwischenspeichern und offene Bearbeitungen schließen. Daten-Synchronisierung und App-Update sind zwei getrennte Vorgänge.


## 17 - Hilfe und schnelles Nachschlagen

| Situation | Was du tun kannst |
| --- | --- |
| Anmeldung klappt nicht | Freigegebene E-Mail und bestehendes Passwort prüfen. Keine Registrierung in der App. Bei unbekanntem Passwort Kontoverwaltung kontaktieren. |
| Profil oder Katalog wirkt falsch | Aktives Profil und genaue App-Adresse prüfen. Daten und Sitzungen sind an Browser und Webadresse gebunden. |
| Eine Übung fehlt im Fortschritt | Katalog und Auswahl prüfen. Für eine Kurve ausgeführte Sätze abhaken und das Training speichern. |
| Minuten-Auswahl fehlt | Im Katalog prüfen, ob die Übung der Muskelgruppe Cardio zugeordnet ist. |
| Fertig zeigt nicht alle Sätze | Fertig übernimmt eingetragene Sätze. Unveränderte Werte vom letzten Mal zählen nur mit Haken oder nach Bestätigung. |
| Cloud-Daten widersprechen lokalen Daten | Vor einer Auswahl lokal sichern und prüfen, welcher Stand übernommen werden soll. |
| App-Update ist gesperrt | Training zwischenspeichern oder offene Bearbeitung schließen; anschließend erneut aktualisieren. |
| Name ist abgeschnitten | Übungsname antippen. Das Drei-Punkte-Menü öffnet Bearbeiten und Entfernen. |


<!-- page -->

## Gemeinsame GrevingApp-Bedienung (Stand 27. Dezember 2026)

Der App-Name öffnet die Startseite. Der gewählte Startbereich wird beim Öffnen der App verwendet. Das runde Kontozeichen oben rechts öffnet die Einstellungen mit Konto, Abgleich, Installation und Hilfe; sein farbiger Punkt zeigt den Stand der Synchronisierung. Die Bereiche der App liegen auf dem Smartphone in einer Leiste am unteren Rand, am Desktop in der Kopfzeile. GrevingBudgets hat nur einen Bereich und deshalb keine Leiste.

Die Einstellungen sind in Darstellung, Konto, app-spezifische Funktionen sowie Daten und App und Hilfe gegliedert. Unter Darstellung stehen Startbereich, Farbschema, Design (Hell/Dunkel), Schriftgröße und Darstellungsdichte. Mit Einstellungen übernehmen speichern.

Das Farbschema wird unter dem eigenen Konto für alle vier GrevingApps synchronisiert. Design, Schriftgröße, Dichte und Startbereich bleiben gerätespezifisch und nach Konto getrennt. Ohne Anmeldung bleiben die Einstellungen lokal. Eine offline gewählte Farbe wird zur späteren Übertragung vorgemerkt. Ein noch nicht aktualisierter App-Stand kann die neue gemeinsame Farbe noch nicht verwenden.

Unter Konto lässt sich das eigene Passwort ändern: aktuelles Passwort, neues Passwort mit mindestens acht Zeichen und Wiederholung eingeben; mit Passwort speichern bestätigen. Weitere Kontoregeln prüft Supabase. Falls ein Code erforderlich ist, kann dieser im Formular angefordert und eingegeben werden. Das neue Passwort gilt für dasselbe Konto in allen GrevingApps; andere Apps können eine erneute Anmeldung verlangen. Rollen und Freigaben ändern sich dadurch nicht.

Der Verbindungszustand steht unter Einstellungen > App und Hilfe und, sobald etwas zu beachten ist, auch unter der Kopfzeile: Nicht angemeldet, Noch nicht synchronisiert, Synchronisiert, Wird gespeichert / synchronisiert, Offline oder Synchronisierung fehlgeschlagen. Die Datenmodelle bleiben verschieden: Der Status ist keine Zusage, dass jede App alle Daten offline bearbeiten kann. Beachte den jeweils angezeigten Offline-Hinweis.

Neue App-Versionen erscheinen als Banner unter der Kopfzeile. Jetzt aktualisieren übernimmt die Version, Später verschiebt sie. Offene Eingaben vorher speichern oder das Verwerfen bestätigen. Während einer Speicherung warten. Bestätigungsdialoge vor endgültigem Löschen und vorhandene Rückgängig-Funktionen bleiben erhalten. Nicht jede endgültige serverseitige Löschung kann wiederhergestellt werden.
