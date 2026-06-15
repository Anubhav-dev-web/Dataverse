const capabilities = [
  "Data Pipelines",
  "ETL / ELT",
  "Cloud Warehousing",
  "Orchestration",
  "Streaming",
  "BI Dashboards",
  "Data Quality",
  "Automation",
];

export function CapabilityTicker() {
  return (
    <section aria-label="Capabilities" className="border-y border-border/80 bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        {capabilities.map((c, i) => (
          <div key={c} className="flex items-center gap-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground transition-colors">
              {c}
            </span>
            {i < capabilities.length - 1 ? (
              <span aria-hidden className="size-1 rounded-full bg-primary/70" />
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
