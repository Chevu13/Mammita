import type { ImageKey } from "@/lib/images";

/**
 * JELOVNIK — jedino mesto gde se menjaju proizvodi i sastojci.
 * Izvor: Wolt stranica lokala (nazivi i sastojci) i Instagram @mammita_pizza (oznake "Novo", "Favorit…").
 * Sajt namerno ne prikazuje cene — za cene i poručivanje vodi na Wolt.
 */

/** Oznake se izvode iz sastojaka (vege, ljuta) ili iz objava na Instagramu. */
export type Tag = "vege" | "ljuta" | "Novo" | "Favorit" | "Favorit meseca";

export type MenuItem = {
  id: string;
  name: string;
  ingredients: string;
  tags?: Tag[];
  image?: ImageKey;
  signature?: boolean; // prikazuje se u sekciji "Potpisi kuće"
};

export type MenuGroup = { label: string; note: string; items: MenuItem[] };

export type MenuCategory = {
  id: string;
  label: string;
  intro: string;
  groups: MenuGroup[];
  /** Kratka lista bez opisa (npr. pića). */
  compact?: boolean;
};

export const menu: MenuCategory[] = [
  {
    id: "pizze",
    label: "Pizze",
    intro: "Sve pizze su 32 cm i peku se u peći na drva.",
    groups: [
      {
        label: "Rosse",
        note: "sa pelatom",
        items: [
          { id: "margherita", name: "Margherita", ingredients: "Pelat, mozzarella, bosiljak, maslinovo ulje", tags: ["vege"] },
          { id: "margherita-madre", name: "Margherita Madre", ingredients: "Pelat, mozzarella di buffala, bosiljak, maslinovo ulje", tags: ["vege"] },
          { id: "cotto-e-funghi", name: "Cotto e Funghi", ingredients: "Pelat, mozzarella, šunka cotto, šampinjoni, masline" },
          { id: "pepperoni", name: "Pepperoni", ingredients: "Pelat, mozzarella, kulen, sveža ljuta papričica", tags: ["ljuta"] },
          {
            id: "prosciutto",
            name: "Prosciutto",
            ingredients: "Pelat, mozzarella, rukola, prosciutto crudo, grana padano, čeri paradajz, maslinovo ulje",
            tags: ["Favorit"],
            image: "prosciutto",
            signature: true,
          },
          { id: "bresaola", name: "Bresaola", ingredients: "Pelat, mozzarella, rukola, bresaola, grana padano, čeri paradajz, maslinovo ulje" },
          {
            id: "prugna",
            name: "Prugna",
            ingredients: "Pelat, mozzarella, gorgonzola, pančeta, plavi luk, suve šljive, origano",
            tags: ["Favorit meseca"],
            image: "prugna",
            signature: true,
          },
          {
            id: "rustica",
            name: "Rustica",
            ingredients: "Pelat, mozzarella, suvi vrat, feta sir, čeri paradajz, masline",
            tags: ["Favorit meseca"],
            image: "rustica",
            signature: true,
          },
          { id: "ventricina", name: "Ventricina", ingredients: "Pelat, mozzarella, ventricina, grana padano, čeri paradajz" },
          { id: "buratina", name: "Buratina", ingredients: "Pelat, suvi paradajz, burrata, čeri paradajz, pesto genovese, bosiljak", tags: ["vege"] },
          { id: "vegeteriana", name: "Vegeteriana", ingredients: "Pelat, mozzarella, pečurke, tikvice, paprika, luk, kukuruz šećerac, maslinovo ulje", tags: ["vege"] },
          { id: "siciliana", name: "Siciliana", ingredients: "Pelat, beli luk, inćuni, kapar, origano" },
        ],
      },
      {
        label: "Bianche",
        note: "bez pelata",
        items: [
          {
            id: "mortadela-pistacchio",
            name: "Mortadela con Pistacchio",
            ingredients: "Neutralna pavlaka, mozzarella, mortadela, sitno mrvljeni pistaći, pesto od pistaća",
            image: "mortadela",
            signature: true,
          },
          {
            id: "capra-blu",
            name: "Capra Blu",
            ingredients: "Mozzarella, neutralna pavlaka, bresaola, borovnica, pecorino romano, med",
            tags: ["Novo"],
            image: "capraBlu",
            signature: true,
          },
          { id: "tartufo", name: "Mammita con Tartufo", ingredients: "Mozzarella, scamorza, rendani tartufi, ulje od tartufa", tags: ["vege"] },
          { id: "bianca", name: "Bianca", ingredients: "Mozzarella, brie, gorgonzola, grana padano, ruzmarin", tags: ["vege"] },
          { id: "salmone", name: "Salmone", ingredients: "Bela podloga, mirođija, rukola, losos, avokado, kora od limuna, sok od limuna" },
          { id: "focaccia", name: "Focaccia", ingredients: "Ruzmarin, beli luk, krupna morska so", tags: ["vege"] },
        ],
      },
    ],
  },
  {
    id: "panini",
    label: "Panini",
    intro: "Sendviči od našeg testa za picu (brašno tip 0), iz peći na drva.",
    groups: [
      {
        label: "Panini",
        note: "iz peći na drva",
        items: [
          { id: "panino-mammita", name: "Panino Mammita", ingredients: "Mozzarella, mortadela, zelena salata, čeri paradajz, čedar", tags: ["Favorit meseca"] },
          { id: "panino-crudo", name: "Panino Crudo di Bufala", ingredients: "Pršuta, rukola, mozzarella di bufala, sušeni paradajz, pesto genovese" },
          { id: "stromboli", name: "Stromboli", ingredients: "Pršuta, zelena salata, krastavac, paradajz, čedar sir, crveni luk" },
        ],
      },
    ],
  },
  {
    id: "dorucak",
    label: "Doručak",
    intro: "Od 09h — za dan koji počinje kako treba.",
    groups: [
      {
        label: "Kaše",
        note: "ujutru",
        items: [
          { id: "granola", name: "Granola", ingredients: "Granola, med, grčki jogurt, banana, borovnice", tags: ["vege"] },
          { id: "ovsena-sumsko", name: "Ovsena kaša — šumsko voće", ingredients: "Ovsene pahuljice, čija seme, šumsko voće, sojino mleko, banana, orašasti plodovi", tags: ["vege"] },
          { id: "ovsena-urme", name: "Ovsena kaša sa urmama", ingredients: "Ovsene pahuljice, koštunjavo voće, urme, sojino mleko, banana, borovnice, orašasti plodovi", tags: ["vege"] },
        ],
      },
    ],
  },
  {
    id: "dezerti",
    label: "Dezerti",
    intro: "Za kraj, nešto slatko.",
    groups: [
      {
        label: "Dezerti",
        note: "slatko",
        items: [
          { id: "brodic", name: "Mammita brodić", ingredients: "Testo, Nutella, borovnice, vanila krem, banana, pesto od pistaća, mrvljeni pistaći", tags: ["vege"] },
          { id: "plazma-sejk", name: "Plazma šejk", ingredients: "Šejk sa ukusom Plazma keksa, sa šlagom i slatkom pavlakom", tags: ["vege"] },
        ],
      },
    ],
  },
  {
    id: "pica",
    label: "Pića",
    intro: "Kafa, osveženje i nešto za uz pizzu.",
    compact: true,
    groups: [
      {
        label: "Kafa",
        note: "",
        items: [
          { id: "espresso", name: "Espresso", ingredients: "" },
          { id: "espresso-mleko", name: "Espresso sa mlekom", ingredients: "" },
          { id: "cappuccino", name: "Cappuccino", ingredients: "" },
          { id: "dupli-espresso", name: "Dupli espresso", ingredients: "" },
        ],
      },
      {
        label: "Aperitivo",
        note: "",
        items: [{ id: "aperol", name: "Aperol Spritz", ingredients: "" }],
      },
      {
        label: "Pivo",
        note: "",
        items: ["Birra Moretti", "Heineken", "Laško", "Zaječarsko", "Kapuziner"].map((n) => ({ id: n, name: n, ingredients: "" })),
      },
      {
        label: "Sokovi i voda",
        note: "",
        items: ["Coca-Cola", "Fanta", "Schweppes Bitter Lemon", "Next sokovi", "Rosa", "Knjaz Miloš"].map((n) => ({ id: n, name: n, ingredients: "" })),
      },
    ],
  },
];

const allItems = menu.flatMap((c) => c.groups.flatMap((g) => g.items));
const order = ["capra-blu", "mortadela-pistacchio", "prugna", "rustica", "prosciutto"];
export const signatureItems = order.map((id) => allItems.find((i) => i.id === id)!).filter((i) => i?.signature);
