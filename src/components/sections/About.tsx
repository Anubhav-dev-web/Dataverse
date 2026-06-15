import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { stats, profile } from "@/data/portfolio";
import { BarChart3, BrainCircuit, Database, LineChart } from "lucide-react";

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState("0");
  const numeric = parseInt(value.replace(/\D/g, ""), 10) || 0;
  const suffix = value.replace(/[\d]/g, "");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const dur = 1200;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(Math.round(numeric * eased) + suffix);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [numeric, suffix]);

  return <span ref={ref}>{display}</span>;
}

const focusItems = [
  { icon: BarChart3, title: "Business Intelligence", desc: "Power BI & Tableau dashboards trusted in exec reviews." },
  { icon: Database, title: "Data Engineering", desc: "ETL, automations & quality pipelines that scale." },
  { icon: BrainCircuit, title: "Predictive Modeling", desc: "Forecasts & classifiers that move the needle." },
  { icon: LineChart, title: "Data Storytelling", desc: "Charts that turn ambiguity into decisions." },
];

export function About() {
  return (
    <section className="relative py-24" id="about">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 items-start">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
              01 · About
            </div>
            <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight leading-[1.05]">
              Analyst by craft.
              <br />
              <span className="text-muted-foreground">Engineer by instinct.</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-md">
              {profile.summary} I obsess over clean models, clear narratives,
              and dashboards that survive contact with real stakeholders.
            </p>

            <div className="mt-8 panel rounded-xl p-4 font-mono text-xs">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>profile.json</span>
                <span className="text-cyan">●</span>
              </div>
              <pre className="mt-2 text-[11px] leading-relaxed overflow-x-auto">
{`{
  "role": "Data Analyst",
  "company": "GlobalLogic",
  "focus": ["BI", "ETL", "ML"],
  "stack": ["Python", "SQL", "Power BI"],
  "open_to_work": true
}`}
              </pre>
            </div>
          </div>

          <div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.08 }}
                  className="panel rounded-xl p-5"
                >
                  <div className="font-mono text-3xl font-semibold tabular-nums text-gradient">
                    <Counter value={s.value} />
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.15em] text-muted-foreground font-mono">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              {focusItems.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.06 }}
                  className="group panel rounded-xl p-5 hover:border-cyan/40 transition-colors"
                >
                  <div className="size-9 rounded-md bg-cyan/10 text-cyan grid place-items-center group-hover:bg-cyan/20 transition-colors">
                    <f.icon className="size-4" />
                  </div>
                  <div className="mt-3 font-semibold">{f.title}</div>
                  <div className="mt-1 text-sm text-muted-foreground leading-relaxed">{f.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
