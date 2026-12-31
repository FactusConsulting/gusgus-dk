import { site } from "./site";
import purple from "../assets/hatte/lilla-orange.jpg";
import teal from "../assets/hatte/blaagroen-gul.jpg";
import red from "../assets/hatte/roed-blaa.jpg";

// Produktbilleder på hvid baggrund. Farveknapperne viser et udsnit af samme billede
export const hats = [
  { color: "Lilla og orange", photo: purple },
  { color: "Blågrøn og gul", photo: teal },
  { color: "Rød og blå", photo: red },
];

export const orderHref = (color?: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(color ? `Bestilling af saunahat: ${color}` : "Bestilling af saunahat")}`;
