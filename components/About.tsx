"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { business } from "@/data/business";
import { img } from "@/lib/images";
import { Eyebrow, Reveal, SplitLines } from "./ui";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yInset = useTransform(scrollYProgress, [0, 1], ["18%", "-18%"]);

  return (
    <section ref={ref} id="o-nama" aria-labelledby="o-nama-naslov" className="relative overflow-hidden bg-basil py-24 text-paper md:py-36">
      <div aria-hidden className="mosaic pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full text-paper/[0.06]" />

      <div className="relative mx-auto grid max-w-[1440px] gap-20 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-5">
          <Reveal className="relative aspect-[3/4] overflow-hidden">
            <Image src={img.pizzaiolo} alt="Pizzaiolo priprema pizzu za pultom" fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </Reveal>
          <motion.div style={{ y: yInset }} className="absolute -right-2 -bottom-14 w-[52%] border-[6px] border-basil md:-right-14 md:border-8">
            <div className="relative aspect-[5/4]">
              <Image src={img.testoSos} alt="Testo za picu sa paradajz sosom na pultu" fill placeholder="blur" sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
          <Eyebrow className="mb-6 text-crust">O nama</Eyebrow>
          <SplitLines
              id="o-nama-naslov"
            lines={[
              "Mesto",
              <span key="b">
                sa <span className="font-serif normal-case italic text-crust">dušom</span>.
              </span>,
            ]}
            className="font-display text-[clamp(3.4rem,8vw,7rem)] leading-[0.9] uppercase"
          />
          <Reveal className="mt-10 max-w-xl space-y-5 text-lg leading-relaxed text-paper/80" delay={0.1}>
            <p>
              Mammita je italijanska pizzeria u Starom Košutnjaku — u mirnom i zelenom delu Beograda, a opet nadomak gradskih dešavanja.
            </p>
            <p>Pizze i sendviče na drva spremamo ispred vas. Bez žurbe, sa pažnjom prema svakom detalju — vi samo uživajte u procesu.</p>
            <p>Od jutarnje kafe i doručka do večere uz aperol, ovde je mesto za tople priče i omiljenu pizzu.</p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-14 grid grid-cols-3 border-t border-paper/20 pt-8">
              {[
                [`${business.hours.open.slice(0, 2)}–${business.hours.close.slice(0, 2)}h`, "svakog dana"],
                ["Peć", "na drva"],
                ["Pet", "friendly"],
              ].map(([big, small]) => (
                <div key={small}>
                  <dt className="font-display text-[clamp(2rem,4vw,3.2rem)] uppercase leading-none">{big}</dt>
                  <dd className="mt-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-paper/60">{small}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>

      <div className="relative mx-auto mt-28 grid max-w-[1440px] items-center gap-12 px-5 md:mt-40 md:px-10 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <blockquote className="font-serif text-[clamp(2rem,4.4vw,3.8rem)] leading-[1.1] italic">
            <span className="text-crust">„</span>Bez vas mi smo samo jedan lokal, ali sa vama… mi smo mesto sa dušom.<span className="text-crust">“</span>
          </blockquote>
          <p className="mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-paper/60">— Vaša Mammita</p>
        </Reveal>
        <Reveal className="relative aspect-[4/5] overflow-hidden lg:col-span-4 lg:col-start-9" delay={0.15}>
          <Image src={img.pecNaDrva} alt="Pizzaiolo ubacuje pizzu u peć na drva obloženu mozaikom" fill placeholder="blur" sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
        </Reveal>
      </div>
    </section>
  );
}
