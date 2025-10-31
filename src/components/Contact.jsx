import React, { useState } from 'react';
import { Mail } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, simulate a submission success
    setStatus('Thanks! Your message has been sent.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(300px_250px_at_10%_80%,rgba(16,185,129,0.15),transparent_60%),radial-gradient(300px_250px_at_90%_20%,rgba(236,72,153,0.12),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Let’s work together</h2>
          <p className="mt-2 text-white/70 max-w-2xl">Have a project in mind or want to collaborate? Drop a message and I’ll get back shortly.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-white/70 mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-md border border-white/10 bg-black/40 px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-400/50"
                  placeholder="Ada Lovelace"
                />
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-md border border-white/10 bg-black/40 px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-400/50"
                  placeholder="you@domain.com"
                />
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-1">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  className="w-full rounded-md border border-white/10 bg-black/40 px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-400/50 resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-md bg-emerald-500 hover:bg-emerald-400 text-black px-5 py-2.5 font-medium transition-colors"
              >
                <Mail size={18} className="mr-2" /> Send Message
              </button>
              {status && <p className="text-sm text-emerald-300 mt-2">{status}</p>}
            </form>
          </div>
          <div className="flex flex-col justify-center">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">Availability</h3>
                <p className="text-white/80">Open for freelance and full‑time opportunities.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold">Expertise</h3>
                <p className="text-white/80">Frontend (React, TypeScript), Backend (FastAPI, Node), Cloud (Vercel, AWS), Databases (MongoDB, Postgres).</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold">Location</h3>
                <p className="text-white/80">Remote • Worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
