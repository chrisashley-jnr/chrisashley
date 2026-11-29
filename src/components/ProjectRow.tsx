import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectRow({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="flex items-center gap-4 py-2 rounded-[10px] no-underline text-inherit hover:bg-soft focus-visible:bg-soft transition-colors"
    >
      <Image
        src={project.image}
        alt=""
        width={40}
        height={40}
        className="w-10 h-10 rounded-[10px] object-cover bg-soft"
      />
      <span>
        <strong className="block text-sm font-[550] leading-[1.45]">{project.title}</strong>
        <small className="block text-sm leading-[1.45] text-quiet">{project.subtitle}</small>
      </span>
    </Link>
  );
}
