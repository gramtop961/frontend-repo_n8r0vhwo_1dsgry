import React from 'react';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Realtime Collaboration Suite',
    description:
      'A multiplayer editing platform with CRDTs, presence, and end‑to‑end encryption. Built with React, WebSockets, and FastAPI.',
    tags: ['React', 'CRDT', 'FastAPI', 'WebSockets'],
    href: '#',
  },
  {
    title: 'AI‑Powered Issue Triage',
    description:
      'Classifies and routes bug reports using embeddings and few‑shot prompts. Includes analytics and feedback loops.',
    tags: ['Python', 'OpenAI', 'Postgres', 'D3.js'],
    href: '#',
  },
  {
    title: 'Headless Commerce Starter',
    description:
      'Composable storefront with serverless functions, Stripe payments, and CMS integration. Optimized for lighthouse scores.',
    tags: ['Next.js', 'Stripe', 'Tailwind', 'Serverless'],
    href: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(350px_200px_at_20%_20%,rgba(16,185,129,0.15),transparent_60%),radial-gradient(350px_200px_at_80%_60%,rgba(59,130,246,0.12),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Selected Projects</h2>
          <p className="mt-2 text-white/70 max-w-2xl">A few highlights that showcase my approach to DX, performance, and thoughtful UI design.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <a
              key={p.title}
              href={p.href}
              target={p.href.startsWith('http') ? '_blank' : undefined}
              rel={p.href.startsWith('http') ? 'noreferrer' : undefined}
              className="group relative rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors p-5 overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-emerald-400/10 blur-2xl" />
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold tracking-tight group-hover:text-white">{p.title}</h3>
                <ExternalLink className="text-white/40 group-hover:text-white/70" size={18} />
              </div>
              <p className="mt-2 text-sm text-white/80">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs rounded-full bg-black/40 border border-white/10 px-2 py-1 text-white/70">
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
