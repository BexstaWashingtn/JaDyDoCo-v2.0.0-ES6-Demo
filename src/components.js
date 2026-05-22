export const button = ({ text, variant = "ghost", events = {}, attrs = {} }) => ({
  tagName: "button",
  class: ["button", `button--${variant}`],
  type: "button",
  text,
  events,
  attrs,
});

export const statCard = ({ value, label, id }) => ({
  tagName: "article",
  class: "stat-card",
  children: [
    { tagName: "strong", id, text: value },
    { tagName: "span", text: label },
  ],
});

export const sectionHeadline = ({ eyebrow, title, text }) => ({
  tagName: "header",
  class: "section-headline",
  children: [
    { tagName: "p", class: "eyebrow", text: eyebrow },
    { tagName: "h2", text: title },
    { tagName: "p", text },
  ],
});

export const featureCard = ({ label, text }, index) => ({
  tagName: "article",
  class: "feature-card",
  dataset: { index },
  children: [
    { tagName: "span", class: "feature-card__number", text: String(index + 1).padStart(2, "0") },
    { tagName: "h3", text: label },
    { tagName: "p", text },
  ],
});
