import type { Metadata } from "next";
import Image from "next/image";
import { getDictionary } from "@/i18n/get-dictionary";
import { resolveLocale } from "@/lib/locale-params";
import { pageMetadata } from "@/lib/seo";
import { crumbsFor } from "@/lib/crumbs";
import { products } from "@/content/products";
import { PageHero } from "@/components/sections/PageHero";
import { DivisionHeroVisual } from "@/components/sections/DivisionHeroVisual";
import { ServiceList } from "@/components/sections/ServiceList";
import { Notice } from "@/components/sections/Notice";
import { CtaBand } from "@/components/sections/CtaBand";
import { InquirySection } from "@/components/forms/InquirySection";
import { ButtonLink } from "@/components/ui/Button";
import { ZinoraShowcase } from "@/components/sections/ZinoraShowcase";
import { Icon } from "@/components/ui/Icon";

type Props = PageProps<"/[locale]/food-trading-export">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return pageMetadata({ locale, route: "food", title: d.food.meta.title, description: d.food.meta.description });
}

export default async function FoodPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const p = dict.food;

  return (
    <>
      <PageHero
        eyebrow={p.hero.eyebrow}
        title={p.hero.title}
        text={p.hero.text}
        crumbs={crumbsFor(locale, dict, "food", dict.nav.food)}
        crumbLabel={dict.nav.breadcrumb}
        aside={<DivisionHeroVisual division="food" locale={locale} caption={p.showcase.caption} />}
      >
        <ButtonLink href="#inquiry" variant="gold" arrow>{p.hero.cta}</ButtonLink>
      </PageHero>

      <section aria-labelledby="options-title" className="py-16 lg:py-20">
        <div className="container-page">
          <h2 id="options-title" className="text-3xl font-semibold tracking-tight">{p.options.title}</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {p.options.items.map((opt, i) => (
              <li key={opt.title}>
                <a
                  href={i === 0 ? "#zinora" : "#inquiry"}
                  className={`group flex h-full flex-col border border-line bg-white p-7 transition-shadow hover:shadow-xl hover:shadow-navy-900/8 ${i === 0 ? "border-t-2 border-t-gold" : "border-t-2 border-t-navy-900"}`}
                >
                  <h3 className="text-xl font-semibold">{opt.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-ink-muted">{opt.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-900">
                    {opt.cta}
                    <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ZinoraShowcase locale={locale} dict={dict} />

      <section aria-labelledby="services-title" className="py-20 lg:py-24">
        <div className="container-page">
          <h2 id="services-title" className="mb-10 text-2xl font-semibold tracking-tight">{p.sectionsTitle}</h2>
          <ServiceList items={p.items} />
          <div className="mt-10">
            <Notice title={p.compliance.title}>{p.compliance.text}</Notice>
          </div>
        </div>
      </section>

      {products.length > 0 && (
        <section aria-labelledby="catalog-title" className="py-20 lg:py-24">
          <div className="container-page">
            <h2 id="catalog-title" className="text-3xl font-semibold tracking-tight">{p.catalog.title}</h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <li key={product.id} className="flex flex-col border border-line bg-white">
                  <div className="relative aspect-square bg-mist">
                    <Image src={product.image} alt={product.imageAlt[locale]} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-contain p-6" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold tracking-wider text-gold-ink uppercase">{product.category[locale]}</p>
                    <h3 className="mt-2 text-lg font-semibold">{product.name[locale]}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{product.description[locale]}</p>
                    <dl className="mt-4 space-y-1 border-t border-line pt-4 text-sm">
                      <div><dt className="inline text-ink-muted">{p.catalog.producedBy}: </dt><dd className="inline">{product.producer[locale]}</dd></div>
                      {product.packaging && <div><dt className="inline text-ink-muted">{p.catalog.packaging}: </dt><dd className="inline">{product.packaging[locale]}</dd></div>}
                      {product.certifications?.length ? <div><dt className="inline text-ink-muted">{p.catalog.certifications}: </dt><dd className="inline">{product.certifications.join(", ")}</dd></div> : null}
                    </dl>
                    {product.specSheet && (
                      <a href={product.specSheet} className="mt-4 text-sm font-semibold text-navy-900 underline underline-offset-4">{p.catalog.specSheet}</a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <InquirySection
        locale={locale}
        dict={dict}
        formType="food"
        title={p.form.title}
        intro={p.form.intro}
        submitLabel={p.form.submit}
        recipient="exports"
      />

      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
