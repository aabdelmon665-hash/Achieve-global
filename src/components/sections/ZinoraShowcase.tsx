import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { ZinoraQuoteButton } from "./ZinoraQuoteButton";

const packs = ["bbq", "honey", "cheese", "oregano"] as const;
const catalogueLang: Record<Locale, string> = { en: "EN", tr: "TR", ar: "AR" };

/** Product section for the company's own brand, ZINORA: packs, specifications and quote. */
export function ZinoraShowcase({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const s = dict.food.showcase;
  return (
    <section id="zinora" aria-labelledby="zinora-title" className="scroll-mt-24 border-y border-line bg-white py-16 lg:py-24">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2">
              {packs.map((p, i) => (
                <li key={p} className="flex flex-col items-center rounded-sm bg-mist px-3 pt-5 pb-4">
                  {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static files, no runtime optimizer */}
                  <img
                    src={`/images/zinora/${p}.webp`}
                    alt={`ZINORA Rice Chips — ${s.flavours[i]}, 60 g`}
                    width={560}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full max-w-[210px] drop-shadow-[0_12px_18px_rgba(20,36,58,0.18)]"
                  />
                  <p className="mt-3 text-center text-sm font-semibold text-navy-900">{s.flavours[i]}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <p className="eyebrow">{s.eyebrow}</p>
            <h2 id="zinora-title" className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              {s.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-muted">{s.text}</p>

            <h3 className="mt-10 text-sm font-semibold tracking-[0.14em] text-gold-ink uppercase">{s.specsTitle}</h3>
            <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
              {s.specs.map((row) => (
                <div key={row.label} className="grid grid-cols-5 gap-4 py-2.5">
                  <dt className="col-span-2 text-ink-muted">{row.label}</dt>
                  <dd className="col-span-3 font-medium text-navy-900">{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">{s.specsNote}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.orderNote}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ZinoraQuoteButton>{s.cta}</ZinoraQuoteButton>
              <a
                href={`https://www.zinora.com.tr/ZINORA-Catalogue-2026-${catalogueLang[locale]}.pdf`}
                target="_blank"
                rel="noopener"
                className="text-sm font-semibold text-navy-900 underline underline-offset-4 hover:text-gold-ink"
              >
                {s.catalogue}
              </a>
              <a
                href="https://www.zinora.com.tr/"
                target="_blank"
                rel="noopener"
                className="text-sm font-semibold text-navy-900 underline underline-offset-4 hover:text-gold-ink"
              >
                {s.website}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
