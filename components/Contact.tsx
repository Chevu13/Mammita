"use client";

import Image from "next/image";
import { business, fullAddress } from "@/data/business";
import { img } from "@/lib/images";
import { Button, Eyebrow, Reveal, SplitLines } from "./ui";

export function Contact() {
  const rows = [
    { label: "Adresa", value: fullAddress, sub: business.address.district, href: business.maps.url, external: true },
    { label: "Rezervacije", value: business.phone.display, href: business.phone.href },
    { label: "Radno vreme", value: `${business.hours.open} – ${business.hours.close}`, sub: business.hours.label },
    { label: "Instagram", value: business.instagram.handle, href: business.instagram.url, external: true },
  ];

  return (
    <section id="kontakt" aria-labelledby="kontakt-naslov" className="bg-cream py-24 md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Eyebrow className="mb-6 text-tomato">Kontakt i lokacija</Eyebrow>
          <SplitLines
              id="kontakt-naslov"
            lines={[
              "Vidimo se",
              <span key="b">
                u <span className="font-serif normal-case italic text-tomato">Mammiti</span>.
              </span>,
            ]}
            className="font-display text-[clamp(3.4rem,8vw,7rem)] leading-[0.9] uppercase"
          />

          <Reveal>
            <dl className="mt-12 border-t border-ink/15">
              {rows.map((r) => (
                <div key={r.label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-ink/15 py-5 sm:grid-cols-[9rem_1fr]">
                  <dt className="pt-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-muted">{r.label}</dt>
                  <dd>
                    {r.href ? (
                      <a
                        href={r.href}
                        {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="text-lg font-medium underline decoration-ink/20 underline-offset-4 transition-colors hover:text-tomato hover:decoration-tomato"
                      >
                        {r.value}
                      </a>
                    ) : (
                      <span className="text-lg font-medium">{r.value}</span>
                    )}
                    {r.sub && <span className="mt-0.5 block text-sm text-muted">{r.sub}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm text-muted">🐾 Ljubimci su dobrodošli.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={business.wolt.url}>Naruči na Wolt-u</Button>
              <Button variant="ghost" href={business.phone.href}>
                Pozovi nas
              </Button>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
          <Reveal className="relative aspect-[4/3] overflow-hidden sm:col-span-2">
            <Image src={img.basta} alt="Ulaz u Mammitu sa natpisom, okružen drvećem" fill placeholder="blur" sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal className="relative aspect-square overflow-hidden bg-ink/5 sm:col-span-2 sm:aspect-[16/8]" delay={0.1}>
            <iframe
              title={`Mapa: ${business.name}, ${fullAddress}`}
              src={business.maps.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale-[.6] sepia-[.25]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
