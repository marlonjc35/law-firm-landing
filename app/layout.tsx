import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://law-firm-landing-nu.vercel.app"),
  title: {
    default: "Silva & Associados – Advocacia Especializada | Excelência Jurídica",
    template: "%s | Silva & Associados",
  },
  description:
    "Escritório de advocacia com mais de 20 anos de experiência. Atuação em Direito Civil, Empresarial, Trabalhista, Penal, de Família e Tributário. Agende sua consulta.",
  keywords: [
    "advocacia",
    "advogado",
    "escritório de advocacia",
    "direito civil",
    "direito empresarial",
    "direito trabalhista",
    "direito penal",
    "direito de família",
    "direito tributário",
    "São Paulo",
  ],
  authors: [{ name: "Silva & Associados" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://law-firm-landing-nu.vercel.app",
    siteName: "Silva & Associados – Advocacia Especializada",
    title: "Silva & Associados – Advocacia Especializada | Excelência Jurídica",
    description:
      "Escritório de advocacia com mais de 20 anos de experiência. Atuação em diversas áreas do direito.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Silva & Associados – Advocacia Especializada",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Silva & Associados – Advocacia Especializada | Excelência Jurídica",
    description:
      "Escritório de advocacia com mais de 20 anos de experiência.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Silva & Associados – Advocacia Especializada",
  description:
    "Escritório de advocacia com mais de 20 anos de experiência oferecendo soluções jurídicas personalizadas.",
  url: "https://law-firm-landing-nu.vercel.app",
  telephone: "+55 11 4000-1234",
  email: "contato@silvaassociados.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua das Flores, 123 — Centro",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  openingHours: "Mo-Fr 09:00-18:00",
  areaServed: "BR",
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${inter.variable} antialiased`}
    >
      <body className="font-sans flex min-h-screen flex-col bg-white text-navy-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
