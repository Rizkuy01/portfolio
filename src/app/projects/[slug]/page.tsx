"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getPrevNext, getProject } from "@/data/projects";
import { FaGithub } from "react-icons/fa";


export default function ProjectDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;

  const project = slug ? getProject(slug) : undefined;
  const { prev, next } = slug ? getPrevNext(slug) : { prev: undefined, next: undefined };


  if (!slug) {
    return (
      <main className="min-h-screen bg-[#0b0b12] text-white p-10">
        Loading slug...
      </main>
    );
  }

  if (!project) {
    return (
      <main className="min-h-screen bg-[#0b0b12] text-white p-10">
        <p className="text-white/70">Project not found: {slug}</p>
        <Link href="/#project" className="mt-4 inline-block text-violet-400">
          ← Back to projects
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0b0b12] text-white">
      {/* top bar */}
      <div className="border-b border-white/10 bg-black/20 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/#project" className="text-sm text-white/70 hover:text-white">
            ← Back
          </Link>
          <div className="text-sm text-white/60">{project.tag}</div>
        </div>
      </div>

      {/* hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-44 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl floaty" />
          <div className="absolute bottom-[-220px] right-[-140px] h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 md:py-16">
          <div>
            <p className="text-xs text-white/60">Project</p>
            <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">
              {project.title}
            </h1>

            <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/70">
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">
                {project.year}
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">
                {project.role}
              </span>
            </div>

            <p className="mt-6 text-sm leading-7 text-white/70">
              {project.overview}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tools.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-200 ring-1 ring-violet-400/20"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md bg-violet-500 px-5 py-2.5 text-sm font-medium hover:bg-violet-400"
                >
                  Live Demo
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white"
                >
                  <FaGithub className="text-white/80" />
                  Repository
                </a>
              )}
              <Link
                href="/#project"
                className="rounded-md border border-white/20 px-5 py-2.5 text-sm font-medium text-white/80 hover:border-white/40 hover:text-white"
              >
                All Projects
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <Image
                src={project.thumb}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* content */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold">Problem</h2>
            <p className="mt-3 text-sm leading-7 text-white/70">
              {project.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold">Solution</h2>
            <p className="mt-3 text-sm leading-7 text-white/70">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-lg font-semibold">Key Features</h3>
          <ul className="mt-4 grid gap-2 text-sm text-white/70 md:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-violet-400" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <h3 className="mt-10 text-lg font-semibold">Screenshots</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {project.gallery.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-white/5"
            >
              <Image src={src} alt={`Screenshot ${i + 1}`} fill className="object-cover" />
            </div>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-6xl px-4 pb-16">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                {prev ? (
                <Link
                    href={`/projects/${prev.slug}`}
                    className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm text-white/80 hover:bg-white/10"
                >
                    ← Prev: <span className="text-white">{prev.title}</span>
                </Link>
                ) : (
                <div />
                )}

                {next ? (
                <Link
                    href={`/projects/${next.slug}`}
                    className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm text-white/80 hover:bg-white/10"
                >
                    Next: <span className="text-white">{next.title}</span> →
                </Link>
                ) : (
                <div />
                )}
            </div>
        </div>
      </section>
    </main>
  );
}
