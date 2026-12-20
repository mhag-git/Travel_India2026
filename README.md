# Indienreise 2026 / 2027

Statischer Reisebegleiter auf Deutsch und Englisch ohne Build, Paketinstallation oder Backend.

## Manuell auf GitHub Pages veröffentlichen

1. Die Dateien aus diesem Ordner direkt in das Stammverzeichnis des Repositorys `TravelPlan_India2026` hochladen, nicht als zusätzlichen Unterordner `github`. Bestehende fremde Dateien vor dem Ersetzen prüfen.
2. Benötigt werden `index.html`, `styles.css`, `app.js`, `data.js`, `data-en.js`, `i18n.js`, `sw.js`, `icon.svg` und `manifest.webmanifest`. `.nojekyll` ebenfalls hochladen, falls die Oberfläche versteckte Dateien anbietet. README, PRODUCT und DESIGN können mit hochgeladen werden.
3. Unter **Settings → Pages → Build and deployment** die Quelle **Deploy from a branch** auswählen, den verwendeten Branch (z. B. `main`) und **/(root)** speichern. Sollte Pages für das Konto/Repository nicht verfügbar sein, zunächst dessen Berechtigungen und Tarif prüfen.
4. Nach erfolgreicher Bereitstellung lautet die erwartete Adresse: `https://mhag-git.github.io/TravelPlan_India2026/`. Maßgeblich ist die URL, die GitHub unter Pages anzeigt.
5. Website auf jedem Reisegerät einmal mit Internet öffnen, „Offline bereit“ abwarten, bei Bedarf Privatdatei importieren und anschließend im Flugmodus testen.

**Nicht hochladen:** die Datei `Indienreise_2026_PRIVAT_NICHT_HOCHLADEN.json` im übergeordneten Reiseordner, Excel, PDFs, Buchungscodes, Ticketnummern, authentifizierte Links oder eigene Kopien davon. `.gitignore` schützt nur bei Git-Nutzung, nicht vor manuellem Hochladen im Browser.

## Lokal ansehen

`index.html` lässt sich direkt im Browser öffnen. Offline-Speicherung funktioniert erst über HTTPS oder localhost. Für eine vollständige lokale Vorschau optional aus diesem Ordner:

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Danach `http://127.0.0.1:8080/` öffnen. Zum Beenden im Terminal Strg+C drücken.

## Sprache wechseln

Im Kopfbereich unter **Sprache / Language** zwischen **Deutsch** und **English** umschalten. Standard ist Deutsch; die Auswahl wird auf diesem Gerät im Browser gespeichert und beim nächsten Öffnen wiederhergestellt. Ist der Browser-Speicher gesperrt, funktioniert der Wechsel für die aktuelle Sitzung mit sichtbarem Speicherhinweis.

Die Auswahl gilt für Navigation, Tagesplan, Route, Unterkünfte, Flüge, Ortsguides einschließlich Restaurant-, Shopping- und Fitnesstipps, Karte, Aufgaben, Quellen, Hinweise und Druckansicht. Datum und Wochentage verwenden deutsche bzw. britisch-englische Formate; Flugzeiten bleiben unverändert in der jeweiligen Flughafen-Zeitzone. Ausgewählter Tag, Ort, Kartenstation und Checklisten bleiben beim Wechsel erhalten. Beide Sprachen sind im Offline-Paket enthalten; es wird kein Übersetzungsdienst aufgerufen.

Importierte Privatdaten werden nicht übersetzt oder verändert. Namen, Buchungscodes, Ticketangaben und eigene Notizen bleiben exakt in der Originalsprache; nur die umgebende Bedienoberfläche wechselt.

## Privatdatei

Unter **Privatdaten** die separate JSON-Datei auswählen. Der Browser liest sie lokal, validiert das Format und speichert ausschließlich unterstützte Textfelder in `localStorage`. Es findet kein Upload statt. Import auf jedem Gerät separat durchführen. Die Speicherung ist unverschlüsselt und an Website-Adresse, Browserprofil und Gerät gebunden; Browserdaten können gelöscht oder verdrängt werden. Keine gemeinsam genutzten Geräte verwenden.

Private Daten sind nur im privaten Bereich sichtbar und werden in keiner Druckansicht ausgegeben. **Lokale Privatdaten löschen** entfernt den gespeicherten Import, nicht die Originaldatei. Originaltickets zusätzlich sicher offline mitführen. Keine automatische Synchronisierung, keine Wiederherstellung aus GitHub.

