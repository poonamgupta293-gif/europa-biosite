import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";


export const metadata: Metadata = {
  title: "Cambridge Bioscience | Life Science Supplies",
  description: "Discover quality life science and laboratory products.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
          <header className="site-header">
            <div className="header-container">
              <Link href="/" className="brand">
                <span className="brand-name">CAMBRIDGE</span>
                <span className="brand-subtitle">BIOSCIENCE</span>
              </Link>
              <nav className="main-navigation">
                <Link href="/" className="nav-link">
                  Products
                </Link>
              </nav>
            </div>
          </header>
          {children}
      </body>
    </html>
  );
}
