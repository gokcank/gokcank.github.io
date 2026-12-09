"use client";

import { useState } from "react";
import classNames from "classnames";
import { ProjectCard } from "@/components";
import {
  PlatformFilter,
  ProjectSummaryItem,
  getFakeHunterSpotlightProps,
} from "./projectCatalog";
import gridStyles from "./Projects.module.scss";
import styles from "./WorkCatalog.module.scss";

interface WorkCatalogLabels {
  filterAll: string;
  filterAndroid: string;
  filterLinux: string;
  filterWeb: string;
  emptyState: string;
  caseStudyLabel: string;
  viewProjectLabel: string;
}

interface WorkCatalogProps {
  projects: ProjectSummaryItem[];
  locale: string;
  labels: WorkCatalogLabels;
}

export function WorkCatalog({ projects, locale, labels }: WorkCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<PlatformFilter>("all");

  const counts = {
    all: projects.length,
    android: projects.filter((p) => p.platform === "android").length,
    linux: projects.filter((p) => p.platform === "linux").length,
    web: projects.filter((p) => p.platform === "web").length,
  };

  const filters: { key: PlatformFilter; label: string; count: number }[] = [
    { key: "all", label: labels.filterAll, count: counts.all },
    { key: "android", label: labels.filterAndroid, count: counts.android },
    { key: "linux", label: labels.filterLinux, count: counts.linux },
    { key: "web", label: labels.filterWeb, count: counts.web },
  ];

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.platform === activeFilter);

  const spotlightProps = getFakeHunterSpotlightProps(locale);

  return (
    <div className={styles.catalog}>
      <div
        className={styles.filterBar}
        role="group"
        aria-label={locale === "tr" ? "Platform filtresi" : "Platform filter"}
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.key;
          return (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActiveFilter(filter.key)}
              aria-pressed={isActive}
              className={classNames(
                styles.filterButton,
                isActive && styles.filterButtonActive,
              )}
            >
              <span>{filter.label}</span>
              <span className={styles.filterCount}>{filter.count}</span>
            </button>
          );
        })}
      </div>

      {visibleProjects.length === 0 ? (
        <div className={styles.emptyState}>{labels.emptyState}</div>
      ) : (
        <div className={gridStyles.projectsWrapper}>
          <div
            className={gridStyles.projectsGridBento}
            data-count={visibleProjects.length}
          >
            {visibleProjects.map((project, index) => {
              const isSpotlight =
                index === 0 && project.slug === "fake-hunter";

              return (
                <ProjectCard
                  key={project.slug}
                  href={`/${locale}/work/${project.slug}/`}
                  title={project.title}
                  description={project.summary}
                  tag={project.tag}
                  mutedTag={project.mutedTag}
                  link={project.link}
                  icon={project.icon}
                  caseStudyLabel={labels.caseStudyLabel}
                  viewProjectLabel={labels.viewProjectLabel}
                  featured={isSpotlight}
                  eyebrow={isSpotlight ? spotlightProps.eyebrow : undefined}
                  highlights={isSpotlight ? spotlightProps.highlights : undefined}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default WorkCatalog;
