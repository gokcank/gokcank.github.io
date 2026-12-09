import classNames from "classnames";
import { getPosts } from "@/utils/utils";
import { ProjectCard } from "@/components";
import {
  PROJECT_ICON_MAP,
  getFakeHunterSpotlightProps,
  isMutedStatusSlug,
  sortRawProjects,
} from "./projectCatalog";
import styles from "./Projects.module.scss";

interface ProjectPost {
  slug: string;
  metadata: {
    title: string;
    summary: string;
    tag?: string;
    images?: string[];
    link?: string;
    publishedAt: string;
  };
  content: string;
}

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
  locale?: string;
  spotlightFirst?: boolean;
}

export function Projects({
  range,
  exclude,
  locale = "en",
  spotlightFirst = false,
}: ProjectsProps) {
  let allProjects: ProjectPost[] = [];

  try {
    allProjects = getPosts(["src", "app", "[locale]", "work", "projects", locale]);
  } catch {
    // fallback
  }

  if (!allProjects || allProjects.length === 0) {
    try {
      allProjects = getPosts(["src", "app", "[locale]", "work", "projects", "en"]);
    } catch {
      allProjects = [];
    }
  }

  if (exclude && exclude.length > 0) {
    allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
  }

  const sortedProjects = sortRawProjects(allProjects);

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <div className={styles.projectsWrapper}>
      <div
        className={classNames(
          spotlightFirst ? styles.projectsGridBento : styles.projectsGrid,
        )}
        data-count={displayedProjects.length}
      >
        {displayedProjects.map((post, index) => {
          const isSpotlight =
            spotlightFirst && index === 0 && post.slug === "fake-hunter";
          const spotlightProps = isSpotlight
            ? getFakeHunterSpotlightProps(locale)
            : undefined;

          return (
            <ProjectCard
              key={post.slug}
              href={`/${locale}/work/${post.slug}/`}
              title={post.metadata.title}
              description={post.metadata.summary}
              tag={post.metadata.tag}
              mutedTag={isMutedStatusSlug(post.slug)}
              link={post.metadata.link}
              icon={PROJECT_ICON_MAP[post.slug]}
              caseStudyLabel={
                locale === "tr" ? "Detayları İncele" : "Read case study"
              }
              viewProjectLabel={locale === "tr" ? "Projeyi Gör" : "View project"}
              featured={spotlightProps?.featured}
              eyebrow={spotlightProps?.eyebrow}
              highlights={spotlightProps?.highlights}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Projects;
