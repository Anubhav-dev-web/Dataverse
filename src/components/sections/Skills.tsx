import { motion } from "motion/react";
import { BarChart3, BrainCircuit, Code2, Database } from "lucide-react";
import { skillCategories } from "@/data/portfolio";

const iconMap = {
  "bar-chart-3": BarChart3,
  "code-2": Code2,
  database: Database,
  "brain-circuit": BrainCircuit,
} as const;

export function Skills() {
  return (
    <section className="relative py-24" id="skills">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
              02 · Stack
            </div>
            <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight">
              Tools I ship with.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            The tech I reach for daily — from SQL and Python through to
            production-grade BI and ML.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {skillCategories.map((cat, idx) => {
            const Icon = iconMap[cat.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.08 }}
                className="panel rounded-xl p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-md bg-cyan/10 text-cyan grid place-items-center">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <div className="font-semibold">{cat.name}</div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        {cat.skills.length} skills
                      </div>
                    </div>
                  </div>
                  <div className="font-mono text-xs text-muted-foreground">
                    avg{" "}
                    <span className="text-cyan">
                      {Math.round(
                        cat.skills.reduce((a, b) => a + b.level, 0) /
                          cat.skills.length,
                      )}
                      %
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-3.5">
                  {cat.skills.map((s, i) => (
                    <li key={s.name}>
                      <div className="flex items-center justify-between text-sm">
                        <span>{s.name}</span>
                        <span className="font-mono text-xs text-muted-foreground tabular-nums">
                          {s.level}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-1 rounded-full bg-surface overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.1 + i * 0.06, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-cyan via-teal to-amber"
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
