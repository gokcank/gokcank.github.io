"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import { routes, person } from "@/resources";
import { ThemeToggle } from "./ThemeToggle";
import { LocaleSwitcher } from "./LocaleSwitcher";
import styles from "./Header.module.scss";

type TimeDisplayProps = {
  timeZone: string;
  locale?: string;
};

const TimeDisplay: React.FC<TimeDisplayProps> = ({ timeZone, locale = "en-GB" }) => {
  const [currentTime, setCurrentTime] = useState("--:--");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      setCurrentTime(new Intl.DateTimeFormat(locale, options).format(now));
    };

    updateTime();
    const intervalId = setInterval(updateTime, 1000);
    return () => clearInterval(intervalId);
  }, [timeZone, locale]);

  return <>{currentTime}</>;
};

export const Header = () => {
  const locale = useLocale();
  const rawPathname = usePathname() ?? "";
  const pathname = rawPathname.replace(new RegExp(`^/${locale}`), "").replace(/\/+$/, "") || "/";
  const t = useTranslations("Navigation");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [rawPathname]);

  const navItems = [
    { enabled: routes["/"], href: `/${locale}/`, label: t("home"), active: pathname === "/" },
    { enabled: routes["/work"], href: `/${locale}/work/`, label: t("work"), active: pathname.startsWith("/work") },
    { enabled: routes["/about"], href: `/${locale}/about/`, label: t("about"), active: pathname.startsWith("/about") },
  ].filter((item) => item.enabled);

  return (
    <header className={styles.headerWrapper}>
      <div className={styles.headerContainer}>
        <div className={styles.leftSection}>
          <Link href={`/${locale}/`} className={styles.brandLink}>
            <span className={styles.brandFull}>{person.name}</span>
            <span className={styles.brandShort}>Gökcan K.</span>
          </Link>
          <div className={styles.timeBadge} title="Europe/Istanbul">
            <span className={styles.statusDot} />
            <span>
              Europe/Istanbul · <TimeDisplay timeZone={person.location || "Europe/Istanbul"} />
            </span>
          </div>
        </div>

        <nav className={styles.navLinks} aria-label="Main Navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${item.active ? styles.active : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.controls}>
          <ThemeToggle />
          <LocaleSwitcher />
          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={locale === "tr" ? "Menüyü aç/kapat" : "Toggle navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className={styles.mobileDrawer}>
          <div className={styles.mobileStatus}>
            <span className={styles.statusDot} />
            <span>
              Europe/Istanbul · <TimeDisplay timeZone={person.location || "Europe/Istanbul"} />
            </span>
          </div>
          <nav className={styles.mobileNav} aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.mobileNavItem} ${item.active ? styles.active : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
