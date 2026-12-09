import Link from "next/link";
import Image from "next/image";
import { person, about } from "@/resources";
import styles from "./Hero.module.scss";

interface HeroStatsLabels {
  playStore: string;
  showcase: string;
  publicRepos: string;
  adFree: string;
}

interface HeroProps {
  locale: string;
  headline: string;
  roleLine: string;
  allProjectsLabel: string;
  aboutLabel: string;
  projectCount: number;
  statsLabels: HeroStatsLabels;
  featuredProjectLabel?: string;
  featuredProjectHref?: string;
}

export const Hero: React.FC<HeroProps> = ({
  locale,
  headline,
  roleLine,
  allProjectsLabel,
  aboutLabel,
  projectCount,
  statsLabels,
  featuredProjectLabel,
  featuredProjectHref,
}) => {
  const stats = [
    { value: "4", label: statsLabels.playStore },
    { value: String(projectCount), label: statsLabels.showcase },
    { value: "17", label: statsLabels.publicRepos },
    { value: locale === "tr" ? "%100" : "100%", label: statsLabels.adFree },
  ];

  const featuredHref = featuredProjectHref
    ? `/${locale}${featuredProjectHref.endsWith("/") ? featuredProjectHref : `${featuredProjectHref}/`}`
    : undefined;

  return (
    <section className={styles.heroSection}>
      {featuredProjectLabel && featuredHref ? (
        <Link href={featuredHref} className={styles.badge}>
          <span className={styles.badgeDot} />
          <span>{featuredProjectLabel}</span>
          <svg
            className={styles.badgeArrow}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      ) : (
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          <span>{person.role}</span>
        </div>
      )}

      <h1 className={styles.title}>{person.name}</h1>

      <p className={styles.roleLine}>{roleLine}</p>

      <p className={styles.description}>{headline}</p>

      <div className={styles.actions}>
        <Link href={`/${locale}/work/`} className={styles.primaryBtn}>
          <span>{allProjectsLabel}</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>

        <Link href={`/${locale}/about/`} className={styles.secondaryBtn}>
          {about.avatar.display && (
            <Image
              src={person.avatar}
              alt={person.name}
              width={22}
              height={22}
              className={styles.avatarMini}
            />
          )}
          <span>{aboutLabel}</span>
        </Link>
      </div>

      <div className={styles.statsGrid}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.statTile}>
            <span className={styles.statValue}>{stat.value}</span>
            <span className={styles.statLabel}>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
