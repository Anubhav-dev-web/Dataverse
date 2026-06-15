import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { z } from "zod";
import {
  Calendar,
  Check,
  Github,
  Linkedin,
  Mail,
  Send,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { profile } from "@/data/portfolio";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · Anubhav Verma" },
      {
        name: "description",
        content:
          "Get in touch with Anubhav Verma — Data Analyst at GlobalLogic. Available for new analytics & BI opportunities.",
      },
      { property: "og:title", content: "Contact · Anubhav Verma" },
      { property: "og:description", content: "Let's build something with your data." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80),
  email: z.string().trim().email("Enter a valid email").max(160),
  message: z.string().trim().min(10, "Message is too short").max(1000),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((iss) => {
        errs[iss.path[0] as string] = iss.message;
      });
      setErrors(errs);
      return;
    }
    setErrors({});
    setState("loading");
    // mailto fallback — works without a backend
    await new Promise((r) => setTimeout(r, 700));
    const mail = `mailto:${profile.email}?subject=${encodeURIComponent(
      `Portfolio inquiry from ${form.name}`,
    )}&body=${encodeURIComponent(form.message + "\n\n— " + form.name + " <" + form.email + ">")}`;
    window.location.href = mail;
    setState("success");
  };

  const socials = [
    { icon: Github, label: "GitHub", href: profile.socials.github, user: "@Anubhav-dev-web" },
    { icon: Linkedin, label: "LinkedIn", href: profile.socials.linkedin, user: "anubhav-verma-g64" },
    { icon: ExternalLink, label: "Kaggle", href: profile.socials.kaggle, user: "tonystarkm1" },
    { icon: ExternalLink, label: "HuggingFace", href: profile.socials.huggingface, user: "anubhav-g64" },
  ];

  return (
    <section className="pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
          Contact
        </div>
        <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight max-w-3xl">
          Let's turn your data into a <span className="text-gradient">decision</span>.
        </h1>
        <p className="mt-4 text-muted-foreground max-w-2xl">
          Open to senior analyst, BI engineering, and analytics-leaning data
          roles. Reply within 24 hours.
        </p>

        <div className="mt-12 grid lg:grid-cols-[1.2fr_1fr] gap-6">
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="panel rounded-2xl p-7"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label="Name"
                value={form.name}
                onChange={(v) => setForm({ ...form, name: v })}
                error={errors.name}
                placeholder="Your full name"
              />
              <Field
                label="Email"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                error={errors.email}
                placeholder="you@company.com"
                type="email"
              />
            </div>
            <div className="mt-4">
              <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Message
              </label>
              <textarea
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role, dataset, or problem you're tackling."
                className="mt-1.5 w-full rounded-md bg-background/60 border border-input px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan/60 focus:ring-2 focus:ring-cyan/20 transition resize-none"
              />
              {errors.message ? (
                <div className="mt-1 text-xs text-danger">{errors.message}</div>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={state === "loading"}
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-cyan text-background px-5 py-2.5 text-sm font-medium hover:bg-cyan/90 transition-colors disabled:opacity-60 glow-cyan"
            >
              {state === "loading" ? (
                <Loader2 className="size-4 animate-spin" />
              ) : state === "success" ? (
                <Check className="size-4" />
              ) : (
                <Send className="size-4" />
              )}
              {state === "success" ? "Opening your email client" : "Send message"}
            </button>
            {state === "success" ? (
              <div className="mt-3 text-xs text-success">
                Thanks — your default mail app should open with the draft ready.
              </div>
            ) : null}
          </motion.form>

          <div className="space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="panel rounded-xl p-5 flex items-start gap-4 group hover:border-cyan/40 transition-colors"
            >
              <div className="size-10 rounded-md bg-cyan/10 text-cyan grid place-items-center">
                <Mail className="size-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Direct
                </div>
                <div className="font-medium">{profile.email}</div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  Replies within ~24h
                </div>
              </div>
            </a>

            <div className="panel rounded-xl p-5 flex items-start gap-4">
              <div className="size-10 rounded-md bg-teal/10 text-teal grid place-items-center">
                <Calendar className="size-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Schedule
                </div>
                <div className="font-medium">Book a 30-min intro call</div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  Calendly link coming soon
                </div>
              </div>
            </div>

            <div className="panel rounded-xl p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-3">
                Elsewhere
              </div>
              <div className="grid grid-cols-2 gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-md border border-border px-3 py-2.5 hover:border-cyan/40 hover:bg-surface/60 transition-colors"
                  >
                    <s.icon className="size-4 text-cyan" />
                    <div className="min-w-0">
                      <div className="text-xs font-medium">{s.label}</div>
                      <div className="font-mono text-[10px] text-muted-foreground truncate">
                        {s.user}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-md bg-background/60 border border-input px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan/60 focus:ring-2 focus:ring-cyan/20 transition"
      />
      {error ? <div className="mt-1 text-xs text-danger">{error}</div> : null}
    </div>
  );
}
