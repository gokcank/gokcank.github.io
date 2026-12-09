import {
  Column,
  Schema,
  Meta,
} from "@once-ui-system/core";
import { home, about, person, baseURL } from "@/resources";
import { Hero } from "@/components";
import { Projects } from "@/components/work/Projects";
import { getTranslations, setRequestLocale } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Navigation' });
  const tHome = await getTranslations({ locale, namespace: 'Home' });
  return Meta.generate({
    title: `${t('home')} | ${person.name}`,
    description: tHome('headline'),
    baseURL: baseURL,
    path: `/${locale}/`,
    image: home.image,
  });
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tHome = await getTranslations({ locale, namespace: 'Home' });
  const tAbout = await getTranslations({ locale, namespace: 'About' });

  return (
    <Column maxWidth="m" gap="xl" paddingY="12" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={`/${locale}/`}
        title={tHome('headline')}
        description={tHome('headline')}
        image={`${baseURL}${person.avatar}`}
        author={{
          name: person.name,
          url: `${baseURL}/${locale}${about.path}/`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Hero
        locale={locale}
        headline={tHome('headline')}
        allProjectsLabel={tHome('allProjects')}
        aboutLabel={tAbout('title')}
        featuredProjectLabel={home.featured.display ? tHome('featuredProject') : undefined}
        featuredProjectHref={home.featured.display ? home.featured.href : undefined}
      />
      <div style={{ width: "100%", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 1rem 1rem", borderBottom: "1px solid var(--border)", marginBottom: "1.5rem" }}>
          <h2 style={{ fontSize: "1.35rem", fontWeight: 600, margin: 0, color: "var(--text-heading)" }}>
            {tHome('featuredSectionTitle')}
          </h2>
          <a href={`/${locale}/work/`} style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--accent)", textDecoration: "none" }}>
            {locale === "tr" ? "Tümünü Gör →" : "View All →"}
          </a>
        </div>
        <Projects range={[1, 6]} locale={locale} />
      </div>
    </Column>
  );
}
