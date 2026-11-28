import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist_Mono, Newsreader } from "next/font/google";
import { homeDescription, homeTitle, pageMetadata, siteUrl } from "@/content/metadata";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  variable: "--font-bricolage",
  display: "swap",
});

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  ...pageMetadata("/", homeTitle, homeDescription),
  metadataBase: new URL(siteUrl),
  applicationName: "SAV.",
  title: { default: homeTitle, template: "%s — SAV." },
};

export const viewport: Viewport = {
  themeColor: "#eeeae0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${serif.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
