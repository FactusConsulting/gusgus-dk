---
schema: 1
type: session
title: "Lancering af gusgus.dk og gusgåsen som brand"
status: paused
created: "2026-12-31"
updated: "2027-01-01T12:37:04+01:00"
tags: [gusgus, website, brand, laedermaerke]
summary: "gusgus.dk er live med pris og garn; ny gås i toppen, videoer og citater ligger kun i preview."
next: "Få svar på, om den nye gås i toppen skal live nu, uden eksempelvideoer og eksempelcitater."
related: []
---

# Lancering af gusgus.dk og gusgåsen som brand

## Aktuel status

- **Live på https://gusgus.dk** (`main`, 6d9e073): forside, farvevælger fra nøgle til hat, introduktionspris 399 kr. plus fragt, afsnit om garnet, Jeanett og email i bunden. Siden må findes af Google.
- **Kun i preview** (`feat/gusgaasen`, kode til og med 145d1ce): https://feat-gusgaasen-gusgus-dk.lars-127.workers.dev
  - Gåsen i toppen glider hel ned i den lyse flade.
  - De tre trin står før videoer og citater.
  - Lille gås ved slutlinjen "Først hatte. Senere mere sjov til saunagus."
  - Plads til videoer og citater. **Indholdet er eksempler og må ikke gå live.**
- `feat/gusgaasen` bygger på `feat/reels` (PR #4, kladde). Der er ingen PR for `feat/gusgaasen`.

## Næste skridt

Åbne spørgsmål samles i [issue #6](https://github.com/FactusConsulting/gusgus-dk/issues/6). Læs svarene der først.

1. Få svar: Skal den nye gås i toppen og den lille gås nederst live nu?
   Hvis ja: tøm listerne i `src/config/videos.ts` og `src/config/testimonials.ts`. Tomme lister skjuler afsnittene. Kør `npm run build`, flet til `main`, og kontrollér gusgus.dk.
2. Få svar: Skal ordet "gusgås" med ét sted, fx "Skuldrene ned. Hilsen gusgåsen." nederst? Lige nu står det ingen steder.
3. Når det rigtige indhold kommer: link, stillbillede i højformat, brugernavn og kort tekst for hver video. Sæt `ad` på videoer, der er reklame.
4. Få svar: gåseform eller firkant til lædermærket? Lav derefter stempel og skæreskabelon som STL til X1 Carbon.
5. Fragtpris mangler på siden. Skift introduktionsprisen til 449 kr., når introduktionen slutter (`introPrice` i `src/config/site.ts` og ordet "Introduktionspris" på forsiden).

## Beslutninger

- Navnet skrives **gusgus** med småt. Farver: mørkegrøn, creme og sand. Teksten er i jeg-form.
- Gusgåsen er et **forbillede for ro**. Man *føler sig som* en gusgås; man er eller bliver det ikke.
- Gusgåsen skal kun antydes. Fravalgt: pil med "Det er mig, der er gusgåsen", afsnittet "Kend den på gåsen" og den grønne flade med "Varmen ruller ind ... Føl dig som en gusgås."
- Gåsen skal stå mod en lys flade forneden. På mørkegrøn forsvinder konturen.
- Videoer er billeder med links, ikke indlejrede afspillere, så siden undgår deres cookies.
- Lædermærket vises først på siden, når det sidder på hattene.
- Email på eget domæne er sat på pause. Svartekst til kunder venter.

## Lædermærket

Filerne ligger i [`brand/laedermaerke/`](../brand/laedermaerke/):

- `laedermaerke-gaaseform-laser.svg`: 33 × 40 mm, 32 syhuller (anbefalet)
- `laedermaerke-firkant-laser.svg`: 35 × 42,5 mm, 42 syhuller
- `sammenligning.png`, `laedermaerke-tegning.svg`, `gusgaas-til-praegning-20mm.svg`

Sort graveres, blå er syhuller, rød skæres. Filerne er ikke afprøvet på en laser. Læderet er ikke testet i sauna. Brug vegetabilsk garvet læder, aldrig kromgarvet i laser. X1 Carbon kan ikke få laser.
3D-filer af gåsen ligger i [`brand/3d/`](../brand/3d/). Mappen `brand/` kommer ikke med i `dist/` og vises derfor ikke på hjemmesiden.

## Kontrol

- `npm run build` i `gusgus-dk-wt-gusgaas`: uden fejl ved 145d1ce.
- Preview kontrolleret ved 1280, 1024, 768 og 390 px: 19-27 % af gåsen er i den lyse flade, ingen sidelæns scroll.
- Previewet blev kort vist uden CSS under en udrulning. Begge CSS-filer svarede 200 bagefter. Vent til udrulningen er færdig, før du kontrollerer.
- Ikke kontrolleret: om Google har indekseret siden, og om bestillingsmails når frem.

## Løse ender

- Hovedmappen `~/source/gusgus-dk` er bagud for `origin/main`. Brug worktrees.
- Worktrees `designs`, `forside`, `google`, `noegler` og `pris` er rene og kan ryddes op efter aftale.
- PR #5 (Renovate, astro 7.5.7) er åben og ikke vurderet.
- Lokale udviklingsservere på port 4321 og 4322 er stoppet.
