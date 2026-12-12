# Klangraum – deine persönliche Musik-PWA

Klangraum ist eine Musik-App für deine eigenen Audiodateien (MP3, M4A/AAC, FLAC, OGG, WAV).
Die Dateien werden nur auf deinem Gerät gespeichert (IndexedDB). Ein Server speichert nichts.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Die komplette App (HTML, CSS, JavaScript) |
| `manifest.webmanifest` | App-Name, Farben und Icons für die Installation |
| `sw.js` | Service Worker für den Offline-Betrieb |
| `icon.svg`, `icon-*.png`, `apple-touch-icon.png` | App-Icons |

Lade immer **alle Dateien zusammen** in denselben Ordner hoch.

## Kostenlos online stellen

Die App braucht **HTTPS**, sonst funktionieren Service Worker und Installation nicht. Beide Anbieter unten liefern HTTPS automatisch.

### Variante A: Netlify Drop (am einfachsten, ohne Konto in 1 Minute)
1. Öffne https://app.netlify.com/drop
2. Ziehe den ganzen Ordner `Musik aPP` in das Browserfenster.
3. Du bekommst sofort eine Adresse wie `https://xyz-123.netlify.app`.
   Ohne Konto wird die Seite nach 1 Stunde gelöscht. Mit einem kostenlosen Konto bleibt sie bestehen.

### Variante B: GitHub Pages
1. Lege auf https://github.com ein kostenloses Konto und ein neues **öffentliches** Repository an (z. B. `klangraum`).
2. Wähle „uploading an existing file“ und ziehe alle Dateien hinein. Klicke dann auf **Commit changes**.
3. Öffne **Settings → Pages**. Wähle unter „Branch“ `main` und `/ (root)` und klicke auf **Save**.
4. Nach etwa einer Minute ist die App unter `https://DEINNAME.github.io/klangraum/` erreichbar.

### Updates veröffentlichen
Wenn du `index.html` änderst, erhöhe in `sw.js` die Versionsnummer (`klangraum-v1` → `klangraum-v2`) und lade beide Dateien neu hoch.
Die neue Version ist auf dem Handy ab dem übernächsten Start aktiv.

## Auf dem Handy installieren

**iPhone/iPad (nur mit Safari):**
1. Öffne die Adresse in Safari.
2. Tippe auf **Teilen** (Quadrat mit Pfeil) → **Zum Home-Bildschirm** → **Hinzufügen**.
3. Starte die App ab jetzt immer über das Icon. Importiere die Musik in der installierten App, denn Safari und die installierte App haben getrennte Speicher.

**Android (Chrome):**
1. Öffne die Adresse in Chrome.
2. Tippe auf **⋮** → **App installieren** (oder **Zum Startbildschirm hinzufügen**).

## Gut zu wissen (vor allem iOS)
- **Speicher:** iOS gibt Web-Apps je nach freiem Speicher meist mehrere GB. Den aktuellen Verbrauch siehst du unter *Einstellungen → Speicher*.
  In einem normalen Safari-Tab kann iOS die Daten nach 7 Tagen ohne Nutzung löschen. Bei einer installierten App passiert das nicht.
- **Wiedergabe:** iOS spielt Audio erst nach einem Tippen ab. Die App schaltet das Audio beim ersten Tippen frei.
  Hintergrundwiedergabe und die Steuerung auf dem Sperrbildschirm funktionieren ab iOS 15.4 bzw. 16.
- **Formate:** iPhones spielen OGG/Opus oft nicht ab. Nimm dort am besten MP3, M4A oder FLAC.
- **Ordner-Import:** Auf dem iPhone geht das nicht. Wähle in der Dateien-App stattdessen mehrere Dateien aus („Auswählen“ → alle markieren).
- **Lautstärke-Normalisierung:** Funktioniert auf Android und am Desktop. Auf iOS ist sie technisch nicht möglich, ohne die Hintergrundwiedergabe zu stören.
- **Backup:** Das JSON-Backup enthält Playlists, Lieblingssongs und Statistiken, aber **keine Audiodateien**. Deine Musik-Originale solltest du also selbst aufbewahren.
