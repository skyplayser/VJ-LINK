<p align="center">
  <img src="docs/images/logo.png" width="104" alt="VJ-Link-Logo">
</p>

<h1 align="center">VJ-Link</h1>

<p align="center">
  Live-Visuals, gesteuert von deinem Lichtpult.<br>
  162 Visuals, 50 Effekte, Szenen und Ausgänge – im Takt der Musik.
</p>

<p align="center">
  <a href="https://link-suite.de/vj-link/">Website</a> &nbsp;·&nbsp;
  <a href="https://link-suite.de/launcher/">Download</a> &nbsp;·&nbsp;
  <a href="#schnellstart">Schnellstart</a> &nbsp;·&nbsp;
  <a href="README.md">English</a> &nbsp;·&nbsp;
  <a href="https://link-suite.de/vj-link/wiki/">Wiki</a> &nbsp;·&nbsp;
  <a href="https://discord.gg/N6DMca4Bjk">Discord</a> &nbsp;·&nbsp;
  <a href="https://github.com/skyplayser/VJ-LINK/tree/main/source">Quellcode</a>
</p>

<p align="center">
  <img alt="Stand: Beta 0.1.20" src="https://img.shields.io/badge/Stand-Beta%200.1.20-FF5C93">
  <img alt="macOS und Windows, kostenlos" src="https://img.shields.io/badge/macOS%20%7C%20Windows-kostenlos-3DDC84">
  <img alt="Lizenz: EPL-2.0" src="https://img.shields.io/badge/Lizenz-EPL--2.0-60a5fa">
  <a href="https://github.com/skyplayser/VJ-LINK/releases"><img alt="Downloads" src="https://img.shields.io/github/downloads/skyplayser/VJ-LINK/total?label=Downloads&color=a78bfa"></a>
</p>

![VJ-Link mit acht Ebenen, Clip-Raster, Farbslots und Szenen](docs/images/de/visuals.png)

Auf den meisten Veranstaltungen hat niemand Zeit für einen zweiten Rechner voller VJ-Software. VJ-Link ist für den Lichtjockey
gebaut: Das Lichtpult schickt Szene, Farben, Helligkeit, Strobe und Blackout, und die Visuals folgen von selbst dem Tempo der
Musik. Es spielt auf beliebig vielen Bildschirmen, Beamern und LED-Wänden, mappt auf Wände und Kisten und läuft als
getimte Show mit Videos und Cues.

Alles läuft lokal. Kein Konto, keine Cloud, keine Telemetrie. Nach außen geht nur die Update-Prüfung (VJ-Link fragt beim Start
und danach höchstens einmal pro Stunde bei GitHub nach der neuesten Version; abschaltbar unter *Einstellungen → Update*) und eine
Fehlermeldung, wenn du eine schickst.

> [!WARNING]
> **Das ist die Beta 0.1.20.** Nach einem kompletten Testtag (Fehler, Arbeitsabläufe, Oberfläche und Sicherheitstest) ist sie
> deutlich robuster als die erste Alpha, aber große Teile haben noch keine echte Bühnentechnik gesehen. Probier sie bitte vor
> einer wichtigen Show aus, und sag uns, was dir auffällt: **Hilfe → Fehler melden** im Programm.

## Was du bekommst

