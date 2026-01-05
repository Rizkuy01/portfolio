"use client";

import { FaMapMarkerAlt, FaEnvelope, FaLink, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const CONTACT = {
  location: "Karawang, West Java, Indonesia",
  email: "rizkysaputraa2004@gmail.com",
  whatsappNumber: "6282123805041",
  whatsappText: "Halo Rizky, saya lihat portfolio kamu dan ingin diskusi project.",
};

export default function Footer() {
  const waHref = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
    CONTACT.whatsappText
  )}`;

  const handleSocialClick = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleEmailClick = () => {
    window.location.href = "mailto:rizkysaputraa2004@gmail.com";
  };

  return (
    <footer className="relative mt-8 border-t border-white/10 bg-black/20">
      {/* glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 right-10 h-64 w-64 rounded-full bg-violet-600/10 blur-3xl" />
        <div className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          {/* left */}
          <div>
            <p className="text-xs text-white/60">Get in Touch</p>
            <h3 className="mt-2 text-2xl font-bold md:text-3xl">Get in Touch</h3>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/65">
              Have a project idea, looking for collaboration, or just want to chat? Feel free to reach out using the contact information below.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
                  <FaMapMarkerAlt className="text-white/70" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Location</p>
                  <p className="text-sm text-white/60">{CONTACT.location}</p>
                </div>
              </div>

              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10"
              >
                <div className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
                  <FaEnvelope className="text-white/70" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Email</p>
                  <p className="text-sm text-white/60">{CONTACT.email}</p>
                </div>
              </a>

              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10"
              >
                <div className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
                  <FaLink className="text-white/70" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Connect</p>
                  <p className="text-sm text-white/60">
                    Direct chat via WhatsApp
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* right (simple decorative block like design) */}
          <div className="relative md:mt-36 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-white/[0.03] to-violet-500/10 p-6 md:p-8">
            <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-violet-600/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-indigo-500/15 blur-3xl" />

            <h4 className="relative text-lg font-semibold">Let’s collaborate</h4>
            <p className="relative mt-3 text-sm leading-7 text-white/65">
              I'm open to freelance projects, part-time roles, and collaborations. Click the button below to start chatting.
            </p>

            <div className="relative mt-6 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-semibold text-black hover:opacity-90"
              >
                <FaLink /> 
                Connect Now
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white"
              >
                Send Email
              </a>
            </div>

            <p className="relative mt-6 text-xs text-white/45">
              Typically respond within 24 hours.
            </p>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Rizky Saputra. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleSocialClick("https://www.linkedin.com/in/rzkysptrrr/")}
                className="grid h-8 w-8 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="LinkedIn"
                type="button"
              >
                <FaLinkedinIn size={14} />
              </button>
              <button
                onClick={() => handleSocialClick("https://github.com/Rizkuy01")}
                className="grid h-8 w-8 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="GitHub"
                type="button"
              >
                <FaGithub size={14} />
              </button>
              <button
                onClick={() => handleSocialClick("https://www.instagram.com/rzkysptrrr")}
                className="grid h-8 w-8 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="Instagram"
                type="button"
              >
                <FaInstagram size={14} />
              </button>
              <button
                onClick={handleEmailClick}
                className="grid h-8 w-8 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="Email"
                type="button"
              >
                <FaEnvelope size={14} />
              </button>
            </div>
            <p className="text-white/40">
              Built with Next.js + Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
