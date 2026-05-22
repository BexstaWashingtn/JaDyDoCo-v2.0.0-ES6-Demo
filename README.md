# JaDyDoCo Demo

Eine statische Präsentationsseite für **JaDyDoCo – JavaScript Dynamic DOM Constructor**.

## Start

Am einfachsten mit **VS Code Live Server** öffnen:

```txt
index.html → Rechtsklick → Open with Live Server
```

Warum ein lokaler Server?

Die Demo nutzt `renderRemote()` und lädt `data/projects.json` über `fetch()`. Das funktioniert im Browser sauber über einen lokalen Server, nicht zuverlässig direkt per `file://`.

## Was die Demo zeigt

- rekursives Rendering aus JavaScript-Maps
- Attribute, Klassen, Dataset und Inline Styles
- native Event Listener
- `replace()` für dynamische UI-Zustände
- `renderRemote()` für JSON → Template → DOM
- responsive UI ohne externe Abhängigkeiten

## Struktur

```txt
jadydoco-demo/
├─ index.html
├─ lib/
│  └─ JaDyDoCo.js
├─ data/
│  └─ projects.json
└─ src/
   ├─ main.js
   ├─ maps.js
   ├─ components.js
   ├─ state.js
   └─ styles.css
```
