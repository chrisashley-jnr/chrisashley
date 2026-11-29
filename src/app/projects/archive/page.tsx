import Link from "next/link";
import { projects } from "@/data/projects";
import ProjectRow from "@/components/ProjectRow";
import SectionHeading from "@/components/SectionHeading";

export const metadata = {
  title: "Project Archive — Christian Ashley",
  description: "All projects by Christian Ashley.",
};

export default function ArchivePage() {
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

      <h1 className="text-sm font-[650] mb-1">Project archive</h1>
      <p className="text-quiet text-xs mb-6">{projects.length} projects</p>

      <SectionHeading>All projects</SectionHeading>
      <div className="grid gap-2">
        {projects.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </div>
    </main>
  );
}
