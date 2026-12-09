import type { Metadata } from "next";
import { baseURL, about, person, work } from "@/resources";
import { JsonLd } from "@/components";
import { Projects } from "@/components/work/Projects";
import { getTranslations, setRequestLocale } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Navigation" });
  const title = `${t("work")} | ${person.name}`;
  const description =
    locale === "tr"
      ? `${person.name} tarafından geliştirilen yapay zeka destekli Android, Linux ve Web projeleri`
      : `AI-Assisted Android, Linux, and Web projects by ${person.name}`;
  const url = `${baseURL}/${locale}${work.path}/`;
  const imageUrl = `${baseURL}${person.avatar}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: person.name,
      images: [{ url: imageUrl }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function Work({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Navigation" });
  const description =
    locale === "tr"
      ? `${person.name} tarafından geliştirilen yapay zeka destekli Android, Linux ve Web projeleri`
      : `AI-Assisted Android, Linux, and Web projects by ${person.name}`;

  return (
    <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "2rem 1.5rem 4rem" }}>
      <JsonLd
        as="webPage"
        baseURL={baseURL}
        path={`/${locale}${work.path}/`}
        title={t("work")}
        description={description}
        image={`${baseURL}${person.avatar}`}
        author={{
          name: person.name,
          url: `${baseURL}/${locale}${about.path}/`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <h1
        style={{
          textAlign: "center",
          fontSize: "2.25rem",
          fontWeight: 700,
          margin: "0 0 2rem",
          color: "var(--text-heading)",
        }}
      >
        {t("work")}
      </h1>
      <Projects locale={locale} />
    </div>
  );
}
