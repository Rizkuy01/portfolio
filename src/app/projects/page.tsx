import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";

export default function ProjectsIndexPage() {
  return (
    <main className="min-h-screen bg-[#0b0b12] text-white">
      {/* top bar */}
      <div className="border-b border-white/10 bg-black/20 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/#project" className="text-sm text-white/70 hover:text-white">
            ← Back
          </Link>
          <div className="text-sm text-white/60">All Projects</div>
        </div>
      </div>

      {/* header */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-44 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl floaty" />
          <div className="absolute bottom-[-220px] right-[-140px] h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <p className="text-xs text-white/60">My Projects</p>
          <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">
            All Projects
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">
            Daftar lengkap project saya. Klik View Details untuk melihat halaman detail
            (problem, solution, features, dan screenshots).
          </p>
        </div>
      </section>

      {/* grid */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div
              key={p.slug}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10"
            >
              {/* thumb */}
              <div className="relative aspect-[16/10] overflow-hidden bg-white/5">
                <Image
                  src={p.thumb}
                  alt={p.title}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>

              {/* body */}
              <div className="p-5">
                <p className="text-xs text-white/55">{p.tag}</p>
                <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>

                <p className="mt-2 line-clamp-3 text-sm leading-6 text-white/65">
                  {p.overview}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tools.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-200 ring-1 ring-violet-400/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5">
                  <Link
                    href={`/projects/${p.slug}`}
                    className="inline-flex w-full items-center justify-center rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-semibold hover:bg-violet-400"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
