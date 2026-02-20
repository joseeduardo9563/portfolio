import { projects } from "@/lib/projects";
import CaseSection from "@/components/CaseSection";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);
  if (!project) return notFound();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold">{project.title}</h1>
          <p className="mt-2 text-slate-300">{project.subtitle}</p>
          <p className="mt-2 text-sm text-slate-400">
            {project.role} • {project.period}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>

          {project.images?.[0] && (
            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-800">
              <Image
                src={project.images[0].src}
                alt={project.images[0].alt}
                width={1200}
                height={600}
                className="h-auto w-full"
              />
            </div>
          )}
        </div>

        <CaseSection title="Highlights" bullets={project.highlights} />
        <CaseSection title="Problem" text={project.problem} />
        <CaseSection title="Solution" text={project.solution} />
        <CaseSection title="Impact" bullets={project.impact} />
        <CaseSection title="Responsibilities" bullets={project.responsibilities} />

        <div className="mt-10">
          <h2 className="text-lg font-semibold">Tech Stack</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-slate-800 px-3 py-1 text-xs text-slate-200"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}