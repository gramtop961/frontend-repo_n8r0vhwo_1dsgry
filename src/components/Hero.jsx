import React from 'react';
import Spline from '@splinetool/react-spline';
import { Rocket } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-24 md:pt-28">
      <div className="absolute inset-0">
        <Spline scene="https://prod.spline.design/VJLoxp84lCdVfdZu/scene.splinecode" style={{ width: '100%', height: '100%' }} />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,0,0,0)_0%,rgba(0,0,0,0.25)_40%,rgba(0,0,0,0.6)_70%,rgba(0,0,0,0.9)_100%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="min-h-[70vh] flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 backdrop-blur">
            <Rocket size={14} className="text-emerald-400" />
            <span>Software Developer • Full‑Stack • Cloud‑Ready</span>
          </div>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
            Building delightful, scalable products
          </h1>
          <p className="mt-4 max-w-2xl text-white/80">
            I craft modern web apps with React, TypeScript, and Python—focusing on performance, DX, and clean design. Explore selected work and feel free to reach out.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="inline-flex items-center justify-center rounded-md bg-emerald-500 hover:bg-emerald-400 text-black px-5 py-2.5 font-medium transition-colors">
              View Projects
            </a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-md border border-white/20 bg-white/5 hover:bg-white/10 px-5 py-2.5 font-medium transition-colors">
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
