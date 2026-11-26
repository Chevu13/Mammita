"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { business } from "@/data/business";
import { img } from "@/lib/images";
import { Button, Eyebrow, Reveal, SplitLines, ease } from "./ui";

const photos = [
  { src: img.basta, alt: "Ulaz u piceriju Mammita okružen zelenilom" },
  { src: img.mortadela, alt: "Mortadela con Pistacchio izbliza" },
  { src: img.terasaGosti, alt: "Gosti za stolom u bašti" },
  { src: img.pecZrno, alt: "Plamen u peći na drva i zrna kafe" },
  { src: img.capraBlu, alt: "Capra Blu sa bresaolom i borovnicama" },
  { src: img.terasaNoc, alt: "Bašta Mammite uveče, pod svetlećim natpisom" },
  { src: img.enterijer, alt: "Enterijer sa lusterom i velikim prozorima" },
  { src: img.panino, alt: "Panino Dolce Gusto na tanjiru" },
  { src: img.ulaz, alt: "Gošća izlazi iz Mammite sa kutijom pice" },
  { src: img.prugna, alt: "Pizza Prugna na stolu" },
  { src: img.rustica, alt: "Pizza Rustica na zelenom podmetaču" },
];

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const go = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)), []);
  const openAt = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setIndex(i);
  };
  const close = useCallback(() => {
    setIndex(null);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (index === null) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, go, close]);

  return (
    <section id="galerija" aria-labelledby="galerija-naslov" className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-14 flex flex-col gap-10 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow className="mb-6 text-tomato">Galerija</Eyebrow>
            <SplitLines
              id="galerija-naslov"
              lines={[
                <span key="a" className="font-serif normal-case italic">Trenuci iz</span>,
                <span key="b">Mammite</span>,
              ]}
              className="font-display text-[clamp(3.4rem,9vw,8rem)] leading-[0.9] uppercase"
            />
          </div>
          <Reveal className="flex flex-col items-start gap-5 lg:items-end">
            <a href={business.instagram.url} target="_blank" rel="noopener noreferrer" className="font-serif text-3xl italic transition-colors hover:text-tomato">
              {business.instagram.handle}
            </a>
            <Button href={business.instagram.url}>Zaprati nas na Instagramu</Button>
          </Reveal>
        </div>

        <ul className="columns-2 gap-3 md:columns-3 md:gap-5 [&>li]:mb-3 md:[&>li]:mb-5">
          {photos.map((p, i) => (
            <li key={p.alt} className="break-inside-avoid">
              <Reveal delay={(i % 3) * 0.08}>
                <button type="button" onClick={() => openAt(i)} className="group relative block w-full overflow-hidden bg-ink" aria-label={`Uvećaj: ${p.alt}`}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    placeholder="blur"
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="h-auto w-full transition-[transform,opacity] duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05] group-hover:opacity-85"
                  />
                  <span className="absolute right-3 bottom-3 grid h-10 w-10 translate-y-3 place-items-center rounded-full bg-paper text-lg text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    +
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Galerija fotografija"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 md:p-16"
            onClick={close}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, ease }}
                className="relative h-full w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <Image src={photos[index].src} alt={photos[index].alt} fill sizes="100vw" className="object-contain" />
              </motion.div>
            </AnimatePresence>
            <p className="absolute bottom-5 left-1/2 w-[calc(100%-8rem)] -translate-x-1/2 text-center text-sm text-paper/70">
              {photos[index].alt} <span className="ml-2 text-paper/40">{index + 1} / {photos.length}</span>
            </p>
            <button ref={closeRef} type="button" onClick={close} aria-label="Zatvori galeriju" className="absolute top-4 right-4 grid h-12 w-12 place-items-center text-3xl text-paper">
              ×
            </button>
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(d);
                }}
                aria-label={d < 0 ? "Prethodna fotografija" : "Sledeća fotografija"}
                className={`absolute bottom-3 grid h-12 w-12 place-items-center rounded-full border border-paper/30 text-paper transition-colors hover:bg-paper hover:text-ink md:top-1/2 md:bottom-auto md:-translate-y-1/2 ${d < 0 ? "left-3 md:left-6" : "right-3 md:right-6"}`}
              >
                {d < 0 ? "←" : "→"}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
