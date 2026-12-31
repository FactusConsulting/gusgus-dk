import { site } from "./site";
import purple from "../assets/hatte/lilla-orange.jpg";
import teal from "../assets/hatte/blaagroen-gul.jpg";
import red from "../assets/hatte/roed-blaa.jpg";

// Farveprøverne er nærbilleder af ulden på de rigtige hatte
export const hats = [
  { color: "Lilla og orange", wool: purple },
  { color: "Blågrøn og gul", wool: teal },
  { color: "Rød og blå", wool: red },
];

export const orderHref = (color?: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(color ? `Bestilling af saunahat: ${color}` : "Bestilling af saunahat")}`;
