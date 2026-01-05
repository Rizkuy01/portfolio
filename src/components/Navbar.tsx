"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const nav = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Project", href: "#project", id: "project" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const ids = nav.map((n) => n.id);

    const observer = new IntersectionObserver(
      (entries) => {
        // ambil yang paling terlihat
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];

        if (visible?.target?.id) setActive(visible.target.id);
      },
      { root: null, threshold: [0.2, 0.35, 0.5], rootMargin: "-20% 0px -60% 0px" }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="#home" className="font-semibold tracking-wide">
          <span className="text-white">Rizky</span>
          <span className="text-violet-400">Portfolio</span>
        </Link>

        {/* desktop nav */}
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {nav.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className={[
                "transition",
                active === i.id ? "text-white" : "text-white/70 hover:text-white",
              ].join(" ")}
            >
              {i.label}
            </Link>
          ))}
        </nav>

        {/* right actions */}
        <div className="flex items-center gap-2">
          <Link
            href="#contact"
            className="hidden rounded-md bg-violet-500 px-4 py-2 text-sm font-medium hover:bg-violet-400 md:inline-flex"
          >
            Contact Me
          </Link>

          {/* hamburger */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="border-t border-white/10 bg-black/60 backdrop-blur md:hidden">
          <div className="mx-auto max-w-6xl px-4 py-4">
            <div className="flex flex-col gap-3">
              {nav.map((i) => (
                <Link
                  key={i.href}
                  href={i.href}
                  onClick={() => setOpen(false)}
                  className={[
                    "rounded-lg px-3 py-2 text-sm transition",
                    active === i.id
                      ? "bg-white/10 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white",
                  ].join(" ")}
                >
                  {i.label}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-lg bg-violet-500 px-4 py-2 text-sm font-semibold hover:bg-violet-400"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
