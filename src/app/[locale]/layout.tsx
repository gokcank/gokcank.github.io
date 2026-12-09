import "@/resources/custom.css";
import type { Metadata } from "next";
import classNames from "classnames";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";

import { Footer, Header } from "@/components";
import { baseURL, home, person } from "@/resources";
import { fonts } from "@/resources/fonts";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isTr = locale === "tr";
  const title = isTr ? `${person.name} — Portföy` : `${person.name} — Portfolio`;
  const description = isTr
    ? "Yapay zeka destekli Android, Linux ve Web geliştirici portföyü."
    : "AI-Assisted Android, Linux, and Web developer portfolio.";
  const url = `${baseURL}/${locale}/`;
  const imageUrl = `${baseURL}${home.image}`;

  return {
    metadataBase: new URL(baseURL),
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

export function generateStaticParams() {
  return [{ locale: "tr" }, { locale: "en" }];
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={classNames(
        fonts.heading.variable,
        fonts.body.variable,
        fonts.code.variable,
      )}
    >
      <head>
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('data-theme');
                  var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {
                  document.documentElement.setAttribute('data-theme', 'dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="app-shell">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <Header />
          <main className="app-main">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
