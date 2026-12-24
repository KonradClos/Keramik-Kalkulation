# Gipswerk – Kaltguss Werkstatt (1.3)

Responsive, statische Web-App zur Einzelstückkalkulation und manuellen Inventarisierung kalt gegossener Keramik. Keine Anmeldung, kein Backend und keine externen Bibliotheken.

## Update und Start

1. **Vor dem Update** in der bisherigen App alle Daten als JSON exportieren. Andere Gipswerk-Fenster schließen.
2. Alle zehn Dateien der Version 1.3 in das Hauptverzeichnis des bestehenden GitHub-Repositories kopieren, committen und auf main pushen. Die bisherige Pages-Adresse bleibt bestehen.
3. Nachdem GitHub Pages veröffentlicht wurde, die Website neu laden. Gipswerk übernimmt ältere gespeicherte Daten automatisch.
4. Eine neue JSON-Sicherung erstellen, sobald die übernommenen Daten und Fotos geprüft sind.

Die App funktioniert auf GitHub Pages über HTTPS. Zum lokalen Test einen lokalen Webserver nutzen (z. B. python3 -m http.server 8000, dann http://localhost:8000).

## Bereiche

- **Materialien:** Gebindegröße, Einkaufspreis, Lieferant, Kategorie und Kosten je Einheit. 25 freiwillige Preisvorlagen mit Quellenlink und Recherchestand 23.12.2026. Keine Rohmaterialbestandsführung.
- **Endprodukte:** Artikelnummer, Stückkosten, eigener Verkaufspreis oder Preisvorschlag, Foto und manuell gezählter Fertigwarenbestand. "Bestand erfassen" überschreibt den bisherigen Bestand mit der tatsächlich gezählten Stückzahl. Herstellkosten, potenzieller Verkaufswert und potenzieller Überschuss werden pro Artikel sowie über alle Artikel dargestellt.
- **Kalkulation:** Kosten pro Einzelstück; aktuelle Materialpreise, frei benannte Kosten, Arbeitszeit und Gemeinkosten. Aufschlag oder Marge, optionale zusätzliche Umsatzsteuer, eigener Verkaufspreis. Speichern, bearbeiten oder in ein Endprodukt übernehmen.
- **Einstellungen:** Integrierte Kurzanleitung, Installationshilfe, Link kopieren, Desktop-Verknüpfungen und Zugriff auf die Datensicherung.
- **Datensicherung:** Exportiert alle Geschäftsdaten, Fotos und Logo als JSON. Import validiert die Datei und ersetzt den lokalen Bestand nach Bestätigung. Keine automatische Cloud-Synchronisierung.

## Produktfotos

Im Produkteditor die Kamera auf dem Smartphone (Foto aufnehmen) oder eine vorhandene Datei (Bild importieren) wählen. Die Kamera-Funktion hängt von Browser und Geräteberechtigungen ab; auf manchen Computern öffnet sie einen Dateidialog. Übliche Rasterbilder bis 20 MB können verarbeitet werden, sofern der Browser das jeweilige Format decodiert. Fotos werden lokal auf maximal 900 Pixel und maximal 350.000 Zeichen als komprimierte JPEG-Daten reduziert und einzeln pro Produkt gespeichert. Externe Bild-URLs und SVG werden nicht akzeptiert. Ein Foto wird erst zusammen mit dem Produkt gespeichert. Es kann jederzeit ersetzt oder entfernt werden. Das Werkstattlogo bleibt auf der Startseite einstellbar.

## App-Installation

Gipswerk ist als installierbare Web-App (PWA) mit eigenem Symbol, Manifest und Service Worker vorbereitet. Auf unterstützten Browsern erscheint ein Installationsdialog. Andernfalls in den Einstellungen die gerätespezifische Anleitung verwenden:

- iPhone/iPad: Safari → Teilen → zum Home-Bildschirm hinzufügen.
- Android: Chrome-Menü → Installieren bzw. zum Startbildschirm hinzufügen.
- Mac: Safari ab macOS 14 → Ablage oder Teilen → Zum Dock hinzufügen; alternativ Chrome.
- PC: Chrome-Menü → Seite als App installieren; Edge → Apps → Website als App installieren.

Alternativ Mac-Desktop-Link (.webloc) oder Windows-Link (.url) herunterladen und in den Desktop-Ordner verschieben. Ein normaler Link kann ein systemspezifisches Standardsymbol haben; die installierte Web-App verwendet das Gipswerk-Symbol. Die App kann eine Installation oder das Anheften an den Desktop nicht ungefragt erzwingen. Browser können für installierte Apps einen separaten Speicher verwenden: Vorher exportieren und bei Bedarf in der installierten App importieren.

Der Service Worker speichert nur die öffentlichen statischen App-Dateien. Nach vollständig erfolgreichem Laden kann die App auch offline geöffnet werden; die erste Nutzung und Updates benötigen eine Verbindung. Keine Fotos, Kalkulationen oder Backups werden über den Service Worker übertragen.

## Daten und Berechnungen

Alle Eingaben der Kalkulation (Materialmenge, Zusatzkosten, Arbeitszeit und Gemeinkosten) beziehen sich auf ein Einzelstück. Die Stundenkosten ergeben sich aus Arbeitsstunden × Stundenlohn. Materialkosten beruhen auf Menge × aktuellem Einkaufspreis je Einheit. Bei Änderung des Materialpreises aktualisieren sich die dazugehörigen Kalkulationen. Keine historische oder buchhalterische Lagerbewertung.

- Preisvorschlag vor zusätzlicher USt.: Kosten × (1 + Aufschlag/100) oder Kosten ÷ (1 − Marge/100).
- Verkaufspreis: eigener eingegebener Endpreis (inkl. ggf. USt.), sofern vorhanden, sonst errechneter Preisvorschlag einschließlich ggf. zugeschlagener USt. Verkaufspreis auf Cent gerundet.
- Herstellkosten des Bestands = Stückkosten × manuell erfasster Fertigwarenbestand.
- Potenzieller Verkaufswert = angesetzter Verkaufspreis × Fertigwarenbestand.
- Potenzieller Überschuss = (angesetzter Verkaufspreis ÷ (1 + USt./100) − Stückkosten) × Fertigwarenbestand. Bei 0 % USt. entspricht er Verkaufswert minus Herstellkosten. Keine bereits realisierten Umsätze und kein steuerlicher Gewinn.

Kosten werden intern ungerundet berechnet. Die Kostenbasis muss einheitlich sein (z. B. bezahlte Bruttokosten oder Nettokosten bei Vorsteuerabzug). Zusätzliche Umsatzsteuer ist mit 0 % voreingestellt. Keine Steuerberatung.

## Lokale Speicherarchitektur und Upgrade

Version 1.3 verwendet eine lokale IndexedDB-Datenbank ("gipswerk-local-v3") statt localStorage, damit Fotos nicht an der kleinen localStorage-Speichergrenze scheitern. Beim erstmaligen Öffnen werden die alten lokalen Daten unter dem Schlüssel tonwerk-keramik-v1 gelesen, validiert und erst nach vollständiger erfolgreicher Speicherung in der neuen Datenbank aus dem alten Speicher entfernt. Ein fehlerhafter oder nicht verfügbarer Speicher wird nicht blind überschrieben. Bei einer fehlgeschlagenen Transaktion bleiben bereits gespeicherte Daten unverändert. Mehrere gleichzeitig genutzte Fenster können zu Versionskonflikten führen; in diesem Fall vor dem Speichern neu laden.

Sicherungen verwenden Version 3 und bleiben beim Import kompatibel mit Version 1 und 2. Ältere Chargenkalkulationen werden auf Einzelstückbasis umgerechnet; frühere Rohmaterialbestände bleiben optional als inaktive Archivfelder gespeichert. Bestehende Produktmengen, Logo und Materialpreise bleiben erhalten. Version 1.2 kann das neue Format nicht lesen.

Keine Daten werden an GitHub gesendet. GitHub Pages liefert ausschließlich App-Dateien. Der veröffentlichten Webseite muss vertraut werden: Wer Code auf derselben Browser-Origin kontrolliert, kann prinzipiell dort gespeicherte Daten lesen. GitHub-Projektseiten eines Accounts teilen üblicherweise dieselbe Origin. Browserdaten und JSON-Sicherungen sind nicht verschlüsselt, geräte-, profil- und adressgebunden. Browser oder Betriebssystem können lokale Daten bei Speicherbereinigung löschen; regelmäßige Sicherungen sind wichtig. Niemals echte Sicherungen, persönliche Produktbilder oder individuelle Logos ins öffentliche Git-Repository kopieren.
