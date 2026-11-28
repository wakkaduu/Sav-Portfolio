import type { Metadata } from "next";

export const siteUrl = "https://sav-portfolio-chi.vercel.app";

export const homeTitle = "SAV. — Lawrence Savariz, independent developer";
export const homeDescription =
  "Software built to find out how things work: AI & security training, network systems, fintech experiments, business software, games and creative web. Every project opens up.";

export function pageMetadata(
  path: `/${string}`,
  title: string,
  description: string,
): Metadata {
  const socialTitle = path === "/" ? title : `${title} — SAV.`;
  const images = [{
    url: "/social-preview.png",
    width: 1200,
    height: 630,
    alt: "SAV. — Lawrence Savariz, independent developer. OPEN IT UP.",
  }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: socialTitle, description, url: path, siteName: "SAV.", type: "website", images },
    twitter: { card: "summary_large_image", title: socialTitle, description, images },
  };
}
