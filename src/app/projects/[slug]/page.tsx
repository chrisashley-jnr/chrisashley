import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects, getProject } from "@/data/projects";
import SectionHeading from "@/components/SectionHeading";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Christian Ashley`,
    description: project.overview.slice(0, 160),
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main
      id="main"
      className="w-[min(560px,calc(100%-40px))] mx-auto py-12 max-[680px]:py-8"
    >
      <Link
        href="/"
        className="inline-block text-quiet text-xs mb-5 hover:text-ink transition-colors"
      >
        ← Back
      </Link>

      <h1 className="text-sm font-[650] mb-0.5">{project.title}</h1>
      <p className="text-quiet mb-6">
        {project.subtitle}
        {project.liveUrl && (
          <>
            {" · "}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline decoration-dotted decoration-[#aaa]"
            >
              Visit live site ↗
            </a>
          </>
        )}
      </p>

      <SectionHeading>Overview</SectionHeading>
      <p className="text-quiet mb-6">{project.overview}</p>

      <Image
        src={project.image}
        alt={project.imageAlt}
        width={560}
        height={315}
        className="w-full rounded-[10px] border border-rule bg-soft mb-6"
      />

      <SectionHeading>{project.featuresHeading}</SectionHeading>
      <ul className="pl-[18px] text-quiet">
        {project.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <div className="mt-8 pt-6 border-t border-dotted border-rule">
        <Link
          href="/projects/archive"
          className="text-quiet text-xs hover:text-ink transition-colors"
        >
          ← Full project archive
        </Link>
      </div>
    </main>
  );
}
