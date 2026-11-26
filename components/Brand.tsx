"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { img } from "@/lib/images";
import { Button, SplitLines } from "./ui";

const shots: { src: StaticImageData; alt: string; cls: string; speed: number }[] = [
  { src: img.terasaPizza, alt: "Mortadela con Pistacchio na drvenom stolu u bašti", cls: "col-span-2 aspect-[2/1] lg:top-[6%] lg:left-0 lg:w-[38%]", speed: -60 },
  { src: img.prosciutto, alt: "Pizza sa pršutom i rukolom izbliza", cls: "aspect-[4/5] lg:top-[2%] lg:right-[4%] lg:w-[22%]", speed: 90 },
  { src: img.stoPizze, alt: "Tri pice na pultu ispred bašte", cls: "aspect-[4/5] lg:bottom-[4%] lg:right-0 lg:w-[34%] lg:aspect-[2/1]", speed: -110 },
  { src: img.rukola, alt: "Pizza sa rukolom, paprikom i parmezanom", cls: "hidden lg:block lg:bottom-[10%] lg:left-[8%] lg:w-[18%] lg:aspect-[5/4]", speed: 140 },
];

function Shot({ s, progress, k }: { s: (typeof shots)[number]; progress: MotionValue<number>; k: number }) {
  const y = useTransform(progress, [0, 1], [s.speed * k, -s.speed * k]);
  return (
    <motion.figure style={{ y }} className={`group relative overflow-hidden lg:absolute ${s.cls}`}>
      <Image src={s.src} alt={s.alt} fill placeholder="blur" sizes="(min-width: 1024px) 38vw, 50vw" className="object-cover transition-transform duration-[1.6s] group-hover:scale-105" />
    </motion.figure>
  );
}

export function Brand() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Jača paralaksa samo na desktopu, gde su fotografije raspoređene oko naslova.
  const [k, setK] = useState(0.2);
  useEffect(() => setK(window.matchMedia("(min-width: 1024px)").matches ? 1 : 0.2), []);

  return (
    <section ref={ref} aria-label="Mammita doživljaj" className="relative overflow-hidden bg-ink pt-24 text-paper lg:pt-0">
      <div className="relative mx-auto max-w-[1440px] px-5 pb-24 md:px-10 lg:h-[115vh] lg:min-h-[820px] lg:pb-0">
        <div className="relative z-10 flex flex-col items-center text-center lg:absolute lg:inset-0 lg:justify-center">
          <p className="mb-6 font-serif text-2xl italic text-crust">Mammita, Beograd</p>
          <SplitLines
            lines={["Život je", "lepši uz", <span key="p" className="text-tomato">dobru pizzu.</span>]}
            className="font-display text-[clamp(3.6rem,11vw,10.5rem)] leading-[0.86] uppercase [text-shadow:0_10px_60px_rgba(0,0,0,.55)]"
          />
          <div className="mt-10">
            <Button href="#meni" variant="light">
              Izaberi svoju
            </Button>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-3 lg:mt-0 lg:block">
          {shots.map((s) => (
            <Shot key={s.alt} s={s} progress={scrollYProgress} k={k} />
          ))}
        </div>
      </div>

      {/* Traka */}
      <div aria-hidden className="relative border-y border-paper/15 bg-tomato py-5 text-paper">
        <div className="marquee flex w-max whitespace-nowrap font-display text-3xl uppercase md:text-4xl">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-10 pr-10">
              {["Pizza na drva", "Panini", "Aperol", "Doručak", "Dostava preko Wolt-a", "Pet friendly", "Stari Košutnjak", "Svakog dana 09–23h"].map((w) => (
                <span key={w} className="flex items-center gap-10">
                  {w}
                  <span className="font-serif text-2xl italic text-ink/70">✶</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
