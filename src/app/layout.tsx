import type { Metadata } from "next";
import Script from "next/script";
import { Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Abhisar Sharma — Full-Stack & Mobile Developer",
  description:
    "Portfolio of Abhisar Sharma, BTech CSIT student at Symbiosis University of Applied Sciences — MERN stack, Flutter, and systems projects.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <Script id="theme-preference" strategy="beforeInteractive">
          {`(() => {
            const key = "portfolio-theme";
            const saved = localStorage.getItem(key);
            const theme = saved === "light" || saved === "dark"
              ? saved
              : window.matchMedia("(prefers-color-scheme: dark)").matches
                ? "dark"
                : "light";
            document.documentElement.classList.toggle("dark", theme === "dark");
            document.documentElement.classList.toggle("light", theme === "light");
          })();`}
        </Script>
      </head>
      <body className="bg-(--ink) font-ui text-(--paper) antialiased">
        {children}
      </body>
    </html>
  );
}