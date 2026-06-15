import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projects, projectFilters } from "@/data/portfolio";
import { ProjectCard } from "@/components/sections/ProjectCard";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects · Anubhav Verma" },
      {
        name: "description",
        content:
          "Selected analytics, BI and ML projects by Anubhav Verma — market intelligence, urban analytics, and grocery sales BI.",
      },
      { property: "og:title", content: "Projects · Anubhav Verma" },
      { property: "og:description", content: "Selected analytics & BI case studies." },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");
  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => (p.category as readonly string[]).includes(filter));

  return (
    <section className="pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
          Case studies
        </div>
        <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight max-w-3xl">
          Projects engineered for <span className="text-gradient">measurable impact</span>.
        </h1>
        <p className="mt-4 text-muted-foreground max-w-2xl">
          A selection of analytics, BI and ML work — each shipped end-to-end
          from raw data through dashboard or model.
        </p>

        <div className="mt-10 flex flex-wrap gap-2">
          {projectFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.12em] border transition-colors ${
                filter === f
                  ? "bg-cyan text-background border-cyan"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 space-y-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <ProjectCard project={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
          {filtered.length === 0 ? (
            <div className="panel rounded-xl p-10 text-center text-muted-foreground">
              No projects match "{filter}" yet.
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
