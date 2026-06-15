import { stats } from "@/data/portfolio";

export function StatsGrid() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex items-center gap-3">
          <span className="h-px w-8 bg-primary" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
            By the numbers
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border/80 border-y border-border/80">
          {stats.map((s) => (
            <div key={s.label} className="px-6 py-10">
              <div className="text-4xl md:text-5xl font-semibold tracking-tight text-primary">
                {s.value}
              </div>
              <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
