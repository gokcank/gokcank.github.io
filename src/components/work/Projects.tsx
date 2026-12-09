import classNames from "classnames";
import { getPosts } from "@/utils/utils";
import { ProjectCard } from "@/components";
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

const iconMap: Record<string, string> = {
  "fake-hunter": "/images/projects/fake-hunter.png",
  curalis: "/images/projects/curalis.png",
  "ebru-studio": "/images/projects/ebru-studio.png",
  nucleus: "/images/projects/nucleus.png",
  satsort: "/images/projects/satsort.png",
  triviaquiz: "/images/projects/triviaquiz.png",
  notesassistant: "/images/projects/notesassistant.png",
  astroyorum: "/images/projects/astroyorum.png",
  optidoc: "/images/projects/optidoc.png",
  valutarate: "/images/projects/valutarate.png",
};

const PROJECT_ORDER = [
  "fake-hunter",
  "curalis",
  "ebru-studio",
  "valutarate",
  "optidoc",
  "astroyorum",
  "triviaquiz",
  "satsort",
  "nucleus",
  "notesassistant",
];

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

  const sortedProjects = allProjects.sort((a, b) => {
    const idxA = PROJECT_ORDER.indexOf(a.slug);
    const idxB = PROJECT_ORDER.indexOf(b.slug);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return (
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime()
    );
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <div className={styles.projectsWrapper}>
      <div
        className={classNames(
          spotlightFirst ? styles.projectsGridBento : styles.projectsGrid,
        )}
      >
        {displayedProjects.map((post, index) => {
          const isSpotlight =
            spotlightFirst && index === 0 && post.slug === "fake-hunter";

          return (
            <ProjectCard
              key={post.slug}
              href={`/${locale}/work/${post.slug}/`}
              title={post.metadata.title}
              description={post.metadata.summary}
              tag={post.metadata.tag}
              link={post.metadata.link}
              icon={iconMap[post.slug]}
              caseStudyLabel={
                locale === "tr" ? "Detayları İncele" : "Read case study"
              }
              viewProjectLabel={locale === "tr" ? "Projeyi Gör" : "View project"}
              featured={isSpotlight}
              eyebrow={
                isSpotlight
                  ? locale === "tr"
                    ? "ÖNE ÇIKAN · ANDROID"
                    : "SPOTLIGHT · ANDROID"
                  : undefined
              }
              highlights={
                isSpotlight
                  ? locale === "tr"
                    ? ["Sıfır İnternet İzni", "Çift Varyant", "CRC32 Doğrulama"]
                    : [
                        "Zero Internet Permission",
                        "Dual Variants",
                        "CRC32 Verification",
                      ]
                  : undefined
              }
            />
          );
        })}
      </div>
    </div>
  );
}

export default Projects;
