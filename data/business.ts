/**
 * Podaci o lokalu. Sve što je označeno kao VERIFIKOVANO preuzeto je sa
 * Instagram profila @mammita_pizza (bio + opisi objava, novembar 2026).
 * Polja označena sa TODO treba potvrditi sa vlasnikom pre objave.
 */
export const business = {
  name: "Mammita Pizzeria",
  shortName: "Mammita",
  tagline: "Italijanska pizza na drva", // VERIFIKOVANO (bio)

  // VERIFIKOVANO (bio)
  address: {
    street: "Pere Velimirovića 16",
    district: "Mali Beograd, Stari Košutnjak", // "Stari Košutnjak" iz opisa objave
    postalCode: "11090",
    city: "Beograd",
    country: "RS",
  },

  // VERIFIKOVANO (bio): "Broj za rezervacije: 062/200-500"
  phone: { display: "062 / 200-500", href: "tel:+38162200500", e164: "+38162200500" },

  // VERIFIKOVANO (bio + objava "svakog dana od 09h do 23.00h")
  hours: { label: "Svakog dana", open: "09:00", close: "23:00", schema: "Mo-Su 09:00-23:00" },

  petFriendly: true, // VERIFIKOVANO (bio)

  instagram: { handle: "@mammita_pizza", url: "https://www.instagram.com/mammita_pizza/" },

  maps: {
    url: "https://www.google.com/maps/search/?api=1&query=Mammita+Pizzeria+Pere+Velimirovi%C4%87a+16+Beograd",
    embed: "https://maps.google.com/maps?q=Mammita%20Pizzeria%2C%20Pere%20Velimirovi%C4%87a%2016%2C%20Beograd&z=15&output=embed",
  },

  // TODO: upisati pravi domen pre objave (koristi se za SEO i Open Graph).
  siteUrl: "https://mammita-pizza.vercel.app",

  // VERIFIKOVANO: Wolt stranica lokala — sva dugmad "Naruči" vode ovde.
  wolt: { url: "https://wolt.com/sr/srb/belgrade/restaurant/mammita-pizzeria" },
} as const;

export const fullAddress = `${business.address.street}, ${business.address.postalCode} ${business.address.city}`;