Die Privatdatei wurde am 05.12.2026 um die Bahnbuchung ergänzt. Nach Veröffentlichung der neuen Website auf jedem Gerät erneut importieren; ein bereits gespeicherter Kuwait-Rückflug wird bis dahin als storniert gekennzeichnet.

Dateiformat:

```json
{
  "schemaVersion": 1,
  "tripId": "india-2026",
  "travelers": [],
  "bookings": [
    {
      "journey": "outbound",
      "title": "Private Flugbuchung",
      "details": [["Buchungscode", "NUR LOKAL ERGÄNZEN"]]
    }
  ],
  "notes": []
}
```

Erlaubte `journey`-Werte: `outbound`, `goa-blr`, `blr-cok`, `return`. Keine Dokumentenanhänge, HTML oder zusätzlichen Felder erforderlich. Namen, Tickets, Sitze und Mahlzeiten stehen in der erzeugten Privatdatei. Zahlungs-/Kreditkartendaten und authentifizierte Hotellinks wurden bewusst nicht übernommen.

## Daten pflegen

- `data.js`: öffentliche Route, Unterkünfte, Kartenkoordinaten (`atlas`, ungefähr), Flüge, Tagesvorschläge, Aufgaben, Packliste und Quellen.
- `data-en.js`: englische Anzeigeinhalte, überwiegend über dieselben IDs bzw. Tagesdaten zugeordnet. Guide-Einträge und praktische Hinweise haben dieselbe Reihenfolge wie in `data.js`; beim Hinzufügen oder Umordnen beide Dateien anpassen. Technische Daten, Links, Flugnummern, Koordinaten und Karten-Suchziele stammen unverändert aus `data.js`.
- `i18n.js`: englische Oberflächentexte und Zusammenführung der Sprachdaten. Deutsche Texte sind die Schlüssel. Bei Änderungen an deutscher Bedienoberfläche auch die zugehörige Übersetzung anpassen; unveränderte Eigennamen benötigen keinen Eintrag.
- `app.js`: Darstellung, Sprachwahl, lokale Checklisten und Privatdatenimport.
- `styles.css`: responsive Gestaltung und ausschließlich öffentliche Druckansicht.
- Nach Inhaltsänderungen in `sw.js` die Versionskennung erhöhen (aktuell `india2026-v15`). Geänderte Dateien gemeinsam hochladen. Danach Website neu laden; gegebenenfalls **Offline-Stand aktualisieren** verwenden und ein zweites Mal laden, wenn ein neuer Stand angezeigt wird.

Die Restauranttipps stehen in `data.js` unter `guides` → `kochi` als Einträge mit „Restauranttipp“. Jede Kartensuche enthält die konkrete Filiale. Betreiberseiten und ergänzende Restaurantverzeichnisse stehen unter `sources`; Öffnungszeiten, Preise und Tischverfügbarkeit werden nicht als bestätigt übernommen.

Die Shoppingtipps stehen unter `guides` → `bengaluru`: Nuvrah (12, Kasturba Cross Road), Saundh (Shop No. 171, Commercial Street) und die vermutlich mit „Commercial Road“ gemeinte Commercial Street als Einkaufsgebiet. Adressen, Kartensuchen und Quellen sind hinterlegt; die Tipps bleiben optional und ändern keine Hochzeitstermine. Adressrecherche: 27.11.2026; Öffnung und Warenbestand vor Ort prüfen.

Die Fitnesstipps stehen in den Ortsguides für Goa, Bengaluru, Kochi, Munnar, Thekkady und Marari. CrossFit-/HYROX-Angebote und normale Fitnessstudio-Alternativen sind ausdrücklich unterschieden; die Angaben zu DNA und Combat Fitness Cult beruhen auf Beiträgen von 2025, die aktuelle Zugehörigkeit bzw. das aktuelle Angebot ist nicht bestätigt. Quellen und Kartensuchen sind hinterlegt. Recherche: 29.11.2026; Kurszeiten, Gasttraining, Ausstattung, Preise und Anfahrt vorab prüfen. Für Kainakary und die Bootnacht wurde kein CrossFit-/HYROX-Angebot verlässlich bestätigt.

Mall- und Quad-Recherche vom 14.12.2026: Der Marari-Guide unterscheidet das kleine City Centre Cherthala mit wenigen Bewertungen von der großen LuLu Mall in Kochi; beide stehen auch als Optionen am 29.12. im Tagesplan. Die LuLu Mall ist am 31.12. nur ein optionaler Zwischenstopp. Direkt in Thekkady/Kumily wurde keine sehr gut bewertete Quad-Safari bestätigt. Der Thekkady-Guide führt Perfect Tense Adventures in Vagamon als separaten Ausflug auf: Die Google-Bewertung gilt dem Park insgesamt; der Betreiberbeitrag zeigt eine ATV-Fahrt, belegt aber weder aktuelle Verfügbarkeit noch eine geführte Safari. Keine Buchung wurde geändert.

