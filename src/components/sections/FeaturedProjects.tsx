import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";

export function FeaturedProjects() {
  return (
    <section className="relative py-24" id="projects">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
              03 · Selected work
            </div>
            <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight">
              Built to inform decisions.
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-cyan transition-colors"
          >
            All projects <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="space-y-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 panel rounded-2xl p-10 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Have a dataset that deserves a better story?
          </h3>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            I help teams turn raw data into dashboards, models, and decisions
            that move metrics.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-cyan text-background px-5 py-2.5 text-sm font-medium hover:bg-cyan/90 transition-colors glow-cyan"
          >
            Start a conversation <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
