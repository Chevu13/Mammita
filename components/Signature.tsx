import Image from "next/image";
import { signatureItems } from "@/data/menu";
import { img } from "@/lib/images";
import { business } from "@/data/business";
import { Eyebrow, Reveal, SplitLines } from "./ui";

// Editorijalni raspored: svaki potpis ima svoj ritam umesto identičnih kartica.
const layouts = [
  { wrap: "lg:col-span-12 lg:grid lg:grid-cols-12 lg:items-end lg:gap-10", fig: "lg:col-span-8 aspect-[16/10]", text: "lg:col-span-4 lg:pb-6" },
  { wrap: "lg:col-span-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:mt-10", fig: "lg:col-span-7 lg:col-start-6 lg:order-2 aspect-[4/3]", text: "lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:pl-10" },
  { wrap: "lg:col-span-4", fig: "aspect-[5/4]", text: "" },
  { wrap: "lg:col-span-4 lg:mt-28", fig: "aspect-[5/4]", text: "" },
  { wrap: "lg:col-span-4 lg:mt-12", fig: "aspect-[5/4]", text: "" },
];

export function Signature() {
  return (
    <section aria-labelledby="potpisi-naslov" className="relative bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-16 grid gap-8 md:mb-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow className="mb-6 text-tomato">Potpisi kuće</Eyebrow>
            <SplitLines
              id="potpisi-naslov"
              lines={[
                "Pizze koje",
                <span key="b">
                  se <span className="font-serif normal-case italic text-tomato">pamte</span>.
                </span>,
              ]}
              className="font-display text-[clamp(3.2rem,9vw,8rem)] leading-[0.9] uppercase"
            />
          </div>
          <Reveal className="max-w-sm text-lg leading-relaxed text-ink-soft lg:col-span-4 lg:justify-self-end">
            Vaši favoriti iz naše peći na drva — od Mortadele sa pistaćima do nove Capra Blu sa borovnicama i medom.
          </Reveal>
        </div>

        <div className="grid gap-20 md:gap-24 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24">
          {signatureItems.map((item, i) => {
            const l = layouts[i] ?? layouts[2];
            return (
              <Reveal key={item.id} className={l.wrap} delay={i > 1 ? (i - 2) * 0.1 : 0}>
                <figure className={`group relative overflow-hidden bg-ink ${l.fig}`}>
                  <Image
                    src={img[item.image!]}
                    alt={`Pizza ${item.name}`}
                    fill
                    placeholder="blur"
                    sizes={i < 2 ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, 100vw"}
                    className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]"
                  />
                  {item.tags && (
                    <figcaption className="absolute top-4 left-4 bg-paper px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.22em] text-ink">
                      {item.tags[0]}
                    </figcaption>
                  )}
                </figure>
                <div className={`mt-6 ${l.text}`}>
                  <p className="font-serif text-xl italic text-tomato">N° {String(i + 1).padStart(2, "0")}</p>
                  <h3 className={`mt-1 font-display uppercase leading-[0.95] ${i < 2 ? "text-[clamp(2.6rem,5vw,4.5rem)]" : "text-[2.4rem]"}`}>{item.name}</h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-ink-soft">{item.ingredients}</p>
                  <div className="mt-6 flex items-center gap-5">
                    <a
                      href={business.wolt.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Naruči ${item.name} na Wolt-u`}
                      className="inline-flex min-h-11 items-center bg-ink px-5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-tomato"
                    >
                      Naruči na Wolt-u ↗
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
