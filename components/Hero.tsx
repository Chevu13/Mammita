"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { business } from "@/data/business";
import { img } from "@/lib/images";
import logo from "@/assets/images/logo.png";
import { Button, ease } from "./ui";

function Badge({ className = "" }: { className?: string }) {
  const text = "Pizza na drva • Mammita • Beograd • ";
  // obim kruga r=78 ≈ 490 — tekst se razvlači tačno jednom oko kruga
  return (
    <div className={`grid place-items-center ${className}`} aria-hidden>
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id="krug" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current font-sans text-[15px] font-semibold uppercase" textLength={486} lengthAdjust="spacing">
          <textPath href="#krug">{text}</textPath>
        </text>
      </svg>
      <span className="relative h-[54%] w-[54%] overflow-hidden rounded-full bg-paper">
        <Image src={logo} alt="" fill sizes="80px" className="scale-[1.06] object-cover mix-blend-multiply" />
      </span>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  const line = (delay: number) => ({
    initial: { y: "105%" },
    animate: { y: 0 },
    transition: { duration: 1.1, ease, delay },
  });

  return (
    <section ref={ref} id="pocetna" className="relative min-h-[100svh] overflow-hidden bg-ink lg:bg-cream">
      {/* Fotografija: preko celog ekrana na mobilnom, editorijalni stub na desktopu */}
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease, delay: 0.1 }}
        className="absolute inset-x-0 top-0 h-[52svh] overflow-hidden lg:inset-auto lg:top-24 lg:h-auto lg:right-10 lg:bottom-10 lg:w-[38%] xl:right-14"
      >
        <motion.div style={{ y: imgY }} className="absolute -inset-y-[6%] inset-x-0">
          {/* Art direction: svetla, cela pizza na telefonu; editorijalni kadar na desktopu */}
          <Image
            src={img.mortadela}
            alt="Pizza Mortadela con Pistacchio iz peći na drva"
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="object-cover lg:hidden"
          />
          <Image
            src={img.heroPizza}
            alt="Ruke kidaju parče tople pice iz peći na drva"
            fill
            priority
            placeholder="blur"
            sizes="40vw"
            className="hidden object-cover object-[50%_60%] lg:block"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(23,19,16,.5),transparent_22%,transparent_45%,#171310_98%)] lg:hidden" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease, delay: 1.1 }}
        className="absolute top-24 right-5 z-10 hidden h-24 w-24 text-paper md:block md:h-32 md:w-32 lg:top-auto lg:right-[calc(38%+2.5rem-4.5rem)] lg:bottom-24 lg:h-36 lg:w-36 lg:rounded-full lg:bg-tomato xl:right-[calc(38%+3.5rem-4.5rem)]"
      >
        <Badge className="relative h-full w-full" />
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pt-32 pb-12 text-paper md:px-10 lg:justify-center lg:pb-16 lg:text-ink">
        <div className="lg:max-w-[58%]">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-6 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-paper/80 lg:text-muted"
          >
            <span className="h-px w-8 bg-current" />
            Pizzeria na drva · Stari Košutnjak
          </motion.p>

          <h1 className="font-display text-[clamp(4.1rem,17vw,11rem)] leading-[0.86] uppercase">
            <span className="block overflow-hidden">
              <motion.span className="block" {...line(0.35)}>
                Ljubav
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span className="block pl-[0.6em] font-serif text-[0.72em] normal-case italic leading-[1] text-crust lg:text-tomato" {...line(0.47)}>
                na prvi
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span className="block" {...line(0.59)}>
                zalogaj<span className="text-tomato">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.95 }}
            className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:gap-12"
          >
            <p className="max-w-[22rem] font-serif text-[1.45rem] leading-snug text-paper/90 lg:text-ink-soft">
              Dobar ukus se pamti. Otkrij svoju omiljenu Mammita pizzu.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="#meni">Pogledaj meni</Button>
              <Button variant="ghost" href={business.wolt.url}>
                Naruči na Wolt-u
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="mt-12 hidden gap-12 border-t border-ink/15 pt-6 text-sm lg:flex lg:max-w-[56%]"
        >
          <div>
            <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted">Radno vreme</dt>
            <dd className="mt-1 font-medium">
              {business.hours.label}, {business.hours.open}–{business.hours.close}
            </dd>
          </div>
          <div>
            <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted">Rezervacije</dt>
            <dd className="mt-1 font-medium">
              <a href={business.phone.href} className="hover:text-tomato">
                {business.phone.display}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted">Ljubimci</dt>
            <dd className="mt-1 font-medium">Pet friendly</dd>
          </div>
        </motion.dl>
      </div>
    </section>
  );
}
