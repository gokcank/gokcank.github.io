import type { Metadata } from "next";
import Link from "next/link";
import { home, about, person, baseURL } from "@/resources";
import { Hero, JsonLd } from "@/components";
import { Projects } from "@/components/work/Projects";
import { getPosts } from "@/utils/utils";
import { getTranslations, setRequestLocale } from "next-intl/server";
import styles from "./HomePage.module.scss";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Navigation" });
  const tHome = await getTranslations({ locale, namespace: "Home" });
  const title = `${t("home")} | ${person.name}`;
  const description = tHome("headline");
  const url = `${baseURL}/${locale}/`;
  const imageUrl = `${baseURL}${home.image}`;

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

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tHome = await getTranslations({ locale, namespace: "Home" });
  const tAbout = await getTranslations({ locale, namespace: "About" });

  let projectCount = 10;
  try {
    const posts = getPosts(["src", "app", "[locale]", "work", "projects", locale]);
    if (posts.length > 0) {
      projectCount = posts.length;
    }
  } catch {
    // keep default fallback count
  }

  const statsLabels = {
    playStore: tHome("stats.playStore"),
    showcase: tHome("stats.showcase"),
    publicRepos: tHome("stats.publicRepos"),
    adFree: tHome("stats.adFree"),
  };

  return (
    <div className={styles.pageContainer}>
      <JsonLd
        as="webPage"
        baseURL={baseURL}
        path={`/${locale}/`}
        title={tHome("headline")}
        description={tHome("headline")}
        image={`${baseURL}${person.avatar}`}
        author={{
          name: person.name,
          url: `${baseURL}/${locale}${about.path}/`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Hero
        locale={locale}
        headline={tHome("headline")}
        roleLine={tHome("roleLine")}
        allProjectsLabel={tHome("allProjects")}
        aboutLabel={tAbout("title")}
        projectCount={projectCount}
        statsLabels={statsLabels}
        featuredProjectLabel={
          home.featured.display ? tHome("featuredBadge") : undefined
        }
        featuredProjectHref={
          home.featured.display ? home.featured.href : undefined
        }
      />
      <section className={styles.showcaseSection}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionEyebrow}>
              {tHome("sectionEyebrow")}
            </span>
            <h2 className={styles.sectionTitle}>
              {tHome("featuredSectionTitle")}
            </h2>
          </div>
          <Link href={`/${locale}/work/`} className={styles.viewAllLink}>
            <span>{tHome("viewAll")}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <Projects range={[1, 6]} locale={locale} spotlightFirst />
      </section>
    </div>
  );
}
