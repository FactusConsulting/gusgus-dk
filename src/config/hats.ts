import { site } from "./site";

export type HatShape = "klokke" | "spids" | "rund";

export const hats: { color: string; fill: string; shape: HatShape }[] = [
  { color: "Skovgrøn", fill: "#0a3b10", shape: "klokke" },
  { color: "Råhvid", fill: "#f3e6cb", shape: "rund" },
  { color: "Orange", fill: "#fe8d02", shape: "spids" },
  { color: "Rust", fill: "#b4472b", shape: "klokke" },
  { color: "Fjordblå", fill: "#5b8796", shape: "rund" },
  { color: "Lyng", fill: "#94648d", shape: "spids" },
];

export const orderHref = (color?: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(color ? `Bestilling af saunahat: ${color}` : "Bestilling af saunahat")}`;
