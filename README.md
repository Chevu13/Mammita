# Mammita Pizzeria — sajt

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion

```
npm install
npm run dev      # http://localhost:3000
npm run build    # produkcijski build
```

## Šta se menja pre objave

| Fajl | Šta |
|---|---|
| `data/business.ts` | adresa, telefon, radno vreme, Instagram, Wolt link, `siteUrl` (pravi domen) |
| `data/menu.ts` | proizvodi i sastojci (preuzeto sa Wolt-a). Cene se namerno ne prikazuju — vode na Wolt |
| `assets/images/` | fotografije (isečene originalne sa @mammita_pizza) |

Sajt je prezentacioni: sva dugmad „Naruči na Wolt-u“ otvaraju Wolt stranicu lokala (`business.wolt.url`).

## Deploy

Vercel: importovati repozitorijum, bez dodatnih podešavanja.
