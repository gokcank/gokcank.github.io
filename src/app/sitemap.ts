import { getPosts } from "@/utils/utils";
import { baseURL, routes as routesConfig } from "@/resources";

export const dynamic = "force-static";

export default async function sitemap() {
  const locales = ["tr", "en"];
  const today = new Date().toISOString().split("T")[0];

  const activeRoutes = Object.keys(routesConfig).filter(
    (route) => routesConfig[route as keyof typeof routesConfig] && route !== "/blog" && route !== "/gallery",
  );

  const entries: { url: string; lastModified: string }[] = [];

  for (const locale of locales) {
    for (const route of activeRoutes) {
      entries.push({
        url: `${baseURL}/${locale}${route === "/" ? "/" : `${route}/`}`,
        lastModified: today,
      });
    }

    if (routesConfig["/work"]) {
      let works: ReturnType<typeof getPosts> = [];
      try {
        works = getPosts(["src", "app", "[locale]", "work", "projects", locale]);
      } catch {
        works = [];
      }
      if (works.length === 0) {
        works = getPosts(["src", "app", "[locale]", "work", "projects"]);
      }

      for (const post of works) {
        entries.push({
          url: `${baseURL}/${locale}/work/${post.slug}/`,
          lastModified: post.metadata.publishedAt || today,
        });
      }
    }
  }

  return entries;
}