Märkte und Basare vom 20.12.2026: Der Alappuzha-Guide nennt das Mullakkal-Chirappu-Fest mit Straßenständen (ca. 16.–26.12.; Beginn durch Onmanorama belegt, Enddatum aus lokalen Ankündigungen), Kleidung an der Mullakkal Road, Koffer-/Taschenläden, Pulickattil Handicrafts sowie Fisch- und Stadtmarkt. Der Marari-Guide nennt den Mararikulam Market sowie Kleidung, Koffer und Lebensmittel in Cherthala. Bewertungen aus Google Maps mit Anzahl; mittelmäßig bewertete Fischmärkte in Cherthala bewusst nicht empfohlen.

Spas vom 20.12.2026: Alappuzha – Ayurgreenie Ayurvedic Wellness Village (4,9/1.002, Facial laut Betreiberseite) und Santhisukham (4,7/913); Marari – Amma Ayurveda Wellness Centre (4,8/663, Preise inkl. Facials online) und Nirvrthi Ayurgreenie (4,9/114, ca. ₹1.600/60 Min. laut Rezension). Vertrauenswürdigkeit über Bewertungsanzahl, Sternverteilung und sichtbare Rezensentenprofile eingeschätzt; sehr einheitliche Profile (z. B. Prana Pollethai, 96 % 5 Sterne ohne 2–3 Sterne) und Anbieter mit wenigen Bewertungen nicht aufgenommen.

Flugdaten enthalten den vollständigen Zeitpunkt einschließlich UTC-Offset und die jeweilige Flughafen-Zeitzone. **Keine Ortszeiten ohne Anpassung des Offsets ändern.** `scheduleSource` verweist bei den beiden Air-India-Segmenten auf den datumsspezifisch recherchierten öffentlichen Flugplan einschließlich Prüfdatum. Ohne dieses Feld gelten weiterhin die vorliegenden Buchungsunterlagen, nicht eine erneute Bestätigung. Neue Zeiten nur für das richtige Datum und die richtige Strecke übernehmen; anschließend Hinweise, Aufgaben, Umstiegszeiten und Tagesplan in beiden Sprachen anpassen. Öffentliche Flugpläne bestätigen keine individuelle Buchung.

Die Website lädt keine fremden Bilder, Schriftarten, Karten oder Analysedienste. Externe Quellen und Kartensuchen öffnen sich ausschließlich nach Klick in einem neuen Tab ohne Referrer. Der Service Worker speichert nur eine feste Liste öffentlicher Dateien. Er gilt nur für dieses Website-Unterverzeichnis.

## Datenstand und offene Angaben

Reise- und Buchungsdaten: Stand 18.10.2026. Quelle: lokal ausgewertete Excel und vier Flug-PDFs; Aufenthaltszeiträume und Buchungsstatus wurden von den Reisenden bestätigt. Alle Unterkünfte und Bodentransfers sind organisiert, deren Einzelheiten fehlen teils. Ergänzung vom 27.11.2026: empfohlene Restaurants in Kochi recherchiert und im Ortsguide ergänzt, einschließlich Fort Paragon, der drei Chef-Pillai-Restaurants, Paragon LuLu Mall, Salkara Athani, Arippa MG Road und Palaaram Kadavanthra. Andere Reisedaten wurden dabei nicht neu verifiziert.

### Flugplanrecherche vom 27.11.2026

