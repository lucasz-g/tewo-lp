import type { Metadata } from "next";
import { Jost, Outfit, Syne } from "next/font/google";
import { getLocale } from "./i18n";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const metadataCopy = {
  en: {
    title: "TEWO | Technology, Data and AI Consulting",
    description: "TEWO helps small and mid-sized companies get more out of their systems with ERP extensions, integrations, automation, dashboards and applied AI.",
  },
  pt: {
    title: "TEWO | Consultoria em tecnologia, dados e IA",
    description: "A TEWO ajuda pequenas e médias empresas a extrair mais dos seus sistemas com extensões de ERP, integrações, automações, dashboards e IA aplicada.",
  },
  es: {
    title: "TEWO | Consultoría en tecnología, datos e IA",
    description: "TEWO ayuda a pequeñas y medianas empresas a sacar más partido de sus sistemas con extensiones de ERP, integraciones, automatizaciones, dashboards e IA aplicada.",
  },
  fr: {
    title: "TEWO | Conseil en technologie, données et IA",
    description: "TEWO aide les petites et moyennes entreprises à tirer le meilleur de leurs systèmes : extensions ERP, intégrations, automatisations, tableaux de bord et IA appliquée.",
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...metadataCopy[await getLocale()],
    icons: {
      icon: "/icon.svg",
      shortcut: "/icon.svg",
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={`${syne.variable} ${jost.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
