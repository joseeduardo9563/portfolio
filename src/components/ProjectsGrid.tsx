import { projects } from "../lib/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectsGrid() {
  return (
    <section id="projects" className="mt-10">
      <h2 className="text-xl font-semibold">Case Studies</h2>
      <p className="mt-2 text-slate-300">
        Projetos reais em produção, com foco em arquitetura, performance e entrega.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {projects.map(p => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </section>
  );
}