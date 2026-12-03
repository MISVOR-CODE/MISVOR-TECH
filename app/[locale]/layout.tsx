import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Jost, Playfair_Display } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { IntroLoader } from "@/components/site/IntroLoader";
import { ParentBar } from "@/components/site/ParentBar";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import "../globals.css";

// Playfair Display for headings (a sturdy high-contrast serif with a luxurious feel that stays
// readable on phones and over video), Jost for text (a geometric sans from the 1920s).
// Both are variable fonts, so every weight costs nothing extra.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"]
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin", "latin-ext"]
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  const languageAlternates = Object.fromEntries(routing.locales.map((l) => [l, `/${l}`]));

  return {
    title: { default: t("title"), template: "%s | MISVOR" },
    description: t("description"),
    applicationName: "MISVOR",
    manifest: "/manifest.json",
    alternates: {
      canonical: `/${locale}`,
      languages: languageAlternates
    },
    openGraph: { title: t("title"), description: t("description"), siteName: "MISVOR", type: "website" }
  };
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Tells next-intl (and static rendering) which locale this request/render
  // is for, so server components can call getTranslations() without
  // re-deriving it from params every time.
  setRequestLocale(locale as Locale);

  return (
    <html lang={locale} className={`${playfair.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks the page as script-enabled and skips the intro loader on repeat visits. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('mv-seen'))d.classList.add('seen')}catch(e){}})()",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <IntroLoader />
        <ParentBar />
        <NextIntlClientProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <WhatsAppButton />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
