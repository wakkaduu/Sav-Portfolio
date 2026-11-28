import type { Metadata } from "next";
import { pageMetadata } from "@/content/metadata";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/open/CaseStudyView";
import { getCaseStudyBySlug } from "@/content/case-studies";
import { featuredProjects, getProjectBySlug } from "@/content/projects";

export function generateStaticParams() {
  return featuredProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !getCaseStudyBySlug(slug)) {
    return { title: "Project not found", robots: { index: false } };
  }
  return pageMetadata(
    `/work/${project.slug}`,
    `${project.indexNumber} ${project.title}`,
    project.slug === "honebill" ? `${project.pitch} ${project.statusDetail}.` : project.pitch,
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = featuredProjects.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? featuredProjects[idx] : getProjectBySlug(slug);
  const study = getCaseStudyBySlug(slug);

  if (!project || !study) {
    notFound();
  }

  const prevProject = idx > 0 ? featuredProjects[idx - 1] : undefined;
  const nextProject =
    idx >= 0 && idx < featuredProjects.length - 1
      ? featuredProjects[idx + 1]
      : undefined;

  return (
    <CaseStudyView
      project={project}
      study={study}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
