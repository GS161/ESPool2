import type { Metadata, Viewport } from "next";
import { Raleway, Montserrat } from "next/font/google";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import VercelAnalytics from "@/components/VercelAnalytics";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/data/contact";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://espool.vercel.app"
  ),
  title: "ESpool | Turnkey Swimming Pool Design & Construction Across Europe",
  description:
    "ESpool delivers complete swimming pool solutions across the European Union: architectural design, reinforced concrete construction, commissioning, and maintenance. Over 10 years of experience and 210+ happy clients.",
  keywords: [
    "swimming pool construction Europe",
    "turnkey pool builder EU",
    "custom luxury pools Poland Germany Spain",
    "pool design and servicing",
    "ESpool",
  ],
  openGraph: {
    title: "ESpool — Your New Swimming Pool Is Waiting for You",
    description:
      "Complete turnkey swimming pool solutions across the EU: from engineering design and construction to commissioning and maintenance.",
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: "/images/portfolio-villa.jpg",
        width: 1264,
        height: 1000,
        alt: "ESpool modern architectural swimming pool in Europe",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#07142B",
};

const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "ESpool",
  description:
    "Turnkey swimming pool design, construction, commissioning, and servicing across the European Union.",
  telephone: CONTACT_PHONE,
  email: CONTACT_EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lesnaya str. 2",
    postalCode: "30-120",
    addressLocality: "Krakow",
    addressCountry: "PL",
  },
  areaServed: "European Union",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {typeof gaMeasurementId === "string" && gaMeasurementId.length > 0 && (
          <Script id="ga-consent-default" strategy="beforeInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              var savedConsent = null;
              try { savedConsent = localStorage.getItem('espool_analytics_consent_v1'); } catch (e) {}
              gtag('consent', 'default', {
                analytics_storage: savedConsent === 'granted' ? 'granted' : 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                wait_for_update: 500
              });
            `}
          </Script>
        )}
      </head>
      <body
        className={`${raleway.variable} ${montserrat.variable} antialiased`}
      >
        {children}

        {typeof gaMeasurementId === "string" && gaMeasurementId.length > 0 && (
          <GoogleAnalytics gaId={gaMeasurementId} />
        )}
        <VercelAnalytics />
      </body>
    </html>
  );
}
