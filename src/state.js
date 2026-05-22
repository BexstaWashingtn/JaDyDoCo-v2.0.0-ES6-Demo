export const state = {
  activeView: "overview",
  renderedStars: 127,
  generatedNodes: 0,
  currentFilter: "all",
};

export const demoFeatures = [
  {
    label: "Recursive Render Engine",
    text: "Verschachtelte Children werden rekursiv in echte DOM-Knoten übersetzt.",
  },
  {
    label: "Map-based UI",
    text: "Layouts bleiben als lesbare JavaScript-Objekte formulierbar.",
  },
  {
    label: "Native Events",
    text: "Interaktionen werden ohne Framework-Overhead direkt als Event Listener gebunden.",
  },
  {
    label: "Remote Rendering",
    text: "JSON-Daten können geladen und über Templates in UI-Strukturen verwandelt werden.",
  },
];
