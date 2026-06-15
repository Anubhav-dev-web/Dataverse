import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Download, Github, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { profile, roles } from "@/data/portfolio";

function useTypewriter(words: string[], speed = 80, pause = 1500) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!del) {
          const next = current.slice(0, text.length + 1);
          setText(next);
          if (next === current) setTimeout(() => setDel(true), pause);
        } else {
          const next = current.slice(0, text.length - 1);
          setText(next);
          if (next === "") {
            setDel(false);
            setI((v) => v + 1);
          }
        }
      },
      del ? speed / 2 : speed,
    );
    return () => clearTimeout(t);
  }, [text, del, i, words, speed, pause]);

  return text;
}

// Realistic Data Engineer console — macOS-style window with Airflow DAG, live logs, metrics
function HeroPipeline() {
  const [tick, setTick] = useState(0);
  const [logIdx, setLogIdx] = useState(0);

  useEffect(() => {
    const a = setInterval(() => setTick((t) => t + 1), 1200);
    const b = setInterval(() => setLogIdx((i) => i + 1), 1800);
    return () => {
      clearInterval(a);
      clearInterval(b);
    };
  }, []);

  const tasks = [
    { name: "extract_yfinance", status: "success", dur: "12.4s" },
    { name: "extract_nse_api", status: "success", dur: "08.1s" },
    { name: "validate_schema", status: "success", dur: "01.9s" },
    { name: "transform_ohlcv", status: "running", dur: "—" },
    { name: "load_fact_trades", status: "queued", dur: "—" },
    { name: "refresh_powerbi", status: "queued", dur: "—" },
  ];

  const logs = [
    { t: "12:04:21", lvl: "INFO", msg: "DagRun nse_market_pulse started" },
    { t: "12:04:22", lvl: "INFO", msg: "extract_yfinance state→running" },
    { t: "12:04:34", lvl: "INFO", msg: "Fetched 50 tickers · 18,240 rows" },
    { t: "12:04:35", lvl: "INFO", msg: "validate_schema PASSED · 0 nulls" },
    { t: "12:04:36", lvl: "WARN", msg: "Late dim_ticker keys: 3 backfill" },
    { t: "12:04:38", lvl: "INFO", msg: "Writing parquet → s3://lake/raw/nse" },
  ];
  const shown = 2 + (logIdx % (logs.length - 1));
  const visibleLogs = logs.slice(0, shown);

  const cpu = 38 + ((tick * 7) % 22);
  const mem = 54 + ((tick * 11) % 18);
  const rows = 18240 + tick * 137;

  const statusColor = (s: string) =>
    s === "success" ? "text-success" : s === "running" ? "text-cyan" : "text-muted-foreground";
  const statusDot = (s: string) =>
    s === "success" ? "bg-success" : s === "running" ? "bg-cyan animate-pulse" : "bg-muted-foreground/40";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
      className="w-full max-w-[520px] relative"
    >
      <div className="absolute -inset-4 bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.18),transparent_70%)] blur-2xl -z-10" />

      <div className="rounded-xl border border-border/80 bg-[#0d1117] shadow-2xl shadow-background/80 overflow-hidden">
        {/* Titlebar */}
        <div className="flex items-center gap-2 px-3 py-2.5 border-b border-border/60 bg-[#161b22]">
          <div className="flex gap-1.5">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex-1 text-center font-mono text-[11px] text-muted-foreground truncate">
            airflow · nse_market_pulse · main ●
          </div>
          <div className="font-mono text-[10px] text-muted-foreground">v2.9.1</div>
        </div>

        {/* Tab bar */}
        <div className="flex items-center border-b border-border/60 bg-[#0d1117] font-mono text-[11px]">
          {["graph.py", "dag_run", "logs", "metrics"].map((t, i) => (
            <div
              key={t}
              className={`px-3 py-2 border-r border-border/60 ${
                i === 1
                  ? "bg-[#0d1117] text-foreground border-t-2 border-t-cyan -mt-px"
                  : "bg-[#161b22] text-muted-foreground"
              }`}
            >
              {t}
            </div>
          ))}
          <div className="flex-1 border-b border-border/60 bg-[#161b22] h-full" />
        </div>

        <div className="grid grid-cols-[1fr_180px]">
          {/* Left: task list + logs */}
          <div className="p-3 border-r border-border/60 bg-[#0d1117]">
            <div className="flex items-center justify-between mb-2 font-mono text-[10px]">
              <span className="text-muted-foreground">TASK INSTANCES</span>
              <span className="text-success flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-success animate-pulse" />
                live
              </span>
            </div>
            <div className="space-y-1">
              {tasks.map((task, i) => (
                <motion.div
                  key={task.name}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.07 }}
                  className="flex items-center gap-2 px-2 py-1.5 rounded border border-border/40 bg-[#161b22]/60 font-mono text-[11px]"
                >
                  <span className={`size-1.5 rounded-full ${statusDot(task.status)}`} />
                  <span className="text-foreground flex-1 truncate">{task.name}</span>
                  {task.status === "running" && (
                    <span className="relative h-1 w-10 rounded bg-border overflow-hidden">
                      <motion.span
                        className="absolute inset-y-0 left-0 w-1/2 bg-cyan"
                        animate={{ x: ["-100%", "200%"] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
                      />
                    </span>
                  )}
                  <span className={`text-[10px] tabular-nums ${statusColor(task.status)}`}>{task.dur}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-3 rounded border border-border/60 bg-black/60 p-2 font-mono text-[10px] leading-relaxed h-[116px] overflow-hidden">
              {visibleLogs.map((l, i) => (
                <motion.div
                  key={i + "-" + shown}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-1.5"
                >
                  <span className="text-muted-foreground">{l.t}</span>
                  <span className={l.lvl === "WARN" ? "text-amber" : "text-success"}>{l.lvl}</span>
                  <span className="text-foreground/80 truncate">{l.msg}</span>
                </motion.div>
              ))}
              <div className="flex gap-1.5 items-center">
                <span className="text-cyan">$</span>
                <span className="inline-block w-1.5 h-3 bg-cyan animate-blink" />
              </div>
            </div>
          </div>

          {/* Right: DAG meta + metrics */}
          <div className="p-3 bg-[#0a0e14] space-y-3">
            <div>
              <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">DAG</div>
              <div className="font-mono text-[11px] text-foreground mt-0.5">nse_market_pulse</div>
              <div className="font-mono text-[9px] text-muted-foreground mt-1">
                schedule: <span className="text-cyan">0 18 * * 1-5</span>
              </div>
              <div className="font-mono text-[9px] text-muted-foreground">
                owner: <span className="text-foreground">ashish.v</span>
              </div>
            </div>

            <div className="border-t border-border/60 pt-2">
              <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground mb-1.5">Worker</div>
              {[
                { l: "CPU", v: cpu, c: "bg-cyan" },
                { l: "MEM", v: mem, c: "bg-teal" },
              ].map((m) => (
                <div key={m.l} className="mb-1.5">
                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-muted-foreground">{m.l}</span>
                    <span className="text-foreground tabular-nums">{m.v}%</span>
                  </div>
                  <div className="h-1 rounded bg-border/60 overflow-hidden">
                    <motion.div
                      className={`h-full ${m.c}`}
                      animate={{ width: `${m.v}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border/60 pt-2 space-y-1.5">
              <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">Run stats</div>
              {[
                { l: "rows", v: rows.toLocaleString(), c: "text-cyan" },
                { l: "quality", v: "97.4%", c: "text-success" },
                { l: "SLA", v: "99.9%", c: "text-teal" },
                { l: "cost/run", v: "$0.42", c: "text-foreground" },
              ].map((s) => (
                <div key={s.l} className="flex justify-between font-mono text-[10px]">
                  <span className="text-muted-foreground">{s.l}</span>
                  <span className={`tabular-nums ${s.c}`}>{s.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div className="flex items-center gap-3 px-3 py-1.5 border-t border-border/60 bg-[#161b22] font-mono text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-success" />
            connected
          </span>
          <span>UTC+05:30</span>
          <span className="flex-1 text-right">Python 3.11 · Airflow 2.9 · Postgres 16</span>
        </div>
      </div>

      {/* Floating stack chip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="absolute -bottom-4 -left-4 rounded-md border border-border bg-surface/90 backdrop-blur px-3 py-2 shadow-xl font-mono text-[10px] flex items-center gap-2"
      >
        <span className="size-1.5 rounded-full bg-cyan animate-pulse" />
        <span className="text-muted-foreground">stack:</span>
        <span className="text-foreground">Airflow · dbt · Postgres · S3 · PowerBI</span>
      </motion.div>
    </motion.div>
  );
}




// Animated background: floating data points + grid + scan
function HeroBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const [dots, setDots] = useState<{ x: number; y: number; d: number }[]>([]);

  useEffect(() => {
    // generated only on client to avoid SSR hydration mismatch
    const arr = Array.from({ length: 28 }, (_, i) => ({
      x: (i * 137) % 100,
      y: (i * 89) % 100,
      d: (i % 5) * 0.4,
    }));
    setDots(arr);
  }, []);

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,212,255,0.15),transparent_60%)]" />
      {dots.map((d, i) => (
        <motion.div
          key={i}
          className="absolute size-1 rounded-full bg-cyan/60"
          style={{ left: `${d.x}%`, top: `${d.y}%` }}
          animate={{ y: [-6, 6, -6], opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 4 + d.d, repeat: Infinity, ease: "easeInOut", delay: d.d }}
        />
      ))}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/60 to-transparent" style={{ animation: "scan 6s linear infinite" }} />
    </div>
  );
}

export function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section className="relative pt-32 pb-20 min-h-[92vh] flex items-center">
      <HeroBackground />
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center w-full">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground"
          >
            <Sparkles className="size-3 text-cyan" />
            <span className="size-1.5 rounded-full bg-success animate-pulse" />
            Available for new opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 text-5xl md:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] leading-[1.02]"
          >
            Transforming{" "}
            <span className="text-gradient">complex data</span>
            <br />
            into strategic
            <br />
            business insights.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed"
          >
            {profile.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-5 font-mono text-sm text-muted-foreground"
          >
            <span className="text-cyan">$</span> role ={" "}
            <span className="text-foreground">"{typed}"</span>
            <span className="ml-0.5 inline-block w-2 h-4 bg-cyan align-middle animate-blink" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-md bg-cyan text-background px-5 py-2.5 text-sm font-medium hover:bg-cyan/90 transition-colors glow-cyan"
            >
              View Projects <ArrowRight className="size-4" />
            </Link>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface/60 px-5 py-2.5 text-sm font-medium hover:bg-surface transition-colors"
            >
              <Github className="size-4" /> GitHub
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
            >
              <Download className="size-4" /> Resume
            </a>
          </motion.div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <HeroPipeline />
        </div>
      </div>
    </section>
  );
}
