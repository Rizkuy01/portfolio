import Image from "next/image";
import { FaGithub, FaInstagram, FaLinkedinIn, FaEnvelope } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* background grid + glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(139,92,246,0.18),transparent_45%),radial-gradient(circle_at_right,rgba(79,70,229,0.10),transparent_40%)]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:48px_48px]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
        {/* left text */}
        <div>
          <p className="text-sm text-white/70">Hello Buds</p>

          <h1 className="mt-2 text-4xl font-extrabold leading-tight md:text-5xl">
            I am <span className="text-violet-400">Muhammad Rizky Saputra</span>
          </h1>

          <p className="mt-3 text-sm text-white/70">Web Development Enthusiast</p>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/65">
            I&apos;m a Fullstack Web Developer with over three years of experience in building responsive web applications and dashboards. I focus on creating user-centered interfaces, collaborating with teams, and continuously improving UI/UX and modern web development skills.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/cv.pdf"
              className="inline-flex items-center justify-center rounded-md bg-violet-500 px-5 py-2.5 text-sm font-medium hover:bg-violet-400"
            >
              Download CV
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-md border border-white/20 px-5 py-2.5 text-sm font-medium text-white/80 hover:border-white/40 hover:text-white"
            >
              More
            </a>
          </div>
        </div>

        {/* right image */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-tr from-violet-500/20 to-indigo-500/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/profile.png"
                alt="Profile"
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* dekorasi bubble kecil */}
            <div className="pointer-events-none absolute -right-6 top-10 h-20 w-20 rounded-full bg-violet-500/20 blur-xl" />
            <div className="pointer-events-none absolute right-6 top-6 h-2 w-2 rounded-full bg-violet-400" />
            <div className="pointer-events-none absolute right-10 top-10 h-3 w-3 rounded-full border border-violet-400/60" />
          </div>

          {/* socials */}
          <div className="pointer-events-auto mt-6 flex items-center justify-end gap-3 text-white/70">
            <span className="mr-2 text-xs text-white/60">Find Me On</span>

            <a
              href="https://www.linkedin.com/in/rzkysptrrr/"
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto grid h-9 w-9 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://github.com/Rizkuy01"
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto grid h-9 w-9 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.instagram.com/rzkysptrrr"
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto grid h-9 w-9 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href="mailto:rizkysaputraa2004@gmail.com"
              className="pointer-events-auto grid h-9 w-9 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
