import { baseURL, person } from "@/resources";
import { getPosts } from "@/utils/utils";
import { getTranslations, setRequestLocale } from "next-intl/server";
import styles from "./AboutPage.module.scss";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "About" });
  const title = `${t("title")} | ${person.name}`;
  const description = t("intro");
  const url = `${baseURL}/${locale}/about/`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      images: [`${baseURL}${person.avatar}`],
    },
  };
}

export default async function About({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "About" });
  const isTr = locale === "tr";

  let projectCount = 10;
  try {
    const posts = getPosts(["src", "app", "[locale]", "work", "projects", locale]);
    if (posts.length > 0) {
      projectCount = posts.length;
    }
  } catch {
    projectCount = 10;
  }

  const techCategories = [
    {
      label: isTr ? "Mobil Geliştirme" : "Mobile Development",
      pills: [
        "Kotlin",
        "Android Native",
        "Jetpack Compose",
        "Material 3",
        "Navigation 3",
        "Room DB",
        "DataStore",
        "Hilt DI",
        "ML Kit",
        "Coroutines & Flow",
      ],
    },
    {
      label: isTr ? "Web & Masaüstü" : "Web & Desktop",
      pills: [
        "Next.js",
        "React",
        "TypeScript",
        "Canvas 2D",
        "Python",
        "Qt6 / PySide6",
        "Tauri",
        "Rust",
        "Linux",
      ],
    },
    {
      label: isTr ? "Yapay Zeka & Geliştirme Araçları" : "AI & Development Tools",
      pills: [
        "Google Gemini",
        "Claude AI",
        "Claude Code",
        "Antigravity IDE",
        "Prompt Engineering",
        "Git & GitHub Actions",
        "Vitest",
      ],
    },
    {
      label: isTr ? "Bulut, Gizlilik & Yayın" : "Cloud, Privacy & Delivery",
      pills: [
        "Google Play Store",
        "Supabase",
        "Firebase Analytics",
        "GitHub Releases",
        "GitHub Pages",
        "Offline-First Sync",
        "Ad-Free Design",
      ],
    },
  ];

  const pillars = [
    {
      title: t("pillar1Title"),
      desc: t("pillar1Desc"),
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
    },
    {
      title: t("pillar2Title"),
      desc: t("pillar2Desc"),
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z" />
          <circle cx="9" cy="14" r="1" />
          <circle cx="15" cy="14" r="1" />
        </svg>
      ),
    },
    {
      title: t("pillar3Title"),
      desc: t("pillar3Desc"),
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      ),
    },
  ];

  const metrics = [
    {
      value: "17",
      label: isTr ? "Herkese Açık Repo" : "Public Repos",
    },
    {
      value: "4",
      label: isTr ? "Play Store Uygulaması" : "Play Store Apps",
    },
    {
      value: String(projectCount),
      label: isTr ? "Vitrin Projesi" : "Showcase Projects",
    },
    {
      value: isTr ? "%100" : "100%",
      label: isTr ? "Reklamsız Play Uygulaması" : "Ad-Free Play Apps",
    },
  ];

  return (
    <div className={styles.container}>
      <section className={styles.topBentoRow}>
        <div className={styles.profileCard}>
          <div className={styles.profileHeader}>
            <div className={styles.avatarWrapper}>
              <img src={person.avatar} alt={person.name} />
            </div>
            <div className={styles.profileInfo}>
              <h1 className={styles.name}>{person.name}</h1>
              <span className={styles.roleBadge}>{t("subtitle")}</span>
              <div className={styles.metaRow}>
                <span className={styles.metaItem}>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                  <span>{person.location}</span>
                </span>
                <span className={styles.metaItem}>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  <span>
                    {t("languages.Turkish")} &amp; {t("languages.English")}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <p className={styles.introText}>{t("intro")}</p>
        </div>

        <aside className={styles.quoteCard}>
          <div>
            <span className={styles.quoteEyebrow}>
              {isTr ? "YAKLAŞIM" : "APPROACH"}
            </span>
            <p className={styles.quoteText}>&ldquo;{t("quote")}&rdquo;</p>
            <p className={styles.poetryText}>— &ldquo;{t("poetry")}&rdquo;</p>
          </div>

          <div className={styles.quickLinksRow}>
            <a
              href="https://github.com/gokcank"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.quickLinkPill}
            >
              <span>GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={`mailto:${person.email}`}
              className={styles.quickLinkPill}
            >
              <span>{isTr ? "E-posta" : "Email"}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </aside>
      </section>

      <section>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionEyebrow}>
              {isTr ? "PRENSİPLER" : "CORE PILLARS"}
            </span>
            <h2 className={styles.sectionTitle}>{t("pillarsTitle")}</h2>
          </div>
        </div>

        <div className={styles.pillarsGrid}>
          {pillars.map((pillar) => (
            <div key={pillar.title} className={styles.pillarCard}>
              <div className={styles.pillarIconBox}>{pillar.icon}</div>
              <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              <p className={styles.pillarDesc}>{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.techSection}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionEyebrow}>
              {isTr ? "ARAÇ SETİ" : "TOOLKIT"}
            </span>
            <h2 className={styles.sectionTitle}>{t("techTitle")}</h2>
          </div>
        </div>

        <div className={styles.techGrid}>
          {techCategories.map((category) => (
            <div key={category.label} className={styles.techCard}>
              <div className={styles.techCategoryLabel}>{category.label}</div>
              <div className={styles.techPills}>
                {category.pills.map((pill) => (
                  <span key={pill} className={styles.techPill}>
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.statsSection}>
        <div className={styles.sectionHeader}>
          <div>
            <span className={styles.sectionEyebrow}>
              {isTr ? "AÇIK KAYNAK & YAYIN" : "METRICS"}
            </span>
            <h2 className={styles.sectionTitle}>{t("githubStatsTitle")}</h2>
          </div>
          <a
            href="https://github.com/gokcank"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.githubProfileLink}
            aria-label="GitHub Profile"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
            <span>github.com/gokcank</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className={styles.nativeStatsGrid}>
          {metrics.map((metric) => (
            <div key={metric.label} className={styles.nativeStatCard}>
              <span className={styles.nativeStatValue}>{metric.value}</span>
              <span className={styles.nativeStatLabel}>{metric.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.statsGrid}>
          <img
            src={`https://streak-stats.demolab.com/?user=gokcank&locale=${locale}&theme=radical&hide_border=true`}
            alt={
              isTr ? "GitHub Aktivite ve Katkı Serisi" : "GitHub Streak Stats"
            }
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
