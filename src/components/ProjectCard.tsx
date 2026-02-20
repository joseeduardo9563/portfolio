import Link from "next/link";
import type { Project } from "../lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group rounded-2xl border border-slate-800 bg-slate-900/40 p-5 hover:bg-slate-900/70 transition">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold group-hover:text-white">{project.title}</h3>
          <p className="mt-1 text-sm text-slate-300">{project.subtitle}</p>
          <p className="mt-2 text-xs text-slate-400">{project.role}</p>
        </div>
        <span className="text-xs text-slate-400">Ver →</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.slice(0, 3).map(t => (
          <span key={t} className="rounded-full bg-slate-800 px-3 py-1 text-xs">{t}</span>
        ))}
      </div>
    </Link>
  );
}