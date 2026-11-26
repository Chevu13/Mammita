"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { business } from "@/data/business";
import { menu, type MenuItem, type Tag } from "@/data/menu";
import { menuPhotos } from "@/lib/menuPhotos";
import { Button, Eyebrow, SplitLines, ease } from "./ui";

const tagStyle: Record<Tag, string> = {
  vege: "text-basil border-basil/40",
  ljuta: "text-tomato border-tomato/40",
  Novo: "bg-tomato text-paper border-tomato",
  Favorit: "bg-ink text-paper border-ink",
  "Favorit meseca": "bg-ink text-paper border-ink",
};

function Item({ item, n, onHover }: { item: MenuItem; n: number; onHover: (id: string) => void }) {
  const photo = menuPhotos[item.id];
  return (
    <li className="group border-t border-ink/15 py-6" onMouseEnter={() => photo && onHover(item.id)}>
      <div className="flex items-start gap-3">
        <span className="w-7 shrink-0 pt-1 font-serif text-lg italic text-tomato">{String(n).padStart(2, "0")}</span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-[1.6rem] uppercase leading-[1.05] transition-colors duration-300 group-hover:text-tomato">{item.name}</h3>
          <p className="mt-1.5 leading-relaxed text-ink-soft">{item.ingredients}</p>
          {item.tags && (
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Oznake">
              {item.tags.map((t) => (
                <li key={t} className={`border px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.18em] ${tagStyle[t]}`}>
                  {t}
                </li>
              ))}
            </ul>
          )}
        </div>
        {/* Na telefonu nema hover-a: mala fotografija uz svaku stavku */}
        {photo && (
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full lg:hidden">
            <Image src={photo} alt="" fill sizes="80px" className="scale-[1.15] object-cover" />
          </div>
        )}
      </div>
    </li>
  );
}

export function Menu() {
  const [active, setActive] = useState(menu[0].id);
  const [hovered, setHovered] = useState<string | null>(null);
  const category = menu.find((c) => c.id === active)!;
  const items = category.groups.flatMap((g) => g.items);
  // Prikazuje se stavka preko koje je miš, inače prva sa fotografijom u kategoriji.
  const shownItem = items.find((i) => i.id === hovered) ?? items.find((i) => menuPhotos[i.id]);
  let n = 0;

  return (
    <section id="meni" aria-labelledby="meni-naslov" className="relative bg-cream py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-12 flex flex-col gap-6 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow className="mb-6 text-tomato">Jelovnik</Eyebrow>
            <SplitLines
              id="meni-naslov"
              lines={[
                <span key="m">
                  Naš <span className="text-outline">meni</span>
                </span>,
              ]}
              className="font-display text-[clamp(4rem,10vw,8.5rem)] leading-[0.86] uppercase"
            />
          </div>
          <p className="max-w-sm text-lg leading-relaxed text-ink-soft lg:pb-3">Pizze, panini i doručak — spremljeni ispred vas, u peći na drva.</p>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12">
          {/* Fotografija jela: menja se dok miš prelazi preko stavki */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-[140px]">
              <div className="relative aspect-square overflow-hidden bg-[#dfe1e3]">
                <AnimatePresence initial={false}>
                  {shownItem && menuPhotos[shownItem.id] && (
                    <motion.div
                      key={shownItem.id}
                      initial={{ opacity: 0, scale: 1.08, rotate: -8 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease }}
                      className="absolute inset-0"
                    >
                      <Image src={menuPhotos[shownItem.id]} alt={shownItem.name} fill placeholder="blur" sizes="(min-width: 1440px) 440px, 30vw" className="object-cover" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={shownItem?.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="mt-4 flex items-baseline justify-between gap-4"
                >
                  <span className="font-display text-2xl uppercase">{shownItem?.name}</span>
                  <span className="shrink-0 font-serif text-lg italic text-muted">Pređite mišem preko menija</span>
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

        <div className="lg:col-span-8 lg:pl-6">
          <div>
          <div className="sticky top-[60px] z-20 -mx-5 border-b border-ink/15 bg-cream/95 px-5 backdrop-blur md:-mx-10 md:px-10 lg:top-[68px] lg:mx-0 lg:px-0">
            <div role="tablist" aria-label="Kategorije jelovnika" className="flex gap-7 overflow-x-auto [scrollbar-width:none]">
              {menu.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  type="button"
                  id={`tab-${c.id}`}
                  aria-selected={active === c.id}
                  aria-controls="meni-panel"
                  onClick={() => setActive(c.id)}
                  className={`relative min-h-14 shrink-0 font-display text-2xl uppercase tracking-wide transition-colors duration-300 ${
                    active === c.id ? "text-ink" : "text-ink/35 hover:text-ink/70"
                  }`}
                >
                  {c.label}
                  {active === c.id && <motion.span layoutId="tab-line" className="absolute inset-x-0 -bottom-px h-[3px] bg-tomato" transition={{ duration: 0.5, ease }} />}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={category.id}
              id="meni-panel"
              role="tabpanel"
              aria-labelledby={`tab-${category.id}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease }}
            >
              <p className="mt-8 font-serif text-2xl italic text-muted">{category.intro}</p>

              {category.compact ? (
                <div className="mt-10 grid gap-10 sm:grid-cols-2">
                  {category.groups.map((g) => (
                    <div key={g.label}>
                      <h3 className="border-b border-ink/15 pb-3 font-display text-3xl uppercase">{g.label}</h3>
                      <ul className="mt-4 space-y-2 text-lg">
                        {g.items.map((i) => (
                          <li key={i.id}>{i.name}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                category.groups.map((g) => (
                  <div key={g.label} className="mt-12 first:mt-10">
                    {category.groups.length > 1 && (
                      <div className="mb-2 flex items-baseline gap-4">
                        <h3 className="font-display text-5xl uppercase">{g.label}</h3>
                        <span className="font-serif text-xl italic text-tomato">{g.note}</span>
                        <span aria-hidden className="h-px flex-1 translate-y-[-0.4em] bg-ink/20" />
                        <span className="text-xs font-semibold tracking-widest text-muted">{g.items.length}</span>
                      </div>
                    )}
                    <ul className="grid gap-x-10 sm:grid-cols-2">
                      {g.items.map((item) => (
                        <Item key={item.id} item={item} n={++n} onHover={setHovered} />
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </motion.div>
          </AnimatePresence>
          </div>

          <div className="mt-14 flex flex-col gap-6 border-t-2 border-ink pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-serif text-2xl italic">Cene i poručivanje — na Wolt-u.</p>
              <p className="mt-1 text-sm text-muted">
                <span className="font-semibold text-basil">vege</span> vegetarijanska · <span className="font-semibold text-tomato">ljuta</span> sa ljutom papričicom
              </p>
            </div>
            <Button href={business.wolt.url}>Pogledaj na Wolt-u</Button>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
