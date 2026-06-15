import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Briefcase, CheckCircle2, Sparkles } from "lucide-react";
import { experiences } from "@/data/portfolio";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience · Anubhav Verma" },
      {
        name: "description",
        content:
          "Career timeline of Anubhav Verma, Data Analyst at GlobalLogic — dashboards, ETL, BI, and automation.",
      },
      { property: "og:title", content: "Experience · Anubhav Verma" },
      { property: "og:description", content: "Career timeline & achievements." },
      { property: "og:url", content: "/experience" },
    ],
    links: [{ rel: "canonical", href: "/experience" }],
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <section className="pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
          Timeline
        </div>
        <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight max-w-3xl">
          Shipping analytics in <span className="text-gradient">production</span>.
        </h1>

        <div className="relative mt-16 max-w-3xl">
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan via-teal to-transparent" />

          {experiences.map((e, i) => (
            <motion.div
              key={e.role + e.company}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-14 md:pl-20 pb-14"
            >
              <div className="absolute left-0 top-0 size-9 md:size-12 rounded-full bg-surface border border-cyan/40 grid place-items-center glow-cyan">
                <Briefcase className="size-4 text-cyan" />
              </div>

              <div className="panel rounded-xl p-6">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan">
                      {e.period}
                    </div>
                    <h3 className="mt-1 text-xl font-semibold">{e.role}</h3>
                    <div className="text-sm text-muted-foreground">
                      {e.company} · {e.location}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.15em] px-2 py-1 rounded border border-success/30 text-success bg-success/5">
                    Current
                  </span>
                </div>

                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  {e.description}
                </p>

                <div className="mt-5 grid md:grid-cols-2 gap-5">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-2">
                      Responsibilities
                    </div>
                    <ul className="space-y-1.5 text-sm">
                      {e.responsibilities.map((r) => (
                        <li key={r} className="flex gap-2 text-muted-foreground">
                          <span className="text-cyan mt-1.5">›</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-2">
                      Achievements
                    </div>
                    <ul className="space-y-1.5 text-sm">
                      {e.achievements.map((r) => (
                        <li key={r} className="flex gap-2">
                          <CheckCircle2 className="size-3.5 text-success shrink-0 mt-1" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          <div className="relative pl-14 md:pl-20">
            <div className="absolute left-0 top-0 size-9 md:size-12 rounded-full bg-surface border border-border grid place-items-center">
              <Sparkles className="size-4 text-muted-foreground" />
            </div>
            <div className="panel rounded-xl p-6 border-dashed">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                What's next
              </div>
              <h3 className="mt-1 text-xl font-semibold">Open to new opportunities</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Senior analyst, BI engineering and analytics-leaning data
                science roles at product-led companies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
