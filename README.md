# JaDyDoCo – Demo Application

A modern showcase application for the custom lightweight JavaScript UI framework **JaDyDoCo**  
(JavaScript Dynamic DOM Constructor).

This demo demonstrates how complete user interfaces can be generated dynamically through recursive object-based DOM rendering.

The project intentionally avoids frameworks, build tools and dependencies to demonstrate the core philosophy of JaDyDoCo:

- direct DOM generation
- declarative UI structures
- recursive rendering
- lightweight architecture
- no Virtual DOM
- no dependencies

---

## About JaDyDoCo

JaDyDoCo was originally developed around 2016/17 as an experimental JavaScript rendering system and was later modernized into an ES6-based architecture.

Instead of writing HTML templates directly, interfaces are described using JavaScript objects.

Example:

```js
app.render({
  tagName: "section",
  class: "hero",
  children: [
    {
      tagName: "h1",
      text: "Hello JaDyDoCo",
    },
  ],
});
```

JaDyDoCo then recursively converts this structure into real DOM nodes.

---

# Features

- Recursive DOM rendering
- Declarative UI maps
- Dynamic attributes
- Event binding
- Dataset support
- Inline style support
- Async JSON/API rendering
- Lightweight runtime
- No dependencies
- No Virtual DOM

---

# Demo Overview

The demo application includes:

- Hero section
- Dynamic feature cards
- Procedural DOM generation
- Interactive buttons
- Live node statistics
- Remote JSON rendering
- Recursive nested UI structures
- Dynamic list rendering

The entire interface is generated through JavaScript maps.

---

# Live Demo

Explore the public JaDyDoCo ES6 demo application online:

👉 https://jadydoco-v2-es6-demo.vercel.app/

The demo showcases:

- recursive DOM rendering
- declarative UI maps
- procedural interface generation
- dynamic component structures
- remote JSON rendering
- event handling
- lightweight runtime architecture

The complete interface is generated dynamically using JaDyDoCo.

---

# Project Structure

```txt
jadydoco-demo/
│
├── index.html
├── README.md
│
├── css/
│   └── styles.css
│
├── data/
│   └── projects.json
│
├── js/
│   ├── JaDyDoCo.js
│   ├── main.js
│   │
│   ├── maps/
│   │   ├── hero.map.js
│   │   ├── features.map.js
│   │   ├── stats.map.js
│   │   ├── projects.map.js
│   │   └── footer.map.js
```

---

# Getting Started

## Option 1 — VS Code Live Server (recommended)

1. Install the VS Code extension:

- Live Server

2. Open the project folder in VS Code

3. Start Live Server

The demo will automatically open in your browser.

---

## Option 2 — Simple Local Server

Python:

```bash
python -m http.server
```

Then open:

```txt
http://localhost:8000
```

---

# Example Usage

## Mount Application

```js
import { createApp } from "./JaDyDoCo.js";

const app = createApp("#app");
```

---

## Render UI

```js
app.render({
  tagName: "button",
  class: "button",
  text: "Click me",
  events: {
    click: () => alert("Hello JaDyDoCo"),
  },
});
```

---

## Render Remote JSON

```js
app.renderRemote({
  url: "./data/projects.json",

  template: (data) => ({
    tagName: "section",

    children: data.map((project) => ({
      tagName: "article",
      class: "project-card",

      children: [
        {
          tagName: "h3",
          text: project.title,
        },
      ],
    })),
  }),
});
```

---

# Philosophy

JaDyDoCo intentionally focuses on simplicity and transparency.

The framework does not try to abstract browser behavior behind large rendering layers or hidden state systems.

Instead it embraces:

- direct DOM access
- understandable rendering
- lightweight architecture
- explicit UI structures

The goal is not to replace modern frameworks, but to explore an alternative rendering philosophy focused on procedural UI generation and recursive DOM composition.

---

# Technical Notes

This demo intentionally uses:

- Vanilla JavaScript
- ES6 Modules
- Native Browser APIs
- Recursive rendering
- Dynamic object-based UI generation

No bundler is required.

No transpiler is required.

No framework is required.

---

# Version

JaDyDoCo Framework Version:

```txt
2.0.0-alpha
```

Original Concept:

```txt
2016 / 2017
```

Modernized ES6 Rewrite:

```txt
2026
```

---

# Author

Thomas Badrow

---

# License

MIT License
