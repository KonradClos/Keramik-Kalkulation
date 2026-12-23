# Gipswerk – Kaltguss Werkstatt

Eine responsive, statische App zur Inventarisierung und Kalkulation kalt gegossener Keramik. Keine Anmeldung, kein Backend, kein Build-Schritt und keine externen Bibliotheken.

## Starten

- Lokal: Entpacke die Dateien und öffne `index.html` in einem aktuellen Browser. Manche Browser beschränken den persistenten Speicher bei `file://`; für zuverlässigere Speicherung verwende GitHub Pages oder einen lokalen Webserver (`python3 -m http.server 8000`, dann `http://localhost:8000`). Achte darauf, immer dieselbe URL und denselben Browser zu verwenden.
- GitHub Desktop: Lege ein eigenes Repository an, kopiere die Dateien in dessen Hauptverzeichnis, erstelle einen Commit und pushe ihn. In GitHub unter **Settings → Pages → Build and deployment → Deploy from a branch** die Branch `main` und den Ordner `/ (root)` wählen. Die konkrete GitHub-Pages-Adresse erscheint dort nach dem Deployment.
- Auf dem Telefon: Öffne diese Pages-Adresse im Browser. Optional kannst du die Seite zum Home-Bildschirm hinzufügen.

## Funktionen

- **Materialien:** Gebindegröße, Einkaufspreis, Lieferant, Kategorie, Bestand, Mindestbestand und Stück-/Einheitenkosten. Bestandszu- und -abgänge, Suche, Schutz vor Löschen verwendeter Materialien. Einheiten kg/g, l/ml, Stk und m/cm.
- **Endprodukte:** Artikelnummer, Bestand, Rezeptur und Herstellkosten. Eine Produktionsbuchung zieht den gesamten Rezepturverbrauch genau einmal ab und erhöht den Bestand um die tatsächlich verkaufsfähige Stückzahl. Bei unzureichendem Materialbestand wird die Buchung abgebrochen. Ein Abgang fertiger Stücke kann über Bestand ± erfasst werden.
- **Kalkulation:** Charge oder Einzelstück; aktuelle Materialpreise, frei benannte Kosten (z. B. Formenverschleiß, Versiegelung), Stundenlohn und Gemeinkosten. Aufschlag oder Marge, optionale zusätzliche Umsatzsteuer. Kalkulationen lassen sich speichern, erneut bearbeiten oder in ein Produkt übernehmen.
- **Datensicherung:** Exportiert alle gespeicherten Daten als JSON; der Import validiert die Datei und ersetzt nach Bestätigung den lokalen Bestand vollständig. Die App startet ohne Beispieldaten.

## Material-Preisvorlagen

Beim Anlegen eines Materials stehen 25 freiwillige Vorlagen mit öffentlich gelisteten Bruttopreisen zur Auswahl (Recherchestand 23.12.2026, ohne eingerechneten Versand). Hersteller/Händler, Gebinde, Kategorie, Preis und Quellenlink werden angezeigt. Übernahme füllt die Materialfelder vor, setzt den Bestand auf 0 und erfordert weiterhin ausdrückliches Speichern. Bei Bedarf Preis, Kostenbasis und Lagerbestand korrigieren. Die Liste enthält statische Preisbeispiele, keine Live-Preisabfrage; externe Shops werden nur auf ausdrücklichen Klick auf den Quellenlink geöffnet. Vorhandene Materialien werden nicht automatisch verändert.

## Individuelles Werkstattlogo

Über **+ Eigenes Logo** auf der Startseite kann jede Werkstatt ein eigenes JPG-, PNG- oder WebP-Bild (bis 12 MB) auswählen. Gipswerk verkleinert es lokal und speichert es als Bild innerhalb des Browser-Datenbestands, ohne Upload zu GitHub. Das Logo kann jederzeit entfernt oder geändert werden. Es ist Bestandteil der JSON-Sicherung. Die App startet standardmäßig ohne Logo.

## Daten und Berechnungen

Daten werden ausschließlich im `localStorage` des Browsers unter `tonwerk-keramik-v1` gespeichert (der bisherige Schlüssel bleibt nach der Umbenennung erhalten, damit keine Daten verloren gehen). `data-template.json` dokumentiert eine leere Sicherung (Versionsformat 1). Die App lädt diese Datei nicht automatisch und sendet keine Geschäftsdaten an Server. GitHub Pages liefert ausschließlich die statischen App-Dateien. Der veröffentlichten Webseite muss vertraut werden: Wer den auf der gleichen Browser-Origin ausgeführten Code kontrolliert, kann prinzipiell dort gespeicherte Daten lesen. GitHub-Projektseiten eines Accounts teilen üblicherweise dieselbe Origin. Für eine stärkere Isolierung ist ein eigener Hostname oder ein lokal betriebener Webserver sinnvoll. Die gespeicherten Daten und JSON-Sicherungen sind nicht verschlüsselt; andere berechtigte Nutzer des Geräts können darauf zugreifen. Niemals echte Sicherungen in Git committen oder öffentlich teilen.

Der Bestandswert ist Menge × aktueller Einkaufspreis pro Einheit (keine historische Lagerbewertung). Rezepturen referenzieren Material-IDs; bei Änderung eines Materialpreises aktualisieren sich die Kosten aller zugehörigen Kalkulationen. Kosten pro Stück sind die gesamten Chargenkosten geteilt durch gute Stückzahl. Bei 0 tatsächlich guten Stücken kann eine Charge gebucht werden, aber die Kalkulationsmenge muss >0 sein. Freie Kosten und Arbeitszeit werden nicht vom Lager abgebucht. Die Produktionsbuchung verändert ausschließlich Bestandsmengen, nicht die gespeicherte Soll-Rezeptur. Es gibt keine buchhalterische Historie; regelmäßige Sicherungen werden empfohlen.

Die verwendete Kostenbasis muss einheitlich sein (z. B. tatsächlich bezahlte Bruttokosten oder Nettokosten bei Vorsteuerabzug). Der Preisvorschlag ist eine kaufmännische Kalkulation, keine Steuerberatung. Zusätzliche Umsatzsteuer ist mit 0 % voreingestellt. Aufschlag: Stückkosten × (1 + Aufschlag/100). Marge: Stückkosten ÷ (1 − Marge/100).

Browserdaten sind geräte-, profil- und adressgebunden. Sie werden nicht automatisch synchronisiert. Die App benötigt bei GitHub Pages eine Internetverbindung zum Laden der Seite; die Berechnungen und Speicherung erfolgen im Browser.

## Entwickler-Test

Mit Node.js: `node tests/core.test.cjs`. Prüft die Berechnungs- und Bestandslogik, JSON-Validierung und elementare HTML-Ausgaben ohne Browser.

