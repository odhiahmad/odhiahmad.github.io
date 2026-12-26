import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/components/lang";
import { SITE } from "@/lib/content";

// Self-hosted at build time: no render-blocking Google Fonts request, and Next
// generates fallback metrics so text does not reflow when the font lands.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const viewport: Viewport = {
  themeColor: "#0f4b39",
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Short text for link previews (Threads, WhatsApp, X).
const SHARE_DESC =
  "Founder Loka Kasir, pembuat PasteDeck, LeanPDF, Rapih, Taman Ceria, dan Sissi Billing. Lihat proyek, pengalaman, dan CV saya.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Odhi Ahmad Hidayat, Founder & Developer Loka Kasir",
    template: "%s · Odhi Ahmad Hidayat",
  },
  description: SITE.desc,
  keywords: [
    "Odhi Ahmad Hidayat",
    "Full Stack Developer",
    "Software Engineer Indonesia",
    "Golang Developer",
    "Flutter Developer",
    "iOS Developer",
    "Swift Developer",
    "React Developer",
    "React Native Developer",
    "Loka Kasir",
    "lokakasir.id",
    "Founder Loka Kasir",
    "Aplikasi Kasir UMKM",
    "Sissi Billing",
    "Sissi Accounting",
    "Kreativita Sinergi",
    "Portfolio",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  alternates: { canonical: SITE.url },
  openGraph: {
    type: "profile",
    url: SITE.url,
    siteName: SITE.name,
    title: "Odhi Ahmad Hidayat, Founder & Developer Loka Kasir",
    description: SHARE_DESC,
    locale: "id_ID",
    alternateLocale: ["en_US"],
    images: [{ url: "/og-cv.png", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Odhi Ahmad Hidayat, Founder & Developer Loka Kasir",
    description: SHARE_DESC,
    images: ["/og-cv.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  jobTitle: "Founder & Developer, Loka Kasir",
  image: `${SITE.url}/og-cv.png`,
  sameAs: [SITE.github, "https://www.lokakasir.id", "https://www.kreativitasinergi.com"],
  knowsAbout: ["Go", "Flutter", "Swift", "React", "React Native", "Next.js", "PostgreSQL", "Point of Sale"],
  address: { "@type": "PostalAddress", addressCountry: "ID" },
  founder: { "@type": "Organization", name: "Loka Kasir", url: "https://www.lokakasir.id" },
  worksFor: { "@type": "Organization", name: "Loka Kasir", url: "https://www.lokakasir.id" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={jakarta.variable}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
