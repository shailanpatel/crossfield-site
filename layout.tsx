import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: { default: "CROSSFIELD | Golf & Lifestyle", template: "%s | CROSSFIELD" },
  description: "A concept for considered golf and lifestyle essentials.",
  // Prototype stays out of search until launch approval.
  robots: { index: false, follow: false, nocache: true },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#14251D",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-forest focus:px-4 focus:py-3 focus:text-ivory"
        >
          Skip to content
        </a>
        <div className="border-b border-forest bg-forest px-6 py-2 text-center text-xs tracking-wide text-ivory">
          Concept-stage prototype. Nothing on this site is for sale.
        </div>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
