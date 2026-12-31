import { site } from "./site";

export const hats = [
  { color: "Skovgrøn", fill: "#0a3b10" },
  { color: "Råhvid", fill: "#f3e6cb" },
  { color: "Orange", fill: "#fe8d02" },
  { color: "Rust", fill: "#b4472b" },
  { color: "Fjordblå", fill: "#5b8796" },
  { color: "Lyng", fill: "#94648d" },
];

export const orderHref = (color?: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(color ? `Bestilling af saunahat: ${color}` : "Bestilling af saunahat")}`;