Im [offiziellen Air-India-Flugplan](https://www.airindia.com/in/en/book/flight-schedule.html) für die konkreten Reisedaten nachgeschlagen und in beiden Sprachen, Tagesplan, Aufgaben und Druckansicht übernommen:

| Flug | Reisedatum | Aktueller öffentlicher Flugplan, Ortszeiten |
|---|---|---|
| AI 2028, FRA → BOM | 03.–04.12.2026 | 20:20 → 09:25 am Folgetag, Terminal 1 → 2; ersetzt die ungeklärten alten Ankunftsangaben |
| AI 2841, BOM → GOI | 04.12.2026 | 11:30 → 12:40 statt 12:45, Abflug Terminal 2; Goa-Ankunftsterminal nicht angegeben |

Mumbai: planmäßiger Aufenthalt 2 Std. 5 Min. in Terminal 2. Anschlussfreigabe, Einreise und Gepäckverfahren sowie die individuelle Buchung weiterhin mit Air India abgleichen; keine Aussage über garantierte Mindestumstiegszeit. Abholung in Goa auf den neuen Planstand abstimmen.

Die drei Lufthansa- und IndiGo-Segmente wurden recherchiert, aber **nicht erneut bestätigt**; ihre Buchungszeiten bleiben unverändert. Lufthansa zeigte den Status am Prüftag nur bis 02.12. IndiGo lieferte für GOI–BLR und BLR–COK keine verwertbaren Flugplanergebnisse (kein Streichungsnachweis). Drittanbieter widersprachen sich bzw. zeigten andere Tage; diese Zeiten wurden nicht übernommen. Kein automatischer Abruf oder Live-Status.

Offen: aktuelle individuelle Flugbuchungen, Freigepäckgrenzen der Hinreise, nicht genannte Terminals, Hotelbuchungsleistungen und Kontakte, Hausbootanbieter/Anleger sowie Abholzeiten. Guide-Vorschläge sind keine Buchungen und keine bestätigten Öffnungszeiten. Genaue Hoteladressen wurden nicht erfunden; Kartensuchen müssen mit den Gastgebern abgeglichen werden.

### Ersatz-Rückreise vom 01.01.2027

Die am 03.12.2026 lokal ausgewertete Ersatz-Reiseroute ersetzt die stornierte Verbindung über Kuwait: **AI 2638** Kochi Terminal 1 06:05 → Neu-Delhi Terminal 3 09:10 und **AI 2029** Neu-Delhi Terminal 3 12:55 → Frankfurt Terminal 1 18:45, jeweils Ortszeit. Umstieg 3 Std. 45 Min.; Gepäck laut Reiseroute durchgecheckt. Die Reiseroute empfiehlt, spätestens um 03:05 Uhr am Flughafen Kochi einzutreffen. Hoteltransfer auf die neue Zeit abstimmen. Freigepäck für beide Segmente: pro Person je ein persönlicher Gegenstand bis 3 kg, Handgepäck bis 7 kg und Aufgabegepäck bis 23 kg; Abmessungen siehe Flugkarten. Neue Reiseroute ist Buchungsstand, kein Live-Status.

Weiterreise laut Bahnticket: **ICE 1015**, Frankfurt Flughafen Fernbahnhof am 01.01. um 20:22 Uhr → Stuttgart Hbf 21:33 Uhr, 2. Klasse mit Reservierung; zuggebunden. Planmäßiger Abstand zur Flugankunft: 1 Std. 37 Min., kein garantierter Anschluss. Gleise und Fahrtstatus prüfen, für Gepäck und Weg zum Fernbahnhof Zeit einplanen; bei Flugverspätung Bedingungen mit DB und Airline klären. Buchungs- und Sitzplatzdaten stehen nur in der separaten Privatdatei.

### Rückflugprüfung vom 14.12.2026 / 20.12.2026

Die offizielle Air-India-Flugplan-/Statusseite war während der Prüfung nicht erreichbar. FlightStats zeigte für die verfügbaren Tage 11.–16.12. den gebuchten Plan für **AI 2638** (Kochi 06:05 → Delhi 09:10), aber für **AI 2029** Delhi 12:40 → Frankfurt 18:55 statt der in der individuellen Ersatz-Reiseroute angegebenen 12:55 → 18:45. Das ist eine mögliche Flugplanabweichung, **keine bestätigte Änderung für den 01.01.2027**: die FlightStats-Statusabfrage reicht nur drei Tage vor/nach dem Prüftag und der 01.01. war nicht abrufbar. Die gebuchten Zeiten bleiben daher unverändert, bis Air India oder Trip.com die individuelle Buchung bestätigt. Bitte AI 2029 direkt prüfen. Falls 18:55 am 01.01. gilt, sinkt der planmäßige Abstand zum gebuchten ICE 1015 auf 1 Std. 27 Min. (statt 1 Std. 37 Min.); auch dann besteht kein garantierter Anschluss.

Erneute Prüfung am 20.12.2026: unverändert. FlightStats führt AI 2638 für 17.–23.12. weiter mit 06:05 → 09:10 (am 20.12. pünktlich) und AI 2029 weiter mit 12:40 → 18:55. Der 01.01. liegt weiterhin außerhalb des Statusfensters; die Air-India-Statusseite war erneut nicht erreichbar. Gebuchte Zeiten bleiben unverändert.
