import type { ImageMetadata } from "astro";
import example1 from "../assets/videoer/eksempel-1.jpg";
import example2 from "../assets/videoer/eksempel-2.jpg";
import example3 from "../assets/videoer/eksempel-3.jpg";
import example4 from "../assets/videoer/eksempel-4.jpg";

interface Video {
  platform: "Instagram" | "TikTok";
  /** Link til videoen */
  url: string;
  /** Brugernavn med @ */
  creator: string;
  caption: string;
  /** Stillbillede i højformat (9:16) fra videoen */
  poster: ImageMetadata;
  /** Sæt til true, når videoen er reklame, fx hvis hatten er givet gratis */
  ad?: boolean;
}

// Afsnittet vises kun, når listen har mindst én video
// EKSEMPLER: skal erstattes af rigtige videoer, før siden går live
export const videos: Video[] = [
  { platform: "Instagram", url: "https://www.instagram.com/", creator: "@eksempel", caption: "Første gus med hatten på", poster: example1, ad: true },
  { platform: "TikTok", url: "https://www.tiktok.com/", creator: "@eksempel", caption: "Fra nøgle til hat på 15 sekunder", poster: example2 },
  { platform: "Instagram", url: "https://www.instagram.com/", creator: "@eksempel", caption: "Så blød er den filtede uld", poster: example3 },
  { platform: "TikTok", url: "https://www.tiktok.com/", creator: "@eksempel", caption: "Hvilken farve skal jeg vælge?", poster: example4 },
];
