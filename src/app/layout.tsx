import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Prevyš | Prémiové strojové vyšívání",
    template: "%s | Prevyš",
  },
  description:
    "Prémiové strojové vyšívání pro firmy, značky i jednotlivce. Kusová výroba, firemní textil a zakázkové výšivky.",
  applicationName: "Prevyš",
  keywords: [
    "strojové vyšívání",
    "zakázkové výšivky",
    "firemní textil",
    "výšivky na oblečení",
    "Prevyš",
  ],
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    siteName: "Prevyš",
    title: "Prevyš | Prémiové strojové vyšívání",
    description:
      "Zakázkové výšivky pro firmy, značky i jednotlivce — od návrhu po hotový výrobek.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body>{children}</body>
    </html>
  );
}
