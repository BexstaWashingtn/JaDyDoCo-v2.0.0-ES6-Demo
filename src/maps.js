import { button, featureCard, sectionHeadline, statCard } from "./components.js";
import { demoFeatures, state } from "./state.js";

const createStars = (count = 42) =>
  Array.from({ length: count }, (_, index) => ({
    tagName: "span",
    class: "star",
    attrs: {
      style: `left: ${(index * 37) % 100}%; top: ${(index * 61) % 100}%; width: ${2 + (index % 4)}px; height: ${2 + (index % 4)}px; animation-delay: ${(index % 9) * 0.35}s;`,
    },
  }));

export const appMap = ({ onResetDemo, onRenderAgain, onLoadRemote }) => ({
  tagName: "div",
  class: "page-shell",
  children: [
    {
      tagName: "div",
      class: "background-scene",
      attrs: { "aria-hidden": "true" },
      children: [
        { tagName: "div", class: "aurora aurora--one" },
        { tagName: "div", class: "aurora aurora--two" },
        { tagName: "div", class: "star-field", children: createStars(58) },
      ],
    },
    {
      tagName: "header",
      class: "site-header",
      children: [
        { tagName: "a", class: "logo", href: "#hero", text: "JaDyDoCo" },
        {
          tagName: "nav",
          class: "nav",
          attrs: { "aria-label": "Demo Navigation" },
          children: [
            { tagName: "a", href: "#features", text: "Features" },
            { tagName: "a", href: "#remote", text: "Remote Data" },
            { tagName: "a", href: "#playground", text: "Playground" },
          ],
        },
      ],
    },
    {
      tagName: "main",
      children: [
        {
          tagName: "section",
          id: "hero",
          class: "hero section",
          children: [
            {
              tagName: "div",
              class: "hero__content",
              children: [
                { tagName: "p", class: "eyebrow", text: "JavaScript Dynamic DOM Constructor" },
                { tagName: "h1", text: "Ein komplettes Interface aus JavaScript-Maps." },
                {
                  tagName: "p",
                  class: "hero__lead",
                  text:
                    "Diese Demo zeigt JaDyDoCo als kleines UI-System: rekursives Rendering, Attribute, Events, Styles, Daten und JSON-Templates.",
                },
                {
                  tagName: "div",
                  class: "hero__actions",
                  children: [
                    button({ text: "Demo neu rendern", variant: "primary", events: { click: onRenderAgain } }),
                    button({ text: "Remote Daten laden", variant: "ghost", events: { click: onLoadRemote } }),
                  ],
                },
              ],
            },
            {
              tagName: "aside",
              class: "hero-panel",
              attrs: { "aria-label": "Live Rendering Status" },
              children: [
                { tagName: "p", class: "panel-kicker", text: "Live output" },
                {
                  tagName: "div",
                  class: "stats-grid",
                  children: [
                    statCard({ value: state.renderedStars, label: "stars rendered", id: "starsCount" }),
                    statCard({ value: "0", label: "DOM nodes generated", id: "nodeCount" }),
                    statCard({ value: "active", label: "recursive render engine", id: "engineState" }),
                  ],
                },
                {
                  tagName: "pre",
                  class: "code-preview",
                  text: `app.render({\n  tagName: "section",\n  children: [...]\n});`,
                },
              ],
            },
          ],
        },
        {
          tagName: "section",
          id: "features",
          class: "section features-section",
          children: [
            sectionHeadline({
              eyebrow: "Was sichtbar werden soll",
              title: "Nicht nur Layout – sondern Rendering-Logik.",
              text:
                "Die Seite ist absichtlich so gebaut, dass man die Stärken und Grenzen eines kleinen DOM-Frameworks erkennt.",
            }),
            { tagName: "div", class: "feature-grid", children: demoFeatures.map(featureCard) },
          ],
        },
        {
          tagName: "section",
          id: "remote",
          class: "section remote-section",
          children: [
            sectionHeadline({
              eyebrow: "JSON/API Demo",
              title: "Daten werden erst auf Knopfdruck gerendert.",
              text:
                "Hier nutzt die Demo renderRemote(): fetch → JSON → Template → DOM. Mit VS Code Live Server funktioniert das direkt.",
            }),
            {
              tagName: "div",
              class: "remote-toolbar",
              children: [
                button({ text: "JSON-Projekte laden", variant: "primary", events: { click: onLoadRemote } }),
                { tagName: "span", id: "remoteStatus", class: "remote-status", text: "Noch keine Remote-Daten geladen." },
              ],
            },
            { tagName: "div", id: "remoteResults", class: "remote-grid" },
          ],
        },
        {
          tagName: "section",
          id: "playground",
          class: "section playground-section",
          children: [
            sectionHeadline({
              eyebrow: "Interaktion",
              title: "Ein kleiner Playground für State und Replace.",
              text:
                "Die Filterkarten werden per JaDyDoCo.replace() ausgetauscht. So wird sichtbar, wie sich dynamische UI-Zustände ohne Virtual DOM abbilden lassen.",
            }),
            {
              tagName: "div",
              class: "playground-layout",
              children: [
                {
                  tagName: "div",
                  class: "filter-panel",
                  children: [
                    { tagName: "h3", text: "Filter" },
                    {
                      tagName: "select",
                      id: "featureSelect",
                      class: "select",
                      attrs: { "aria-label": "Feature filtern" },
                      options: [
                        { value: "all", text: "Alle Features", selected: true },
                        { value: "render", text: "Rendering" },
                        { value: "events", text: "Events" },
                        { value: "remote", text: "Remote" },
                      ],
                      events: {
                        change: (event) => {
                          state.currentFilter = event.target.value;
                          window.dispatchEvent(new CustomEvent("jadydoco:filter-change"));
                        },
                      },
                    },
                    button({ text: "State zurücksetzen", variant: "ghost", events: { click: onResetDemo } }),
                  ],
                },
                { tagName: "div", id: "playgroundOutput", class: "playground-output" },
              ],
            },
          ],
        },
      ],
    },
    {
      tagName: "footer",
      class: "site-footer",
      children: [
        { tagName: "p", text: "Built with JaDyDoCo · No dependencies · No Virtual DOM" },
        { tagName: "a", href: "#hero", text: "Zurück nach oben" },
      ],
    },
  ],
});

export const remoteTemplate = (items) => ({
  tagName: "div",
  class: "remote-grid__inner",
  children: items.map((item) => ({
    tagName: "article",
    class: "remote-card",
    dataset: { status: item.status },
    children: [
      { tagName: "span", class: "tag", text: item.type },
      { tagName: "h3", text: item.title },
      { tagName: "p", text: item.description },
      { tagName: "small", text: `Status: ${item.status}` },
    ],
  })),
});

export const playgroundTemplate = () => {
  const entries = [
    { type: "render", title: "Render", text: "Objekt-Maps werden in DOM-Strukturen übersetzt." },
    { type: "events", title: "Events", text: "Event Handler liegen direkt in der Node-Beschreibung." },
    { type: "remote", title: "Remote", text: "JSON-Daten lassen sich über Templates rendern." },
  ];

  const filtered = state.currentFilter === "all" ? entries : entries.filter((entry) => entry.type === state.currentFilter);

  return {
    tagName: "div",
    class: "mini-card-grid",
    children: filtered.map((entry) => ({
      tagName: "article",
      class: "mini-card",
      children: [
        { tagName: "span", class: "tag", text: entry.type },
        { tagName: "h3", text: entry.title },
        { tagName: "p", text: entry.text },
      ],
    })),
  };
};
