import "./globals.css";
import type { ReactNode } from "react";
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata = {
  title: "Café Demo",
  description: "Minimal modern café website.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} bg-[#F7F4EF] text-[#3A3028] min-h-screen flex flex-col`}
      >
        {/* NAV */}
        <header className="sticky top-0 z-50 bg-[#F7F4EF]/80 backdrop-blur border-b border-[#DED6CC]">
          <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#C3B5A4]">
                cafe demo
              </p>
              <a
                href="/"
                className="text-2xl font-bold fancy-title tracking-tight"
              >
                Café au Lait
              </a>
            </div>

            <nav className="flex gap-6 text-sm font-medium">
              {["Home", "Menu", "Gallery", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`/${item === "Home" ? "" : item.toLowerCase()}`}
                  className="relative group"
                >
                  {item}
                  <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#C3B5A4] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>
          </div>
        </header>

        {/* MAIN */}
        <main className="flex-1 max-w-5xl mx-auto px-4 py-12 space-y-16">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="border-t border-[#DED6CC] bg-[#F7F4EF] py-6 text-center text-xs text-[#54453A]">
          © 2025 Café Demo
        </footer>
      </body>
    </html>
  );
}