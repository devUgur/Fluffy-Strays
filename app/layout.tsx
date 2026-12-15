import "@fontsource-variable/onest";
import "@fontsource/bagel-fat-one/400.css";
import "./globals.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { DemoBanner, Footer, Header } from "@/src/components/Frame";
import { site } from "@/src/content/site";

export const metadata: Metadata = {
  title: { default: `${site.name}, ${site.kind}`, template: `%s | ${site.name}` },
  description: "Finde das Straßentier, das zu dir passt, und frag eine Patenschaft an. Portfolio-Demo mit erfundenen Tieren, kein offizieller Auftritt.",
  // A portfolio demo with made-up animals does not belong in search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f7b4c4" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body>
        <a href="#inhalt" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-3">
          Zum Inhalt springen
        </a>
        <DemoBanner />
        <Header />
        <main id="inhalt">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
