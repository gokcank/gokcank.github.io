import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { getPosts } from "@/utils/utils";
import { CustomMDX, JsonLd } from "@/components";
import { Projects } from "@/components/work/Projects";
import {
  PROJECT_ICON_MAP,
  getProjectPlatform,
} from "@/components/work/projectCatalog";
import { baseURL, about, person, work } from "@/resources";
import styles from "./ProjectDetail.module.scss";

const DEFAULT_LINKS: Record<string, string> = {
  "fake-hunter": "https://github.com/gokcank/Fake-Hunter",
  curalis: "https://github.com/gokcank/Curalis",
  evir: "https://gokcank.github.io/evir/",
  "ebru-studio": "https://gokcank.github.io/ebru-studio/",
  nucleus: "https://gokcank.github.io/Nucleus/",
  satsort: "https://github.com/gokcank/SatSort",
  triviaquiz:
    "https://play.google.com/store/apps/details?id=com.gokcank.triviaquiz",
  notesassistant: "https://github.com/gokcank/NotesAssistant",
  astroyorum:
    "https://play.google.com/store/apps/details?id=com.gokcank.astroyorum",
  optidoc: "https://play.google.com/store/apps/details?id=com.gokcank.optidoc",
  valutarate:
    "https://play.google.com/store/apps/details?id=com.gokcank.valutarate",
};

const PROJECT_STATUS_MAP: Record<string, { tr: string; en: string }> = {
  "fake-hunter": { tr: "v1.1.0 · Aktif", en: "v1.1.0 · Active" },
  curalis: { tr: "v1.11.1 · Aktif", en: "v1.11.1 · Active" },
  evir: { tr: "Canlı Web · Aktif", en: "Live Web · Active" },
  "ebru-studio": { tr: "Canlı Web · Aktif", en: "Live Web · Active" },
  valutarate: { tr: "v1.3.1 · Aktif", en: "v1.3.1 · Active" },
  optidoc: { tr: "v1.3.2 · Aktif", en: "v1.3.2 · Active" },
  astroyorum: { tr: "v1.1.4 · Aktif", en: "v1.1.4 · Active" },
  triviaquiz: { tr: "v1.2.2 · Aktif", en: "v1.2.2 · Active" },
  satsort: { tr: "v1.1.0 · Aktif", en: "v1.1.0 · Active" },
  nucleus: { tr: "Arşivlendi", en: "Archived" },
  notesassistant: { tr: "Askıda", en: "Paused" },
};

const PLATFORM_LABELS = {
  android: { tr: "Android", en: "Android" },
  linux: { tr: "Linux Masaüstü", en: "Linux Desktop" },
  web: { tr: "Web", en: "Web" },
} as const;

export async function generateStaticParams(): Promise<
  { locale: string; slug: string }[]