- **162 Visuals in 16 Kategorien:** Minimal und Monochrom, 3D und Raum, Fraktale, Demoscene, Heilige Geometrie, Daten und
  Glitch, Op-Art, Organisch und Flüssig, Audio und Equalizer, Partikel, Retro und Synthwave, Geometrie und Tunnel, Licht und
  Raum, Uhr und Zeit (Uhrzeit, Countdown, Stoppuhr, Datum, BPM, Timecode) sowie 16 Laser-Looks für einen Beamer im Nebel. Für VJ-Link geschrieben, alle reagieren auf Beat oder Audio. Einige kleine
  Bausteine folgen veröffentlichten Code-Beispielen unter MIT-Lizenz – siehe „Shader credits“ in
  [THIRD_PARTY.md](https://github.com/skyplayser/VJ-LINK/blob/main/source/THIRD_PARTY.md).
- **50 Effekte** in einem Stapel mit bis zu sechs je Ebene: Feedback, Datamosh, Slit-Scan, VHS, Bloom, Kaleidoskop, Halbton,
  LCD, Pixel-Sort, Luma-Key, Farb-Strobe, Beat-Flip und viele mehr.
- **Bis zu acht Ebenen** mit Mischmodi, Deckkraft, Position, Größe und Drehung. Jede Ebene wählt ihren Antrieb: Audio, falls
  vorhanden, sonst Takt; nur Takt; nur Audio; oder statisch.
- **Farben vom Pult:** fünf Farbslots (A–E) über DMX, MIDI oder OSC. Eine Ebene nimmt einen Slot, mehrere, einen Verlauf oder
  einen Regenbogen.
- **Szenen** mit eigenem Übergang (Schnitt, Beats oder Sekunden, Überblenden oder über Schwarz) und automatischer Abfolge: weiter
  nach Takten, Sekunden oder beim Phrasenwechsel aus [LJ-Link](https://github.com/skyplayser/LJ-Link).
- **Das Pult führt:** Art-Net und sACN mit festem Pult-Profil (Kanalliste als CSV), dazu freies Mapping für Tastatur, MIDI, DMX
  und OSC wie in Daslight: Element anklicken, Fader bewegen. Vorlagen für Akai APC mini und Korg nanoKONTROL2, LED-Rückmeldung,
  Modulation mit LFOs oder Audio-Bändern.
- **Tempo von überall:** LJ-Link (wird automatisch gefunden, auch auf anderen Rechnern), Ableton Link (über Carabiner), OSC,
  MIDI-Clock oder Tap.
- **Ausgänge:** ein Fenster pro Bildschirm in jeder Auflösung, überall dasselbe Bild oder eine Leinwand über alle, ein
  Fenster-Ausgang, den OBS abgreifen kann, **NDI®**-Ausgang, eine Bildfläche je Ausgang in Pixeln (LED-Controller), Ausgabeprofile je Ort, Testbilder und **Projektionsmapping** mit Eckpunkten, Raster-Verzerrung
  (3×3, 5×5) und Masken.
- **SHOW:** ein Ablauf aus Video-, Bild-, Kamera-, Schwarz-, Szenen- und Timecode-Cues mit WEITER auf der Leertaste, dazu eine
  Timeline, auf der Szenen und Effekte (Strobe, Flash, Blinder, Blackout) wie im Schnittprogramm liegen. Timecode rein und raus
  über Art-Net und MIDI.
- **Kameras:** Webcam, Capture-Karte oder OBS Virtual Camera als Clip. Looks: Silhouette, Umriss, Dot-Matrix, ASCII, Raster,
  Wärmebild, Duoton und Masken, die die Visuals nur in der Person zeigen oder die Person ausschneiden. Die **Personen-Erkennung**
  läuft lokal (MediaPipe), ganz ohne Greenscreen.
- **Medien und Text:** Logos und Bilder mit automatischem Freistellen, Videos mit einem Loop im Takt und Text-Clips mit Schrift,
  Leuchten, Kontur und Kasten.
- **Aus LJ-Link:** Tempo, Beat-Phase, Phrasen und Trackwechsel, eine *Now-Playing*-Bauchbinde und die DJ-Waveform als Clips.
- **Neu in 0.1.12:** das **Partikel-Objekt**: 3D-Körper aus Tausenden Stäbchen, die auf den Beat oder den Bass explodieren und zurückschnellen, Drehung je Achse, fünf eingebaute Körper und eigene **OBJ/STL**-Modelle ([Wiki](https://link-suite.de/vj-link/wiki/particles/), braucht eine starke Grafikkarte); die Anordnung **Getrennt**, bei der jeder Ausgang sein eigenes Bild zeigt, z. B. zwei gleiche Bildschirme mit verschiedenen Visuals ([Wiki](https://link-suite.de/vj-link/wiki/outputs/#each-output-its-own-picture)); **Modulation mit Bereich** von–bis ([Wiki](https://link-suite.de/vj-link/wiki/modulation/#range)); und *Neues Projekt* **mit Start-Aufbau oder leer**.
- **Neu in 0.1.20:** **Jede Grafik hat eigene Lage, Animation und Freistellen**: Ein Logo drehen dreht nicht mehr die anderen Grafiken derselben Ebene ([Issue #1](https://github.com/skyplayser/VJ-LINK/issues/1)); ältere Projekte sehen aus wie vorher. **NDI**: Text-Clips, Logos und Now Playing, die es schon vor dem Start des NDI-Ausgangs gab, sind jetzt auch im NDI-Bild.
- **Neu in 0.1.19:** **Diagnose für den Hilfe-Assistenten der Link-Suite**: VJ-Link hält eine kleine Statusdatei aktuell (Ausgänge, Anordnung, Takt, Bildrate, Show, Timecode, Netz, Prüfungen und die letzten Fehler – nur Zahlen und feste Wörter, keine Namen, Pfade oder Dateinamen). Link-Suite schickt sie nur mit, wenn du im Hilfe-Assistenten *Diagnose mitschicken* ankreuzt; ab Werk ist das aus.
- **Neu in 0.1.18:** **MOV-Dateien jeder Art**, auch **transparente**: ProRes 4444, Animation und PNG-MOV werden beim Import in WebM mit Alpha umgewandelt, damit Logos über den Visuals liegen, in Ebenen und in der SHOW ([Wiki](https://link-suite.de/vj-link/wiki/media/#transparent-videos)). **Projektionsmapping**: Masken als **Kreis, Portal**, Rechteck, abgerundet, Dreieck, Sechseck oder Stern, mit vier Ecken für die Perspektive – nur innen zeigen, um nur ein Portal oder einen Kreis anzustrahlen ([Wiki](https://link-suite.de/vj-link/wiki/mapping-projection/)).
- **Neu in 0.1.17:** **Timecode wie in QLab**: einen *+ Timecode*-Cue *mit vorigem* unter ein Video setzen, dann startet der Timecode mit dem Video und hält an seinem Ende an; oder jedem Cue ein *Timecode ab* geben. VJ-Link ist **Timecode-Master** und sendet über Art-Net, MIDI (MTC) und jetzt auch **LTC über einen Audio-Ausgang** (Ausgang, Kanal, Pegel) ([Wiki](https://link-suite.de/vj-link/wiki/timecode/)).
- **Neu in 0.1.16:** die **Handy-Fernsteuerung** mit vier Reitern: **Start** (Live-Bild, Blackout, Master, Szene, WEITER, Tempo, Testbild, Bildschirm wach halten), **Szenen** (alle Szenen, Blende, Übergang), **Ebenen** (Mixer mit der Deckkraft jeder Ebene, Clips, Mischmodus, Text-Clips ändern, Uhr-Clips, Farben) und **Show** (WEITER, Zurück, Alles stoppen, Ablauf); sie lässt sich wie eine App auf den Home-Bildschirm legen ([Wiki](https://link-suite.de/vj-link/wiki/phone-remote/)). **Behoben:** In der Galerie zeigt die Ziel-Ebene die Namen der Ebenen, und die Vorschaubilder der Partikel-Objekte zeigen den richtigen Körper.
- **Neu in 0.1.15:** ein **Vorschau-Fenster** für einen zweiten Bildschirm mit Ebenen-Vorschau und Live-Bild ([Wiki](https://link-suite.de/vj-link/wiki/outputs/#preview-window)); **Uhr- und Zeit-Clips**: Uhrzeit, Countdown bis Uhrzeit oder mit Dauer, Stoppuhr, Datum, BPM und Timecode ([Wiki](https://link-suite.de/vj-link/wiki/media/#clock-and-time)); ein SHOW-Cue kann **zu einer Uhrzeit starten** ([Wiki](https://link-suite.de/vj-link/wiki/show/#start-at-a-time)); **ShowPaket exportieren** mit dem Namen der Show, und **.vjlink-Dateien öffnen per Doppelklick** ([Wiki](https://link-suite.de/vj-link/wiki/projects/#show-package)); Partikel-Objekte als **echter 3D-Körper** mit den Effekten Partikel, **Verwehen**, Schmelzen, Jelly, Auflösen, Verdrehen und Zersplittern (einzelne Teile fliegen für sich) ([Wiki](https://link-suite.de/vj-link/wiki/particles/#effects)); bis zu **20 Ebenen**; mit LJ-Link sitzen **Takt 1 und alle 2/4 Takte auf der Eins und der Phrase**.
- **Behoben in 0.1.15:** Der NDI-Ausgang sendet unter Windows mit Bildschirm-Skalierung (z. B. 125 %) wieder; vorher waren Empfänger verbunden, bekamen aber 0 Bilder/s.
- **Neu in 0.1.14:** **Einstellungen → NDI** zeigt die Version der NDI-Laufzeit, lässt die **Netzwerkkarte** wählen, über die NDI sendet, und zeigt jeden NDI-Ausgang mit Empfängern und Datenrate ([Wiki](https://link-suite.de/vj-link/wiki/ndi/#ndi-settings)); eine **Netzwerkkarte für Art-Net und sACN**, damit ein anderes Pult im WLAN nicht stört ([Wiki](https://link-suite.de/vj-link/wiki/connections/#network-adapter)).
- **Behoben in 0.1.14:** Punkte und Kanten des Partikel-Objekts decken voll, auch über anderen Ebenen, und helle Glanzlichter fressen nicht mehr weiß aus. Seit 0.1.13 bleibt die Liste in *+ Clips* beim Antippen eines Clips an ihrer Stelle.
- **Neu in 0.1.10:** **NDI®-Ausgang** (bis zu vier Quellen mit eigenem Namen, freier Größe und Bildrate; [Wiki](https://link-suite.de/vj-link/wiki/ndi/)),
  **Bildfläche, Gerät und Ausgabeprofile** je Ausgang, z. B. eine LED-Wand, die nur 280 × 112 Pixel eines 1280 × 1024-Controllersignals nutzt,
  Strobe und Blinder je Gerät ([Wiki](https://link-suite.de/vj-link/wiki/output-area/)), eine **Handy-Fernsteuerung** im lokalen WLAN mit QR-Kopplung
  ([Wiki](https://link-suite.de/vj-link/wiki/phone-remote/)), ein **Showpaket für USB** und Clips im Raster verschieben. *Community-Funktion! Danke an Fabi!*
- **Startanimation und Link-Suite (neu in 0.1.9):** die kurze Animation, die alle Programme der [Link-Suite](https://link-suite.de/launcher/) teilen, höchstens 2,5 s, jede Taste überspringt sie. Fehlt der Launcher, zeigt der Startbildschirm eine kleine Karte *Link-Suite laden*. [Wiki](https://link-suite.de/vj-link/wiki/projects/#start-animation)
- **Suite-Chat (Alpha, neu in 0.1.8):** ein Chatraum mit LJ Link und [LJL Link](https://github.com/skyplayser/LJL-Link) (den DJs) im selben Netzwerk, ohne Server. Ein
  **EMERGENCY**-Knopf zeigt bei allen anderen sofort ein Popup mit gelb blinkendem Rand. Nur im Bedienfenster, nie auf den
  Ausgängen; abschaltbar unter *Einstellungen → Suite-Chat*. [Protokoll](https://github.com/skyplayser/LJ-Link/blob/main/docs/suite-chat.md).
  Getestet auf einem Mac mit LJ Link, LJL Link und VJ-Link; noch nicht zwischen zwei Rechnern, nicht unter Windows, nicht im Club.
  EMERGENCY ist ein Hinweis-Popup fürs Team, keine Alarm- oder Sicherheitsanlage. Es ist eine Alpha, kann ausfallen oder verspätet ankommen, und jeder im selben Netzwerk kann es auslösen. Es ersetzt keine Durchsagen, Funkgeräte oder das Sicherheitskonzept der Veranstaltung.
- **Leicht zu starten:** ein Startbildschirm, eine **Demo-Show**, die von selbst läuft, eine Galerie mit Live-Vorschau für jedes
  Visual und jeden Effekt, ein Sperrmodus für die Show, Projektdateien (`.vjlink`) mit ihren Medien, Updates von GitHub und
  **Deutsch und Englisch**.

<table>
  <tr>
    <td width="50%"><img src="docs/images/de/show.png" alt="SHOW-Tab mit Ablauf und Timeline"><br><sub><b>SHOW.</b> Ablauf mit WEITER und einer Timeline für Szenen und Effekte.</sub></td>
    <td width="50%"><img src="docs/images/de/gallery.png" alt="Galerie mit allen 162 Visuals"><br><sub><b>Galerie.</b> 162 Visuals und 50 Effekte mit Live-Vorschau.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/de/mapping.png" alt="MIDI-Mapping"><br><sub><b>Mapping.</b> Element anklicken, Fader am Controller bewegen.</sub></td>
    <td><img src="docs/images/de/visuals-drop.png" alt="Szene Drop mit Lasern"><br><sub><b>Szene „Drop“</b> aus der Demo: Tunnel, Dreiecke, Laser und Strobe-Raster.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/images/de/output.png" alt="Tab Ausgabe"><br><sub><b>Ausgänge.</b> Bildschirme, Leinwand, Projektionsmapping und Testbilder.</sub></td>
    <td><img src="docs/images/de/report.png" alt="Fehler melden"><br><sub><b>Fehler melden</b> mit Diagnosedaten, die du vor dem Senden siehst.</sub></td>
  </tr>
</table>

## Mehrere Bildschirme und Projektionsmapping – kinderleicht

Kein Pixel-Rechnen, keine Konfigurationsdateien. Unter **AUSGABE** öffnest du jeden Beamer und jede LED-Wand mit einem Klick,
wählst **Leinwand** und ziehst die Bildschirme dorthin, wo sie hängen: Visuals und Videos laufen nahtlos über alle. Beim
**Projektionsmapping** legst du Leinwände auf das Beamerbild und ziehst ihre Ecken auf die Kanten von Wand, Kiste oder Säule –
live auf dem Beamer. Runde Flächen biegst du mit einem Raster 3×3 oder 5×5, Masken schwärzen Türen und Personen.

<table>
  <tr>
    <td width="50%"><img src="docs/images/de/outputs-canvas.png" alt="Drei Bildschirme als eine Leinwand"><br><sub><b>Leinwand.</b> Bildschirme an ihren Platz ziehen, die Kanten rasten ein.</sub></td>
    <td width="50%"><img src="docs/images/de/outputs-mapping.png" alt="Projektionsmapping-Editor"><br><sub><b>Projektionsmapping.</b> Eine Kiste, eine Säule mit Raster-Verzerrung und eine Tür-Maske.</sub></td>
  </tr>
</table>

## Installieren

> **Neu: Installieren und Aktualisieren über den [Link-Suite Launcher](https://link-suite.de/launcher/).** Launcher laden ([macOS Apple-Chip](https://github.com/skyplayser/Link-Suite/releases/latest/download/Link-Suite-macos-arm64.dmg) · [macOS Intel](https://github.com/skyplayser/Link-Suite/releases/latest/download/Link-Suite-macos-intel.dmg) · [Windows](https://github.com/skyplayser/Link-Suite/releases/latest/download/Link-Suite-windows.exe)), öffnen und bei VJ-Link auf *Installieren* klicken. Der Launcher lädt VJ-Link direkt aus den Releases dieses Repos, prüft die Datei und hält VJ-Link und alle anderen Programme der Link-Suite aktuell. Die einzelnen Installer von VJ-Link bleiben in den Releases dieses Repos.

Lade den Link-Suite Launcher für deinen Rechner und installiere VJ-Link darüber.

| System | Datei |
|---|---|
| macOS, Apple-Chip (M1 und neuer) | [`Link-Suite-macos-arm64.dmg`](https://github.com/skyplayser/Link-Suite/releases/latest/download/Link-Suite-macos-arm64.dmg) |
| macOS, Intel | [`Link-Suite-macos-intel.dmg`](https://github.com/skyplayser/Link-Suite/releases/latest/download/Link-Suite-macos-intel.dmg) |
| Windows 10 / 11, 64 Bit | [`Link-Suite-windows.exe`](https://github.com/skyplayser/Link-Suite/releases/latest/download/Link-Suite-windows.exe) |

Der Launcher ist noch nicht signiert. Deshalb warnen beide Systeme einmal bei seinem ersten Start:

- **macOS** („Link-Suite“ nicht geöffnet): Link-Suite in *Programme* ziehen und einmal starten, auf *Fertig* klicken. *Systemeinstellungen
  → Datenschutz & Sicherheit* öffnen, nach unten scrollen, bei Link-Suite auf **Dennoch öffnen** klicken, mit Passwort bestätigen,
  dann *Öffnen*. Kamera, Mikrofon und lokales Netzwerk erlauben, wenn macOS fragt und du sie brauchst. Im Terminal geht auch:
  `xattr -dr com.apple.quarantine "/Applications/Link-Suite.app"`. Das schaltet die Download-Prüfung von macOS für diese App ab;
  nutze es nur für eine Kopie, die du von dieser GitHub-Seite oder der offiziellen Website geladen hast.
- **Windows** („Der Computer wurde durch Windows geschützt“): auf **Weitere Informationen**, dann auf **Trotzdem ausführen**
  klicken. Fragt die Firewall, *Private Netzwerke* anhaken und zulassen – sonst erreichen Art-Net, sACN, OSC und LJ-Link
  VJ-Link nicht.

VJ-Link braucht eine Grafikkarte mit WebGL 2. Die hat fast jeder Rechner der letzten zehn Jahre.

## Schnellstart

1. VJ-Link starten und im Startbildschirm auf **Demo öffnen** klicken. Die 14 Szenen laufen von selbst.
2. **AUSGABE** öffnen, den Beamer oder die LED-Wand wählen und als Ausgang öffnen.
3. Unter **VERBINDEN** prüfen, ob das Pult ankommt: Art-Net- oder sACN-Universe und Startadresse einstellen. Die Kanalliste als
   CSV speichern und VJ-Link wie ein Gerät patchen.
4. Oder **MAPPING → MIDI** anklicken, einen Fader auf dem Bildschirm anklicken und einen am Controller bewegen.
5. Läuft LJ-Link im selben Netz? Dann findet VJ-Link es von selbst und folgt dem Tempo des DJs.

Das Programm startet in der Sprache deines Systems; im Startbildschirm schaltest du zwischen Deutsch und Englisch um. Das
[Wiki](https://link-suite.de/vj-link/wiki/) geht jeden Bildschirm durch.

## Lichtpult

VJ-Link nimmt Art-Net oder sACN auf einem Universe an. Das feste Profil *Standard* hat 91 Kanäle: Master, Strobe, Szene, Blende,
Tempo-Faktor, Effekt-Intensität, Auto und Blackout; die fünf Farbslots mit Dimmer und RGB; für die Ebenen 1–4 Deckkraft,
Clip-Bank (vorerst immer 1), Clip (Visual 1–150 aus dem Katalog), Farbquelle, Geschwindigkeit, drei Effekte, Strobe und Mischmodus; Strobe-Intensität und -Modus; und auf den
Kanälen 71–91 die Bilder des Projektionsmappings. Alles andere (Ebenen 5–8, jeder weitere Regler) lässt sich frei zuweisen. Es wirken nur Kanäle, die
sich ändern – Maus, MIDI und Pult arbeiten also nebeneinander. Eigene Logos, Videos und Text-Clips legst du über freie
DMX-Zuweisung (MAPPING → DMX) auf eine Ebene.

| Pult | Weg | Stand |
|---|---|---|
| grandMA2, grandMA3, onPC | Art-Net oder sACN, die CSV-Kanalliste als Gerät patchen | gebaut, noch nicht am echten Pult probiert |
| Daslight, andere DMX-Software | Art-Net oder sACN | gebaut, noch nicht probiert |
| Jedes Pult und jeder Controller mit MIDI | MIDI-Mapping (Noten und CCs) | in der App getestet |
| Jedes Programm mit OSC | Port 8000, `/vjlink/…`, jedes Element als `/vjlink/ctl/<id>` | in der App getestet |
| Timecode | Art-Net- und MIDI-Timecode, rein und raus, 24/25/29,97 DF/30 fps | gebaut, noch nicht mit einem Pult probiert |

## Kompatibilität

| Teil | Stand |
|---|---|
| macOS, Apple-Chip | getestet |
| macOS, Intel | gebaut, nicht getestet |
| Windows 10 / 11 | gebaut, nicht getestet |
| [LJ-Link](https://github.com/skyplayser/LJ-Link) 1.7.7 | getestet: automatisch gefunden, Tempo, Now Playing |
| Akai LPD8 mk2 | als MIDI-Eingang erkannt |
| Akai APC mini mk2, APC mini, Korg nanoKONTROL2 | Vorlagen nach Handbuch, nicht an den Geräten getestet |
| Webcam (UVC), OBS Virtual Camera | getestet, Personen-Erkennung mit einer Person getestet |
| Ableton Link | über [Carabiner](https://github.com/Deep-Symmetry/carabiner) auf Port 17000, noch nicht probiert |
| Beamer im Nebel (Laser-Looks) | noch nicht probiert |

Sag uns bitte, was du getestet hast: **Hilfe → Fehler melden** oder auf [Discord](https://discord.gg/N6DMca4Bjk).

## Roadmap

| Ziel | Stand |
|---|---|
| Visuals, Effekte, Ebenen, Szenen, SHOW, Timeline | fertig (Beta) |
| Art-Net, sACN, MIDI, OSC, Tastatur-Mapping | fertig, Tests an echten Pulten fehlen |
| Projektionsmapping, Leinwand, Fenster-Ausgang | fertig (Beta) |
| Personen-Erkennung für Kamera-Looks | fertig (Beta) |
| NDI®-Ausgang, Bildfläche je Ausgang, Ausgabeprofile | fertig (Beta) |
| Natives Syphon und Spout | geplant (bis dahin: Fenster-Ausgang und Bildschirmaufnahme) |
| Pult-Profile als GDTF und grandMA2-XML | geplant |
| Handy-Fernsteuerung im Browser | fertig (Beta) |
| Tempo-Erkennung aus Audio | geplant |
| Signierte Installer | geplant |

## Gut zu wissen

- **Ableton Link** braucht Carabiner als eigenes Programm (das Link-SDK steht unter GPL, deshalb ist es nicht in VJ-Link).
- **Videos:** MP4 mit H.264 und WebM laufen überall. Videos kommen in die Bibliothek von VJ-Link und werden beim Speichern in
  einem Ordner „*Name* Medien“ neben der Projektdatei abgelegt.
- **Kamera-Looks** mit Personen-Erkennung klappen am besten mit einer oder wenigen Personen im Bild. Kleine Personen weit weg auf
  einer großen Bühne werden schlechter erkannt.
- **Projektionsmapping** braucht einen Ausgang je Beamer. Ein Fenster-Ausgang kann einen ersetzen, etwa zum Abgreifen in OBS.
- **Updates** brauchen Internet. Ohne läuft alles wie gewohnt, die Prüfung meldet nur, dass GitHub nicht erreichbar ist. Vor der
  Installation vergleicht VJ-Link den Download mit der SHA-256-Prüfsumme, die GitHub dazu veröffentlicht, und bricht ab, wenn sie
  nicht passt.
- **Netzwerk:** Art-Net, sACN, OSC und der LJ-Link-Eingang haben keine Anmeldung – das ist Branchenstandard. Trenne Show-Netz und
  Gäste-WLAN und erlaube VJ-Link in der Firewall nur für das private Show-Netz.
- **Suite-Chat:** Auch er hat keine Anmeldung, ist unverschlüsselt und ab Werk an. Jeder im selben Netzwerk – mit einem
  Suite-Programm oder einem beliebigen Netzwerkwerkzeug – kann mitlesen, schreiben und Notfall-Popups im Bedienfenster auslösen
  (höchstens 3 je Programm in 60 Sekunden, höchstens 20 offen; auf den Ausgängen erscheint nie etwas). Ausschalten unter
  *Einstellungen → Suite-Chat*; dann sendet und liest VJ-Link keine Chat-Nachrichten. Netzwerke, die Multicast sperren
  (Gäste-WLAN mit Client-Isolation), haben keinen Chat. Die Texte liegen nur im Arbeitsspeicher, nie in einer Datei oder einem
  Fehlerbericht, aber die anderen Programme im Raum behalten deine Nachrichten und geben die letzten 20 an Neue weiter; Name und
  Position stehen in `chat.json`. Mehr in der [Datenschutzerklärung](https://link-suite.de/datenschutz/).
  EMERGENCY ist ein Hinweis-Popup fürs Team, keine Alarm- oder Sicherheitsanlage. Es ist eine Alpha, kann ausfallen oder verspätet ankommen, und jeder im selben Netzwerk kann es auslösen. Es ersetzt keine Durchsagen, Funkgeräte oder das Sicherheitskonzept der Veranstaltung.
- **Titel und Cover öffentlich zeigen:** Wenn du Titel, Interpret oder Cover auf Leinwände oder Bildschirme bringst, die das
  Publikum sieht (z. B. mit dem Clip „Now Playing“), brauchst du dafür unter Umständen die Erlaubnis der Rechteinhaber oder des
  Veranstalters. Mit dem Privatsphäre-Modus von LJ-Link bleiben Titel und Cover verborgen.

## Sicherheit im Live-Betrieb

Schnelle Blitze, Strobe und starke Farbwechsel können bei Menschen mit fotosensitiver Epilepsie Anfälle auslösen. Halte die
Blitzfrequenz niedrig (höchstens drei Blitze pro Sekunde), kündige Strobe-Effekte an, wenn der Veranstalter das verlangt, und
beachte die Regeln des Veranstaltungsorts. Richte helle Projektorstrahlen im Nebel nicht in Augenhöhe auf das Publikum. Software
kann ausfallen: Halte für die Show einen Plan B bereit.

VJ-Link zeigt diesen Hinweis vor dem ersten Ausgang und begrenzt Strobe, Strobe White, Ebenen-Strobe, Farb-Strobe und
Beat-Invert auf drei Blitze pro Sekunde (*Sichere Blitze*, Standard an, *Einstellungen → Sicherheit*). Neben den Strobe-Fadern
siehst du immer, ob sie an sind und wann sie den Strobe bremsen.

## Probleme?

Nutze **Fehler melden** im Programm (Hilfe-Menü, Einstellungen oder Startbildschirm): Beschreib, was passiert, und lass
*Diagnosedaten anhängen* angehakt. Die Diagnosedaten enthalten Version, System, Grafikkarte, angeschlossene Geräte, den Zustand
der Verbindungen und die letzten Fehlermeldungen – keine Dateinamen, keine Texte, keine Titel, keine Passwörter – und du siehst
sie vor dem Senden. Schick sie per E-Mail (dein Mailprogramm öffnet eine Mail an fehlermelden@nextphilm.de) oder als
GitHub-Issue.

## Probier auch: LJ-Link

<a href="https://github.com/skyplayser/LJ-Link"><img src="https://raw.githubusercontent.com/skyplayser/LJ-Link/main/docs/images/logo.png" width="56" align="left" alt="LJ-Link-Logo"></a>

**[LJ-Link](https://github.com/skyplayser/LJ-Link)** zeigt dem Lichtjockey, was der DJ spielt: jedes Deck, jede Waveform, jeden
Cue und das BPM von Pioneer- und Denon-Geräten, und schickt das Tempo an grandMA, Daslight und mehr. Zusammen mit VJ-Link folgen
die Visuals dem Beat des DJs, wechseln beim Phrasenwechsel die Szene und zeigen, was gerade läuft. Kostenlos für macOS und
Windows.

<br clear="left">

## Danksagung und Hinweise

Die Personen-Erkennung nutzt [MediaPipe](https://github.com/google-ai-edge/mediapipe) (Apache-2.0). Gebaut mit Electron. Ableton
Link läuft über [Carabiner](https://github.com/Deep-Symmetry/carabiner) von Deep Symmetry, das als eigenes Programm läuft.
Schriftzug im Logo: [Inter](https://github.com/rsms/inter) (SIL Open Font License). Das Programm liefert alle Lizenztexte in
`THIRD_PARTY_LICENSES.txt` mit (*Hilfe → Lizenzen und Hinweise*).

Art-Net™ Designed by and Copyright Artistic Licence Holdings Ltd

VJ-Link ist ein unabhängiges Projekt und kein offizielles Produkt der genannten Hersteller; es wird von ihnen weder unterstützt
noch geprüft. Alle genannten Produktnamen und Marken gehören ihren jeweiligen Inhabern und werden nur genannt, um die
Kompatibilität zu beschreiben. Ableton und Link sind Marken der Ableton AG. NDI® ist eine eingetragene Marke der Vizrt NDI AB;
VJ-Link ist kein Produkt von NDI und liefert keine NDI-Dateien mit (die NDI-Laufzeit installiert der Nutzer, siehe [NDI-Ausgang](https://link-suite.de/vj-link/wiki/ndi/)).

## Lizenz

© 2026 Philipp Spruck / NEXTPHILM. VJ-Link steht unter der [Eclipse Public License 2.0](LICENSE) und wird ohne jede
Gewährleistung bereitgestellt. Der Quellcode jeder offiziellen Version liegt in diesem Repository unter [source/](source/),
neben den Veröffentlichungen, der Website und der Dokumentation. Die Lizenzen der verwendeten Bausteine stehen in
[source/THIRD_PARTY.md](source/THIRD_PARTY.md).

<br>

<p align="center">
  <sub>Idee SKYPLAYSER/NEXTPHILM<br>
  Prompted with ❤️ made by Claude<br>
  <a href="https://link-suite.de/impressum/">Impressum</a> ·
  <a href="https://link-suite.de/datenschutz/">Datenschutz</a></sub>
</p>
