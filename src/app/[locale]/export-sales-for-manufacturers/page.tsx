import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import { resolveLocale } from "@/lib/locale-params";
import { pageMetadata } from "@/lib/seo";
import { crumbsFor } from "@/lib/crumbs";
import { href } from "@/lib/paths";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceList } from "@/components/sections/ServiceList";
import { CtaBand } from "@/components/sections/CtaBand";
import { InquirySection } from "@/components/forms/InquirySection";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

type Props = PageProps<"/[locale]/export-sales-for-manufacturers">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return pageMetadata({ locale, route: "producers", title: d.producers.meta.title, description: d.producers.meta.description });
}

export default async function ProducersPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const p = dict.producers;

  return (
    <>
      <PageHero
        eyebrow={p.hero.eyebrow}
        title={p.hero.title}
        text={p.hero.text}
        crumbs={crumbsFor(locale, dict, "producers", dict.nav.producers)}
        crumbLabel={dict.nav.breadcrumb}
      >
        <ButtonLink href="#inquiry" variant="gold" arrow>{p.hero.cta}</ButtonLink>
      </PageHero>

      <section aria-labelledby="problem-title" className="py-16 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <h2 id="problem-title" className="text-3xl font-semibold tracking-tight lg:col-span-4">{p.problem.title}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {p.problem.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 border border-line bg-mist p-5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true" />
                <span className="leading-relaxed text-charcoal">{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="network-title" className="on-dark bg-navy-900 py-16 text-white lg:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow">{p.network.eyebrow}</p>
            <h2 id="network-title" className="mt-4 text-3xl font-semibold tracking-tight !text-white sm:text-4xl">{p.network.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75">{p.network.text}</p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {p.network.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 border border-line-dark bg-white/5 p-5">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span className="leading-relaxed text-white/90">{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="services-title" className="py-16 lg:py-20">
        <div className="container-page">
          <h2 id="services-title" className="mb-10 text-2xl font-semibold tracking-tight">{p.servicesTitle}</h2>
          <ServiceList items={p.items} />
          <p className="mt-8 flex items-start gap-3 text-ink-muted">
            <Icon name="globe" className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" />
            <span><strong className="text-navy-900">{p.markets.title}:</strong> {p.markets.text}</span>
          </p>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="border-t border-line bg-mist py-16 lg:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="steps-title" className="text-3xl font-semibold tracking-tight">{p.steps.title}</h2>
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {p.steps.items.map((step, i) => (
                <li key={step.title} className="border-t-2 border-navy-900 bg-white p-6">
                  <span className="font-display text-3xl font-light text-gold tabular-nums" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="border-s-2 border-gold bg-white p-8 lg:col-span-5">
            <h2 className="text-2xl font-semibold tracking-tight">{p.example.title}</h2>
            <p className="mt-4 leading-relaxed text-ink-muted">{p.example.text}</p>
            <div className="mt-6">
              <ButtonLink href={href(locale, "food", "zinora")} variant="outline" arrow>{p.example.cta}</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <InquirySection
        locale={locale}
        dict={dict}
        formType="producer"
        title={p.form.title}
        intro={p.form.intro}
        submitLabel={p.form.submit}
        recipient="general"
      />

      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
