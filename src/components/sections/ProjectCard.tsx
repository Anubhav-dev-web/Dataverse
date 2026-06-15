import { motion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/portfolio";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.08, duration: 0.6 }}
      className="group panel rounded-2xl overflow-hidden hover:border-cyan/40 transition-colors"
    >
      <div className="grid lg:grid-cols-[1.1fr_1fr]">
        <div className="relative bg-gradient-to-br from-surface to-card border-b lg:border-b-0 lg:border-r border-border/60 overflow-hidden min-h-[280px] lg:min-h-[440px] flex items-center justify-center p-5">
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="relative block w-full h-full flex items-center justify-center"
            aria-label={`${project.title} dashboard preview`}
          >
            <img
              src={project.image}
              alt={`${project.title} dashboard preview`}
              loading="lazy"
              className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-700 group-hover:scale-[1.02] rounded-md shadow-xl shadow-background/60 ring-1 ring-border/40"
            />
          </a>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-background/20 via-transparent to-transparent" />
        </div>

        <div className="p-7 flex flex-col">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">
              {String(index + 1).padStart(2, "0")} · Case study
            </span>
            <div className="flex gap-2">
              <a href={project.repo} target="_blank" rel="noreferrer" aria-label="GitHub repo" className="size-8 grid place-items-center rounded-md border border-border hover:border-cyan/40 hover:text-cyan transition-colors">
                <Github className="size-3.5" />
              </a>
              {project.demo ? (
                <a href={project.demo} target="_blank" rel="noreferrer" aria-label="Live demo" className="size-8 grid place-items-center rounded-md border border-border hover:border-cyan/40 hover:text-cyan transition-colors">
                  <ArrowUpRight className="size-3.5" />
                </a>
              ) : null}
            </div>
          </div>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">{project.title}</h3>
          <p className="mt-1 text-sm text-cyan/90">{project.tagline}</p>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{project.description}</p>

          <div className="mt-5 grid grid-cols-3 gap-2">
            {project.metrics.map((m) => (
              <div key={m.label} className="rounded-md border border-border/60 bg-background/40 p-2.5">
                <div className="font-mono text-base font-semibold tabular-nums text-gradient">{m.value}</div>
                <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-mono mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>

          <ul className="mt-5 space-y-1.5 text-sm text-muted-foreground">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2"><span className="text-cyan mt-1.5">›</span><span>{h}</span></li>
            ))}
          </ul>

          <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
            {project.stack.map((t) => (
              <span key={t} className="font-mono text-[10px] uppercase tracking-[0.12em] px-2 py-1 rounded border border-border bg-background/40 text-muted-foreground">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
