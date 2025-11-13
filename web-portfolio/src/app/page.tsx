"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const skills = [
  { label: "React", description: "Hooks-first architecture with Suspense and streaming." },
  { label: "Angular", description: "Angular Elements, signals, and Nx monorepos." },
  { label: "TypeScript", description: "4+ years crafting typed APIs and design systems." },
  { label: "Testing", description: "Vitest, Jest, Cypress, and Playwright pipelines." },
  { label: "Tooling", description: "Vite, Turborepo, Storybook, GraphQL codegen." },
  { label: "Deployment", description: "Vercel CI/CD, feature environments, observability." }
];

const timeline = [
  {
    company: "FinSight",
    role: "Frontend Engineer",
    period: "2023 — Present",
    impact: "Re-architected investor dashboards using Next.js App Router with Angular microfrontends, enabling parallel releases across 6 squads.",
  },
  {
    company: "Nova Retail",
    role: "UI Engineer",
    period: "2022 — 2023",
    impact: "Designed and shipped a federated design system adopted by both Angular and React teams in three months.",
  },
  {
    company: "BrightLabs",
    role: "Frontend Developer",
    period: "2021 — 2022",
    impact: "Delivered marketing automation visualizations with live data pipelines and granular permissioning.",
  },
];

const achievements = [
  {
    metric: "35% faster",
    description: "Average delivery time after introducing shared React + Angular component contracts.",
  },
  {
    metric: "4M MAU",
    description: "Retail storefronts supported by a unified design system.",
  },
  {
    metric: "A11y 100",
    description: "Consistent Lighthouse accessibility scores across all product surfaces.",
  },
];

const caseStudies = [
  {
    name: "FinSight Analytics",
    summary: "Hybrid React/Angular data stories with live collaboration and annotation.",
    stack: ["Next.js", "Angular Elements", "Storybook"],
    link: "https://github.com/example/finsight-analytics",
  },
  {
    name: "Nova Design System",
    summary: "Token-driven design system consumed across web and mobile apps.",
    stack: ["Angular", "React", "Nx"],
    link: "https://github.com/example/nova-design-system",
  },
  {
    name: "Velocity Monitor",
    summary: "Engineering metrics surfaced from GitHub, Jira, and Linear with actionable alerts.",
    stack: ["Next.js", "Supabase", "Temporal"],
    link: "https://github.com/example/velocity-monitor",
  },
];

