import { business, fullAddress } from "@/data/business";
import { navLinks } from "@/data/nav";
import { Logo } from "./Logo";

export function Footer() {
  const col = "text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-paper/45";
  return (
    <footer className="relative overflow-hidden bg-ink pt-20 pb-28 text-paper md:pb-10">
      <div aria-hidden className="mosaic pointer-events-none absolute -top-44 -right-44 h-80 w-80 rounded-full text-tomato/25" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo size={96} className="mb-8" />
            <p className="max-w-sm font-serif text-3xl leading-tight italic">Dobar ukus se pamti. Vidimo se uz omiljenu pizzu.</p>
          </div>
          <nav aria-label="Brza navigacija" className="lg:col-span-2 lg:col-start-7">
            <p className={col}>Navigacija</p>
            <ul className="mt-5 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-crust">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-2">
            <p className={col}>Kontakt</p>
            <address className="mt-5 space-y-2.5 not-italic">
              <a href={business.maps.url} target="_blank" rel="noopener noreferrer" className="block transition-colors hover:text-crust">
                {fullAddress}
              </a>
              <a href={business.phone.href} className="block transition-colors hover:text-crust">
                {business.phone.display}
              </a>
            </address>
          </div>
          <div className="lg:col-span-2">
            <p className={col}>Radno vreme</p>
            <p className="mt-5">
              {business.hours.label}
              <br />
              {business.hours.open} – {business.hours.close}
            </p>
            <a href={business.instagram.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-crust transition-colors hover:text-paper">
              {business.instagram.handle} ↗
            </a>
          </div>
        </div>

        <p aria-hidden className="mt-20 font-serif text-[23vw] leading-[0.8] tracking-[-0.03em] text-paper italic select-none xl:text-[24rem]">
          Mammita<span className="text-tomato">.</span>
        </p>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-paper/15 pt-6 text-xs text-paper/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {business.name}. Sva prava zadržana.</p>
          <p className="uppercase tracking-[0.25em]">{business.tagline} · Beograd</p>
          <a href="#pocetna" className="transition-colors hover:text-paper">
            Nazad na vrh ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
