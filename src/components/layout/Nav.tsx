import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/portfolio";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="relative inline-flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan/15 via-teal/10 to-transparent ring-1 ring-cyan/30 group-hover:ring-cyan/60 transition-all overflow-hidden">
            <span aria-hidden className="absolute inset-0 grid-bg opacity-40" />
            <svg viewBox="0 0 32 32" className="relative size-6 text-cyan" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {/* connecting lines (data flow) */}
              <path d="M7 8 L16 16 L25 8" className="opacity-70" />
              <path d="M7 24 L16 16 L25 24" className="opacity-70" />
              {/* analytics bars rising */}
              <line x1="11" y1="22" x2="11" y2="19" className="text-teal" stroke="currentColor" />
              <line x1="16" y1="22" x2="16" y2="16" />
              <line x1="21" y1="22" x2="21" y2="13" className="text-amber" stroke="currentColor" />
              {/* nodes */}
              <circle cx="7" cy="8" r="1.6" fill="currentColor" stroke="none" />
              <circle cx="25" cy="8" r="1.6" fill="currentColor" stroke="none" />
              <circle cx="7" cy="24" r="1.6" fill="currentColor" stroke="none" />
              <circle cx="25" cy="24" r="1.6" fill="currentColor" stroke="none" />
              <circle cx="16" cy="16" r="2.4" fill="currentColor" stroke="none" className="text-teal" />
            </svg>
            <span aria-hidden className="absolute -bottom-px left-1/2 -translate-x-1/2 h-px w-6 bg-gradient-to-r from-transparent via-cyan to-transparent" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight">{profile.name}</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
              {profile.role} · {profile.company}
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md data-[status=active]:text-cyan data-[status=active]:bg-cyan/5"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="size-9 grid place-items-center rounded-md text-muted-foreground hover:text-foreground hover:bg-surface transition-colors"
          >
            <Github className="size-4" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="size-9 grid place-items-center rounded-md text-muted-foreground hover:text-foreground hover:bg-surface transition-colors"
          >
            <Linkedin className="size-4" />
          </a>
          <Link
            to="/contact"
            className="ml-2 inline-flex items-center gap-2 rounded-md bg-cyan text-background px-3.5 py-2 text-sm font-medium hover:bg-cyan/90 transition-colors"
          >
            <Mail className="size-3.5" />
            Hire me
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="md:hidden size-10 grid place-items-center rounded-md hover:bg-surface"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <div className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur">
          <nav className="px-6 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md data-[status=active]:text-cyan data-[status=active]:bg-cyan/5"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border/60">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {profile.role} · {profile.company}
          </div>
          <div className="mt-1 text-sm">
            © {new Date().getFullYear()} {profile.name}. Built with data & intent.
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <a href={profile.socials.github} target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn</a>
          <a href={profile.socials.kaggle} target="_blank" rel="noreferrer" className="hover:text-foreground">Kaggle</a>
          <a href={profile.socials.huggingface} target="_blank" rel="noreferrer" className="hover:text-foreground">HuggingFace</a>
        </div>
      </div>
    </footer>
  );
}
