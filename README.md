# Gipswerk – Kaltguss Werkstatt (1.2)

Eine responsive, statische App zur Einzelstückkalkulation und manuellen Inventarisierung kalt gegossener Keramik. Keine Anmeldung, kein Backend, kein Build-Schritt und keine externen Bibliotheken.

## Starten

- Lokal: Öffne index.html im Browser. Für zuverlässige Speicherung empfiehlt sich GitHub Pages oder ein lokaler Webserver (z. B. python3 -m http.server 8000, dann http://localhost:8000).
- GitHub Desktop: Kopiere alle fünf App-Dateien in das Hauptverzeichnis des bestehenden Repositorys. Commit und Push auf main. GitHub Pages veröffentlicht anschließend die aktualisierte App unter derselben Adresse.
- Auf dem Telefon: Öffne die Pages-Adresse im Browser oder füge sie zum Home-Bildschirm hinzu.

## Funktionen

- **Materialien:** Gebindegröße, Einkaufspreis, Lieferant, Kategorie und Kosten je Einheit. Suche, Materialpreisvorlagen, Schutz vor versehentlichem Löschen eines verwendeten Materials. Materialmengen in Kalkulationen werden zwischen kompatiblen Einheiten umgerechnet (kg/g, l/ml, m/cm und Stk). Kein Materiallager und keine automatischen Rohmaterialbuchungen.
- **Endprodukte:** Artikelnummer, Stückkosten, Preisvorschlag bzw. eigener Verkaufspreis und manuell gezählter Fertigwarenbestand. "Bestand erfassen" überschreibt den bisherigen Bestand mit der neuen gezählten Menge. Kein Chargen- oder Produktionsbuchungsprozess. Herstellkosten, potenzieller Verkaufswert und potenzieller Überschuss werden pro Artikel sowie über alle Artikel dargestellt.
- **Kalkulation:** Ausschließlich Einzelstückkalkulation mit aktuellen Materialpreisen, frei benannten Kosten (z. B. Formenverschleiß, Verpackung), Arbeitszeit, Stundenlohn und Gemeinkosten. Aufschlag oder Marge, optionale zusätzliche Umsatzsteuer, eigener Verkaufspreis. Speichern, bearbeiten und in ein Endprodukt übernehmen.
- **Datensicherung:** Exportiert alle gespeicherten Daten als JSON; der Import validiert die Datei und ersetzt nach Bestätigung den lokalen Bestand vollständig. Die App startet ohne Beispieldaten.

## Preisvorlagen und Logo

Beim Anlegen eines Materials stehen 25 freiwillige Vorlagen mit öffentlich gelisteten Bruttopreisen zur Auswahl (Recherchestand 23.12.2026, ohne eingerechneten Versand). Hersteller/Händler, Gebinde, Kategorie, Preis und Quellenlink werden angezeigt. Übernahme füllt die Materialfelder vor und erfordert weiterhin ausdrückliches Speichern. Bei Bedarf Preis und Kostenbasis korrigieren. Die Liste enthält statische Preisbeispiele, keine Live-Preisabfrage; externe Shops werden nur auf ausdrücklichen Klick auf den Quellenlink geöffnet.

Über **+ Eigenes Logo** auf der Startseite kann jede Werkstatt ein eigenes JPG-, PNG- oder WebP-Bild (bis 12 MB) auswählen. Gipswerk verkleinert es lokal und speichert es als Bild innerhalb des Browser-Datenbestands, ohne Upload zu GitHub. Das Logo kann jederzeit entfernt oder geändert werden. Es ist Bestandteil der JSON-Sicherung.

## Berechnungen

Alle Eingaben der Kalkulation (Materialmenge, Zusatzkosten, Arbeitszeit und Gemeinkosten) beziehen sich auf ein Einzelstück. Die Stundenkosten ergeben sich aus Arbeitsstunden × Stundenlohn. Materialkosten beruhen auf Menge × aktuellem Einkaufspreis je Einheit. Bei Änderung des Materialpreises aktualisieren sich die zugehörigen Kalkulationen. Dies ist eine Bewertung zu aktuellen kalkulierten Kosten, keine historische oder buchhalterische Lagerbewertung.

- Preisvorschlag vor zusätzlicher USt.: Kosten × (1 + Aufschlag/100) oder Kosten ÷ (1 − Marge/100).
- Verkaufspreis: eigener eingegebener Endpreis (inkl. ggf. USt.), sofern vorhanden, sonst der errechnete Preisvorschlag einschließlich ggf. zugeschlagener USt. Der angesetzte Verkaufspreis wird auf Cent gerundet.
- Herstellkosten des Bestands = Stückkosten × manuell erfasster Fertigwarenbestand.
- Potenzieller Verkaufswert = angesetzter Verkaufspreis × Fertigwarenbestand.
- Potenzieller Überschuss = (angesetzter Verkaufspreis ÷ (1 + USt./100) − Stückkosten) × Fertigwarenbestand. Bei 0 % USt. entspricht er Verkaufswert minus Herstellkosten. Es handelt sich nicht um tatsächlich erzielten Umsatz oder steuerlichen Gewinn.

Kosten werden intern ungerundet berechnet. Die Kostenbasis muss einheitlich sein (z. B. bezahlte Bruttokosten oder Nettokosten bei Vorsteuerabzug). Zusätzliche Umsatzsteuer ist mit 0 % voreingestellt. Der Preisvorschlag ist eine kaufmännische Kalkulation, keine Steuerberatung.

## Daten, Update und Sicherheit

Daten verbleiben im localStorage des Browsers unter dem unveränderten Schlüssel tonwerk-keramik-v1. Der JSON-Datensatz verwendet jetzt Version 2; data-template.json ist ein leeres Beispiel und wird nicht automatisch geladen. Version-1-Sicherungen und alte lokale Daten werden beim Einlesen kompatibel umgerechnet: Bisherige Materialmengen, Zusatzkosten, Arbeitszeit und Gemeinkosten je Charge werden durch die gespeicherte Zahl guter Stücke geteilt. Preise, Prozentsätze, Produktbestände und Logo bleiben erhalten. Frühere Rohmaterialbestände bleiben optional als inaktive Archivfelder gespeichert, werden aber weder angezeigt noch verändert. Beim nächsten Speichern werden die umgerechneten Daten im neuen Format gespeichert. Updates auf Version 1.2 sollten auf allen verwendeten Geräten erfolgen; Version 1.1 kann das neue Sicherungsformat nicht lesen. Vor dem Update eine JSON-Sicherung exportieren.

Es findet keine Übertragung von Geschäftsdaten an GitHub statt. GitHub Pages liefert ausschließlich die öffentlichen Programmdateien. Der veröffentlichten Webseite muss vertraut werden: Wer auf derselben Browser-Origin ausgeführten Code kontrolliert, kann prinzipiell dort gespeicherte Daten lesen. GitHub-Projektseiten eines Accounts teilen üblicherweise dieselbe Origin. Browserdaten und JSON-Sicherungen sind nicht verschlüsselt, geräte-, profil- und adressgebunden. Sie werden nicht automatisch synchronisiert. Niemals echte Sicherungen oder individuelle Logos in Git committen oder öffentlich teilen.

Die App benötigt bei GitHub Pages eine Internetverbindung zum Laden der Seite; die Berechnungen und Speicherung erfolgen im Browser.
