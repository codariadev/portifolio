import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = "https://codariadev.vercel.app";
const title = "Lucas Eduardo Alves | Desenvolvedor Full-Stack";
const description =
  "Portfólio de Lucas Eduardo Alves, desenvolvedor full-stack em Palhoça/SC. Next.js, React, TypeScript, PostgreSQL, pagamentos online e SEO técnico. Sistemas, landing pages e produtos por contratação para barbearias, salões e produtoras de eventos. Aberto a freelas no Brasil e no exterior.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "CodariaDev",
  },
  twitter: {
    card: "summary_large_image",
    site: "@codariadev",
    creator: "@codariadev",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F0E8" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
