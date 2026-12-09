import type { Metadata } from "next";
import { baseURL, about, person, work } from "@/resources";
import { JsonLd } from "@/components";
import { WorkCatalog } from "@/components/work/WorkCatalog";
import {
  PROJECT_ICON_MAP,
  ProjectSummaryItem,
  getProjectPlatform,
  isMutedStatusSlug,
  sortRawProjects,
} from "@/components/work/projectCatalog";
import { getPosts } from "@/utils/utils";
import { getTranslations, setRequestLocale } from "next-intl/server";
import styles from "./WorkPage.module.scss";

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
  const tNav = await getTranslations({ locale, namespace: "Navigation" });
  const tWork = await getTranslations({ locale, namespace: "Work" });

  let rawPosts = getPosts(["src", "app", "[locale]", "work", "projects", locale]);
  if (!rawPosts || rawPosts.length === 0) {
    rawPosts = getPosts(["src", "app", "[locale]", "work", "projects", "en"]);
  }

  const projects: ProjectSummaryItem[] = sortRawProjects(rawPosts).map(
    (post) => ({
      slug: post.slug,
      platform: getProjectPlatform(post.slug),
      title: post.metadata.title,
      summary: post.metadata.summary,
      tag: post.metadata.tag,
      link: post.metadata.link,
      publishedAt: post.metadata.publishedAt,
      icon: PROJECT_ICON_MAP[post.slug],
      mutedTag: isMutedStatusSlug(post.slug),
    }),
  );

  const labels = {
    filterAll: tWork("filterAll"),
    filterAndroid: tWork("filterAndroid"),
    filterLinux: tWork("filterLinux"),
    filterWeb: tWork("filterWeb"),
    emptyState: tWork("emptyState"),
    caseStudyLabel: locale === "tr" ? "Detayları İncele" : "Read case study",
    viewProjectLabel: locale === "tr" ? "Projeyi Gör" : "View project",
  };

  return (
    <div className={styles.pageContainer}>
      <JsonLd
        as="webPage"
        baseURL={baseURL}
        path={`/${locale}${work.path}/`}
        title={tNav("work")}
        description={tWork("subtitle")}
        image={`${baseURL}${person.avatar}`}
        author={{
          name: person.name,
          url: `${baseURL}/${locale}${about.path}/`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <header className={styles.editorialHeader}>
        <span className={styles.eyebrow}>
          {`${projects.length} ${tWork("eyebrowSuffix")}`}
        </span>
        <h1 className={styles.title}>{tWork("title")}</h1>
        <p className={styles.subtitle}>{tWork("subtitle")}</p>
      </header>

      <WorkCatalog projects={projects} locale={locale} labels={labels} />
    </div>
  );
}
