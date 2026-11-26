import { business, fullAddress } from "@/data/business";
import { Button, Reveal } from "./ui";
import { h2, section, wrap } from "./styles";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const label = "text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-muted";
const link = "underline decoration-ink/20 underline-offset-4 transition-colors hover:text-tomato hover:decoration-tomato";

export function Contact() {
  return (
    <section id="kontakt" aria-labelledby="kontakt-naslov" className={`bg-cream ${section}`}>
      <div className={`${wrap} grid gap-10 md:grid-cols-2 md:gap-16 lg:gap-24`}>
        <Reveal>
          <h2 id="kontakt-naslov" className={h2}>
            Vidimo se u <span className="font-serif normal-case italic text-tomato">Mammiti</span>
          </h2>

          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7 text-lg">
            <div className="col-span-2 sm:col-span-1">
              <dt className={label}>Adresa</dt>
              <dd className="mt-2">
                <a href={business.maps.url} {...ext} className={link}>
                  {fullAddress}
                </a>
                <span className="mt-1 block text-base text-muted">{business.address.district}</span>
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className={label}>Radno vreme</dt>
              <dd className="mt-2">
                {business.hours.label}
                <span className="block">
                  {business.hours.open} – {business.hours.close}
                </span>
              </dd>
            </div>
            <div>
              <dt className={label}>Rezervacije</dt>
              <dd className="mt-2">
                <a href={business.phone.href} className={link}>
                  {business.phone.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className={label}>Instagram</dt>
              <dd className="mt-2">
                <a href={business.instagram.url} {...ext} className={link}>
                  {business.instagram.handle}
                </a>
              </dd>
            </div>
          </dl>
          <p className="mt-7 text-muted">Ljubimci su dobrodošli.</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href={business.wolt.url} className="w-full sm:w-auto">
              Naruči na Wolt-u
            </Button>
            <Button variant="ghost" href={business.phone.href} className="w-full sm:w-auto">
              Pozovi
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative aspect-[4/3] overflow-hidden bg-ink/5 md:aspect-auto md:min-h-[26rem]">
          <iframe
            title={`Mapa: ${business.name}, ${fullAddress}`}
            src={business.maps.embed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 grayscale-[.6] sepia-[.2]"
          />
        </Reveal>
      </div>
    </section>
  );
}
