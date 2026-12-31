import { site } from "./site";
import purple from "../assets/hatte/lilla-orange.jpg";
import teal from "../assets/hatte/blaagroen-gul.jpg";
import red from "../assets/hatte/roed-blaa.jpg";
import purpleYarn from "../assets/garn/lilla-orange.webp";
import tealYarn from "../assets/garn/blaagroen-gul.webp";
import redYarn from "../assets/garn/roed-blaa.webp";
import nextYarn from "../assets/garn/violet-guld-blaa.webp";

// Produktbilleder på hvid baggrund. Farveknapperne viser et udsnit af samme billede
export const hats = [
  { color: "Lilla og orange", photo: purple, yarn: purpleYarn },
  { color: "Blågrøn og gul", photo: teal, yarn: tealYarn },
  { color: "Rød og blå", photo: red, yarn: redYarn },
];

// Nøglet i "Hvad bliver det her til?". Skift det ud, når hatten er solgt
export const nextHat = { color: "Violet, guld og blå", yarn: nextYarn };

export const orderHref = (color?: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(color ? `Bestilling af saunahat: ${color}` : "Bestilling af saunahat")}`;
