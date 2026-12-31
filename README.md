# gusgus.dk

Statisk site bygget med [Astro](https://astro.build) + [Tailwind CSS v4](https://tailwindcss.com), hostet på Cloudflare Workers (static assets). Samme opsætning som [factus.dk](https://github.com/FactusConsulting/factus-dk) og [ai-ops.dk](https://github.com/Larswa/ai-ops-dk).

## Lokalt

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # statisk site i ./dist/
npm run preview   # vis produktions-build lokalt
```

## Hvor du redigerer hvad

| Vil du rette… | Find filen her |
| :-- | :-- |
| Navn, beskrivelse, sælger, email, pris, synlighed i søgemaskiner | `src/config/site.ts` |
| Forsiden | `src/pages/index.astro` |
| Fælles layout og metadata | `src/layouts/BaseLayout.astro` |
| Videoer fra Instagram og TikTok | `src/config/videos.ts` og `src/assets/videoer/` |
| Citater fra kunder | `src/config/testimonials.ts` |
| Logo / favicon | `src/assets/logo.svg` / `public/favicon.svg` |
| Lædermærket (tegning) / gåsen i én farve til prægning | `src/assets/laedermaerke.svg` / `src/assets/gusgaas-enfarvet.svg` |
| Hattefarver, produktbilleder og emne i bestillingsmail | `src/config/hats.ts`, `src/assets/hatte/` og `src/assets/garn/` |
| Farver og globale stilarter | `src/styles/global.css` |

Siden kan findes af søgemaskiner. Sæt `indexable` til `false` i `src/config/site.ts` for at skjule den.

## Deploy

Cloudflare Workers Builds er koblet til dette repo. Push til `main` deployer til produktion; andre branches får en preview-URL.

| Indstilling | Værdi |
| :-- | :-- |
| Worker | `gusgus-dk` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Domæner | `gusgus.dk`, `www.gusgus.dk` (sat i `wrangler.jsonc`) |
