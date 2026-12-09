import { Column, Meta, Schema } from "@once-ui-system/core";
import { baseURL, about, person, work } from "@/resources";
import { Projects } from "@/components/work/Projects";
import { getTranslations, setRequestLocale } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Navigation' });
  const description = locale === "tr"
    ? `${person.name} tarafından geliştirilen yapay zeka destekli Android, Linux ve Web projeleri`
    : `AI-Assisted Android, Linux, and Web projects by ${person.name}`;
  return Meta.generate({
    title: `${t('work')} | ${person.name}`,
    description,
    baseURL: baseURL,
    image: person.avatar,
    path: `/${locale}${work.path}/`,
  });
}

export default async function Work({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Navigation' });
  const description = locale === "tr"
    ? `${person.name} tarafından geliştirilen yapay zeka destekli Android, Linux ve Web projeleri`
    : `AI-Assisted Android, Linux, and Web projects by ${person.name}`;

  return (
    <Column maxWidth="m" paddingTop="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={`/${locale}${work.path}/`}
        title={t('work')}
        description={description}
        image={`${baseURL}${person.avatar}`}
        author={{
          name: person.name,
          url: `${baseURL}/${locale}${about.path}/`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <h1 style={{ textAlign: "center", fontSize: "2.25rem", fontWeight: 700, margin: "1rem 0 2rem", color: "var(--text-heading)" }}>
        {t('work')}
      </h1>
      <Projects locale={locale} />
    </Column>
  );
}
