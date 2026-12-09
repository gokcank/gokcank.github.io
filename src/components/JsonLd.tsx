interface JsonLdProps {
  as: "webPage" | "blogPosting";
  baseURL: string;
  path: string;
  title: string;
  description: string;
  image: string;
  datePublished?: string;
  dateModified?: string;
  author?: {
    name: string;
    url: string;
    image?: string;
  };
}

export function JsonLd({
  as,
  baseURL,
  path,
  title,
  description,
  image,
  datePublished,
  dateModified,
  author,
}: JsonLdProps) {
  const url = `${baseURL}${path}`;
  const payload =
    as === "blogPosting"
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          image,
          url,
          datePublished,
          dateModified: dateModified || datePublished,
          author: author
            ? {
                "@type": "Person",
                name: author.name,
                url: author.url,
                image: author.image,
              }
            : undefined,
        }
      : {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: title,
          description,
          image,
          url,
          author: author
            ? {
                "@type": "Person",
                name: author.name,
                url: author.url,
                image: author.image,
              }
            : undefined,
        };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}

export default JsonLd;
