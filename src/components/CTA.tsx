"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FaPaperPlane, FaWhatsapp, FaUser } from "react-icons/fa";

const WA_NUMBER = "6282123805041";

export default function CTA() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const waHref = useMemo(() => {
    const text = `Halo Rizky, saya ${name || "(tanpa nama)"}.\n\n${message || "(tanpa pesan)"}\n\nDikirim dari website portfolio.`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  }, [name, message]);

  return (
    <section className="mx-auto max-w-6xl px-4 pb-14" id="contact">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-white/[0.03] to-violet-500/10 p-6 md:p-10">
        {/* glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-violet-600/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" />

        <div className="relative grid gap-8 md:grid-cols-2 md:items-center">
          {/* left */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70">
              <FaPaperPlane className="text-violet-300" />
              Let&apos;s build something great
            </p>

            <h3 className="mt-4 text-2xl font-extrabold leading-tight md:text-3xl">
              Have a project in mind?
              <span className="block text-violet-300">Chat me on WhatsApp.</span>
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/65">
              Fill out the quick form below, then click the WhatsApp button. Your message will be auto-filled and ready to send.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/#project"
                className="rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white"
              >
                More Projects
              </Link>

              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-semibold text-black hover:opacity-90"
              >
                <FaWhatsapp />
                Contact Me
              </a>
            </div>
          </div>

          {/* right - form */}
          <form
            className="rounded-2xl border border-white/10 bg-black/20 p-5 backdrop-blur md:p-6"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(waHref, "_blank", "noreferrer");
            }}
          >
            <div className="mb-4">
              <label className="mb-2 block text-xs text-white/60">Your Name</label>
              <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                <FaUser className="text-white/50" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/30"
                />
              </div>
            </div>

            <div className="mb-5">
              <label className="mb-2 block text-xs text-white/60">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your project needs..."
                rows={5}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white outline-none placeholder:text-white/30"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-black hover:opacity-90"
            >
              <FaWhatsapp />
              Send via WhatsApp
            </button>

            <p className="mt-3 text-center text-[11px] text-white/45">
              *Please keep the privacy ethics.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