function ReactSpotlight() {
  const tracks = useMemo(
    () => [
      {
        title: "Streaming UI",
        description:
          "Composable React Server Components with suspense boundaries enabling progressive hydration and instant perceived load.",
        signals: ["React 18", "Server Actions", "Edge Rendering"],
      },
      {
        title: "State Machines",
        description:
          "Model complex user journeys with XState and expose simplified hooks for Angular consumers via custom elements.",
        signals: ["XState", "Shared Contracts", "Cypress"],
      },
      {
        title: "DX Automation",
        description:
          "Turborepo orchestrated build pipelines, linting, visual regression tests, and semantic release notes in under 8 minutes.",
        signals: ["Turborepo", "Playwright", "Changesets"],
      },
    ],
    []
  );
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="react-showcase" className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_25px_60px_rgba(15,23,42,0.4)] backdrop-blur">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-gradient">React Delivery Playbook</h2>
          <p className="text-sm text-slate-300">
            Opinionated approaches that keep features shipping on schedule without sacrificing polish.
          </p>
        </div>
        <div className="flex gap-2">
          {tracks.map((track, index) => (
            <button
              key={track.title}
              onClick={() => setActiveIndex(index)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeIndex === index
                  ? "bg-sky-500 text-white shadow"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {track.title}
            </button>
          ))}
        </div>
      </header>
      <article className="mt-6 grid gap-4 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <p className="text-lg text-slate-100">{tracks[activeIndex].description}</p>
          <ul className="flex flex-wrap gap-2">
            {tracks[activeIndex].signals.map((item) => (
              <li
                key={item}
                className="rounded-full border border-sky-400/40 bg-sky-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-200"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Workflow Snapshot</h3>
          <ul className="mt-3 space-y-3 text-sm text-slate-200">
            <li>▹ Feature flags wired into Vercel environments per PR.</li>
            <li>▹ Storybook stories co-located with React Server Components.</li>
            <li>▹ Visual regression gates automate design approvals.</li>
          </ul>
        </div>
      </article>
    </section>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-20 sm:px-10">
      <section className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-4 py-2 text-sky-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            <span>Available for frontend leadership roles</span>
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Avery Chen helps product teams ship reliable experiences across React and Angular.
          </h1>
          <p className="text-lg text-slate-300">
            Three years of delivering fast, resilient frontends for data-heavy products. I connect design systems, DX
            tooling, and real-world constraints so cross-functional teams can scale without friction.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="#react-showcase"
              className="rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold tracking-wide text-slate-950 transition hover:bg-sky-400"
            >
              View React Practice
            </Link>
            <a
              href="mailto:hello@averychen.dev"
              className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/40"
            >
              Start a Conversation
            </a>
          </div>
        </div>
        <div className="grid gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          {achievements.map((item) => (
            <div key={item.metric} className="space-y-1">
              <p className="text-3xl font-semibold text-gradient">{item.metric}</p>
              <p className="text-sm text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-white">Core Stack</h2>
            <p className="text-sm text-slate-300">Balanced across accessibility, performance, and delivery velocity.</p>
          </div>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-400">
            React · Angular
          </span>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <article
              key={skill.label}
              className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 transition hover:border-sky-500/40"
            >
              <h3 className="text-lg font-semibold text-slate-100">{skill.label}</h3>
              <p className="mt-2 text-sm text-slate-300">{skill.description}</p>
            </article>
          ))}
        </div>
      </section>

      <ReactSpotlight />

      <section className="grid gap-5 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-white">Career Timeline</h2>
            <p className="text-sm text-slate-300">Pragmatic experience delivering cross-framework products.</p>
          </div>
          <span className="text-xs uppercase tracking-[0.3em] text-slate-400">3 years shipping</span>
        </header>
        <div className="space-y-6">
          {timeline.map((entry) => (
            <article key={entry.company} className="grid gap-4 rounded-2xl border border-white/10 bg-slate-950/80 p-6 lg:grid-cols-[220px_1fr]">
              <div className="space-y-2">
                <p className="text-sm font-semibold uppercase tracking-wide text-sky-300">{entry.period}</p>
                <h3 className="text-xl font-semibold text-white">{entry.role}</h3>
                <p className="text-sm text-slate-300">{entry.company}</p>
              </div>
              <p className="text-base leading-relaxed text-slate-200">{entry.impact}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 rounded-3xl border border-sky-500/20 bg-slate-900/60 p-8 backdrop-blur">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-white">Featured Work</h2>
            <p className="text-sm text-slate-300">Selected projects highlighting cross-framework collaboration.</p>
          </div>
          <Link
            href="https://github.com/example"
            target="_blank"
            className="rounded-full border border-sky-400/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-200 transition hover:border-sky-400"
          >
            GitHub
          </Link>
        </header>
        <div className="grid gap-4 md:grid-cols-3">
          {caseStudies.map((project) => (
            <article key={project.name} className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-slate-950/70 p-6">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-slate-100">{project.name}</h3>
                <p className="text-sm text-slate-300">{project.summary}</p>
                <ul className="flex flex-wrap gap-2 text-xs uppercase tracking-wide text-sky-200">
                  {project.stack.map((item) => (
                    <li key={item} className="rounded-full border border-sky-500/20 px-3 py-1">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={project.link}
                target="_blank"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 hover:text-sky-200"
              >
                View Repository
                <span aria-hidden>↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-emerald-400/30 bg-emerald-400/10 p-8 backdrop-blur">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-white">Angular Collaboration Layer</h2>
            <p className="text-sm text-emerald-100">
              On-the-ground snapshot of how I ship Angular widgets that drop seamlessly into React architectures.
            </p>
          </div>
          <span className="rounded-full border border-emerald-200/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-100">
            Angular Elements
          </span>
        </header>
        <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
          <developer-showcase className="block w-full"></developer-showcase>
        </div>
      </section>

      <footer className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-8 text-sm text-slate-300 backdrop-blur lg:flex-row lg:items-center lg:justify-between">
        <p>© {new Date().getFullYear()} Avery Chen. Crafted with React & Angular, deployed to Vercel.</p>
        <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.2em] text-slate-400">
          <a href="mailto:hello@averychen.dev" className="hover:text-sky-200">
            Email
          </a>
          <Link href="https://linkedin.com/in/example" target="_blank" className="hover:text-sky-200">
            LinkedIn
          </Link>
          <Link href="https://github.com/example" target="_blank" className="hover:text-sky-200">
            GitHub
          </Link>
        </div>
      </footer>
    </main>
  );
}
