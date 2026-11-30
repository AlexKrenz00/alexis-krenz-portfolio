import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import "./services-upgrade.css";
import "./motion.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://alexis-krenz-portfolio.vercel.app"),
  title: "Alexis Krenz | Diseño y Desarrollo Web",
  description:
    "Diseño invitaciones digitales, páginas para negocios y soluciones web personalizadas, atractivas y adaptadas a celulares.",
  keywords: [
    "diseño web",
    "desarrollo web",
    "invitaciones digitales",
    "páginas web para negocios",
    "React",
    "Argentina",
  ],
  authors: [{ name: "Alexis Krenz" }],
  creator: "Alexis Krenz",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    title: "Alexis Krenz | Diseño y Desarrollo Web",
    description: "Ideas personales convertidas en experiencias web únicas.",
    siteName: "Alexis Krenz",
    images: [
      {
        url: "/alexis-krenz-portfolio-preview.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Alexis Krenz, diseño y desarrollo web",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alexis Krenz | Diseño y Desarrollo Web",
    description: "Ideas personales convertidas en experiencias web únicas.",
    images: ["/alexis-krenz-portfolio-preview.jpg"],
  },
};
// Datos estructurados para que Google entienda quién sos
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Alexis Krenz",
  jobTitle: "Diseñador y desarrollador web",
  url: "https://alexis-krenz-portfolio.vercel.app",
  address: { "@type": "PostalAddress", addressCountry: "AR" },
  sameAs: ["https://github.com/AlexKrenz00"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
