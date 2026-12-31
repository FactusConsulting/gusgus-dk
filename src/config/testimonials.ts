interface Testimonial {
  quote: string;
  name: string;
  /** Fx by eller saunaklub */
  detail?: string;
}

// Afsnittet vises kun, når listen har mindst ét citat
// EKSEMPLER: skal erstattes af rigtige citater, før siden går live
export const testimonials: Testimonial[] = [
  { quote: "Eksempel: Her står, hvad en kunde siger om at have hatten på til saunagus.", name: "Kundens navn", detail: "By eller saunaklub" },
  { quote: "Eksempel: Her kan der stå noget om farverne, uldens blødhed eller hvordan hatten passer.", name: "Kundens navn", detail: "By eller saunaklub" },
  { quote: "Eksempel: Et kort citat på en eller to linjer virker bedst.", name: "Kundens navn", detail: "By eller saunaklub" },
];