> {
  const locales = ["tr", "en"];
  const params: { locale: string; slug: string }[] = [];

  for (const locale of locales) {
    const posts = getPosts(["src", "app", "[locale]", "work", "projects", locale]);
    for (const post of posts) {
      params.push({
        locale,
        slug: post.slug,
      });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string | string[] }>;
}): Promise<Metadata> {
  const { locale = "en", slug } = await params;
  const slugPath = Array.isArray(slug) ? slug.join("/") : slug || "";

  let posts: any[] = [];
  try {
    posts = getPosts(["src", "app", "[locale]", "work", "projects", locale]);
  } catch {
    posts = [];
  }
  if (!posts || posts.length === 0) {
    posts = getPosts(["src", "app", "[locale]", "work", "projects", "en"]);
  }

  const post = posts.find((p) => p.slug === slugPath);
  if (!post) return {};

  const ogImage = `${baseURL}${PROJECT_ICON_MAP[post.slug] || person.avatar}`;

  return {
    title: `${post.metadata.title} | ${person.name}`,
    description: post.metadata.summary,
    alternates: {
      canonical: `${baseURL}/${locale}/work/${post.slug}/`,
    },
    openGraph: {
      title: `${post.metadata.title} | ${person.name}`,
      description: post.metadata.summary,
      url: `${baseURL}/${locale}/work/${post.slug}/`,
      siteName: person.name,
      images: [
        {
          url: ogImage,
          width: 800,
          height: 600,
          alt: post.metadata.title,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.metadata.title} | ${person.name}`,
      description: post.metadata.summary,
      images: [ogImage],
    },
  };
}

function getActionLabel(link: string, isTr: boolean): string {
  if (link.includes("play.google.com")) {
    return isTr ? "Google Play'de Gör" : "View on Google Play";
  }
  if (
    link.includes("github.io/ebru-studio") ||
    link.includes("github.io/evir")
  ) {
    return isTr ? "Canlı Uygulamayı Aç" : "Open Live App";
  }
  if (link.includes("github.io/Nucleus")) {
    return isTr ? "Canlı Web Vitrini" : "Live Web Showcase";
  }
  return isTr ? "GitHub'da İncele" : "View on GitHub";
}

function getDistributionLabel(link: string): string {
  if (link.includes("play.google.com")) return "Google Play Store";
  if (link.includes("github.io")) return "GitHub Pages";
  return "GitHub";
}

export default async function Project({
  params,
}: {
  params: Promise<{ locale: string; slug: string | string[] }>;
}) {
  const { locale = "en", slug } = await params;
  const slugPath = Array.isArray(slug) ? slug.join("/") : slug || "";
  const isTr = locale === "tr";

  let posts: any[] = [];
  try {
    posts = getPosts(["src", "app", "[locale]", "work", "projects", locale]);
  } catch {
    posts = [];
  }
  if (!posts || posts.length === 0) {
    posts = getPosts(["src", "app", "[locale]", "work", "projects", "en"]);
  }

  const post = posts.find((p) => p.slug === slugPath);

  if (!post) {
    notFound();
  }

  const icon = PROJECT_ICON_MAP[post.slug];
  const platformKey = getProjectPlatform(post.slug);
  const platformLabel =
    PLATFORM_LABELS[platformKey][isTr ? "tr" : "en"];
  const statusEntry = PROJECT_STATUS_MAP[post.slug];
  const statusLabel = statusEntry
    ? statusEntry[isTr ? "tr" : "en"]
    : post.metadata.publishedAt;
  const externalLink = post.metadata.link || DEFAULT_LINKS[post.slug];
  const actionLabel = externalLink ? getActionLabel(externalLink, isTr) : "";
  const distributionLabel = externalLink
    ? getDistributionLabel(externalLink)
    : "GitHub";

  const specs = [
    {
      label: isTr ? "Platform" : "Platform",
      value: platformLabel,
    },
    {
      label: isTr ? "Durum" : "Status",
      value: statusLabel,
    },
    ...(post.metadata.tag
      ? [
          {
            label: isTr ? "Teknoloji" : "Stack",
            value: post.metadata.tag,
          },
        ]
      : []),
    {
      label: isTr ? "Dağıtım" : "Distribution",
      value: distributionLabel,
    },
    {
      label: isTr ? "Tarih" : "Updated",
      value: post.metadata.publishedAt,
    },
    {
      label: isTr ? "Yaklaşım" : "Model",
      value: isTr ? "AI-Assisted · Reklamsız" : "AI-Assisted · Ad-Free",
    },
  ];

  return (
    <main className={styles.pageContainer}>
      <JsonLd
        as="blogPosting"
        baseURL={baseURL}
        path={`/${locale}${work.path}/${post.slug}/`}
        title={post.metadata.title}
        description={post.metadata.summary}
        datePublished={post.metadata.publishedAt}
        dateModified={post.metadata.publishedAt}
        image={post.metadata.image || `${baseURL}${icon || person.avatar}`}
        author={{
          name: person.name,
          url: `${baseURL}/${locale}${about.path}/`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <Link href={`/${locale}/work/`} className={styles.breadcrumb}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
        <span>{isTr ? "Projeler" : "Projects"}</span>
      </Link>

      <header className={styles.heroCard}>
        <div className={styles.heroTopRow}>
          <div className={styles.heroLeft}>
            {icon && (
              <Image
                src={icon}
                alt={post.metadata.title}
                width={64}
                height={64}
                className={styles.appIcon}
                unoptimized
              />
            )}
            <div className={styles.heroTitleGroup}>
              {post.metadata.tag && (
                <span className={styles.tag}>{post.metadata.tag}</span>
              )}
              <h1 className={styles.title}>{post.metadata.title}</h1>
            </div>
          </div>

          {externalLink && (
            <a
              href={externalLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.actionBtn}
            >
              <span>{actionLabel}</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          )}
        </div>

        {post.metadata.summary && (
          <p className={styles.heroSummary}>{post.metadata.summary}</p>
        )}
      </header>

      {post.metadata.images && post.metadata.images.length > 0 && (
        <section
          className={styles.screenshotsSection}
          aria-label={isTr ? "Ekran Görüntüleri" : "Screenshots"}
        >
          <span className={styles.sectionEyebrow}>
            {isTr ? "EKRAN GÖRÜNTÜLERİ" : "GALLERY"}
          </span>
          <h2 className={styles.screenshotsHeading}>
            {isTr ? "Ekran Görüntüleri" : "Screenshots"}
          </h2>
          <div
            className={
              post.metadata.images.length === 1
                ? styles.screenshotsSingle
                : styles.screenshotsGrid
            }
            data-count={post.metadata.images.length}
          >
            {post.metadata.images.map((src: string, idx: number) => (
              <a
                key={src}
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.screenshotCard}
              >
                <img
                  src={src}
                  alt={`${post.metadata.title} ${isTr ? "ekran görüntüsü" : "screenshot"} ${idx + 1}`}
                  loading="lazy"
                  className={styles.screenshotImg}
                />
              </a>
            ))}
          </div>
        </section>
      )}

      <div className={styles.contentLayout}>
        <article className={styles.articleBody}>
          <CustomMDX source={post.content} />
        </article>

        <aside
          className={styles.specsSidebar}
          aria-label={isTr ? "Teknik Künye" : "Technical Specs"}
        >
          <span className={styles.sectionEyebrow}>
            {isTr ? "ÖZET" : "SPECS"}
          </span>
          <h2 className={styles.specsTitle}>
            {isTr ? "Teknik Künye" : "Technical Specs"}
          </h2>
          <dl className={styles.specsList}>
            {specs.map((spec) => (
              <div key={spec.label} className={styles.specRow}>
                <dt className={styles.specLabel}>{spec.label}</dt>
                <dd className={styles.specValue}>{spec.value}</dd>
              </div>
            ))}
          </dl>

          {externalLink && (
            <a
              href={externalLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.sidebarActionBtn}
            >
              <span>{actionLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </aside>
      </div>

      <section className={styles.relatedSection}>
        <span className={styles.sectionEyebrow}>
          {isTr ? "KEŞFETMEYE DEVAM ET" : "MORE PROJECTS"}
        </span>
        <h2 className={styles.relatedHeading}>
          {isTr ? "Diğer Projeler" : "Other Projects"}
        </h2>
        <Projects exclude={[post.slug]} range={[1, 2]} locale={locale} />
      </section>
    </main>
  );
}
