/**
 * Root Layout — Configuração global da aplicação.
 * Inclui: SEO completo (meta tags, Open Graph, Twitter Cards),
 * Schema.org LocalBusiness em JSON-LD, Google Fonts (Inter via Geist),
 * e scroll suave global.
 */

import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

// ==========================================
// SEO — Metadata completa
// ==========================================
export const metadata: Metadata = {
  title: "Prime Sofás | Higienização Profissional de Sofás em São Paulo",
  description:
    "Serviço profissional de limpeza e higienização de sofás em São Paulo. Removemos manchas, ácaros, bactérias e odores. Orçamento grátis pelo WhatsApp. Atendimento domiciliar rápido.",
  keywords: [
    "higienização de sofá",
    "limpeza de sofá",
    "lavagem de sofá",
    "limpeza de estofados",
    "higienização profissional",
    "limpeza de sofá São Paulo",
    "impermeabilização de sofá",
    "remoção de manchas sofá",
  ],
  authors: [{ name: "Prime Sofás" }],
  creator: "Prime Sofás",
  metadataBase: new URL("https://primesofas.com.br"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://primesofas.com.br",
    siteName: "Prime Sofás",
    title: "Prime Sofás | Higienização Profissional de Sofás",
    description:
      "Higienização profissional de sofás com resultado visível. Eliminamos manchas, ácaros e odores. Orçamento grátis!",
    images: [
      {
        url: "/images/hero-sofa.png",
        width: 1200,
        height: 630,
        alt: "Prime Sofás - Higienização Profissional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prime Sofás | Higienização Profissional de Sofás",
    description:
      "Higienização profissional de sofás com resultado visível. Orçamento grátis pelo WhatsApp!",
    images: ["/images/hero-sofa.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

// ==========================================
// Schema.org — LocalBusiness JSON-LD
// ==========================================
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Prime Sofás",
  description:
    "Serviço profissional de limpeza e higienização de sofás em São Paulo e região.",
  url: "https://primesofas.com.br",
  telephone: "(11) 99999-9999",
  email: "contato@primesofas.com.br",
  address: {
    "@type": "PostalAddress",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  areaServed: {
    "@type": "City",
    name: "São Paulo",
  },
  priceRange: "$$",
  image: "https://primesofas.com.br/images/hero-sofa.png",
  sameAs: [
    "https://instagram.com/primesofas",
    "https://facebook.com/primesofas",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "500",
    bestRating: "5",
    worstRating: "1",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        {/* Schema.org JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#0F172A" />
      </head>
      <body
        className={`${outfit.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
