import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";
import { SiNextdotjs } from "react-icons/si";
import { FaLaravel, FaReact } from "react-icons/fa";

const iconMap: Record<string, React.ComponentType<{ size: number; className: string }>> = {
  SiNextdotjs,
  FaLaravel,
  FaReact,
};

export default function Projects() {
  return (
    <section id="project" className="mx-auto max-w-6xl px-4 py-14">
      <div className="text-center">
        <Reveal>
          <p className="text-xs text-white/60">My Project</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Latest Project</h2>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10 space-y-4">
          {projects.slice(0, 3).map((p, idx) => (
            <Reveal key={p.slug} delay={0.12 + idx * 0.05}>
              <article
                className={[
                  "flex flex-col gap-4 rounded-2xl border p-5 md:flex-row md:items-center md:justify-between",
                  "group relative overflow-hidden transition duration-300 will-change-transform",
                  "hover:-translate-y-1 hover:scale-[1.01]",
                  idx === 0
                    ? "border-violet-400/40 bg-violet-500/10 ring-1 ring-violet-400/20"
                    : "border-white/10 bg-white/5 hover:bg-white/10",
                ].join(" ")}
              >
                {/* glow on hover */}
                <div className="pointer-events-none absolute -top-10 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-violet-500/0 blur-2xl transition group-hover:bg-violet-500/20" />

                <div className="flex items-center gap-4">
                  <div className="relative flex h-14 w-24 items-center justify-center overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10 transition duration-300 group-hover:ring-white/20">
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-indigo-500/10" />
                    {iconMap[p.icon] && 
                      (() => {
                        const IconComponent = iconMap[p.icon];
                        return <IconComponent size={28} className="text-violet-300 relative z-10" />;
                      })()
                    }
                  </div>

                  <div>
                    <p className="text-xs text-white/60">{p.tag}</p>
                    <h3 className="mt-1 font-semibold">{p.title}</h3>
                  </div>
                </div>

                <Link
                  href={`/projects/${p.slug}`}
                  className="inline-flex items-center justify-center rounded-md bg-violet-500 px-4 py-2 text-sm font-medium hover:bg-violet-400 md:w-auto"
                >
                  View Details
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Reveal>
      <div className="mt-8 flex justify-center">
        <Link
          href="/projects"
          className="text-sm font-semibold text-violet-300 hover:text-violet-200"
        >
          See more project →
        </Link>
      </div>
    </section>
  );
}

export function getProjectIndex(slug: string) {
  return projects.findIndex((p) => p.slug === slug);
}

export function getPrevNext(slug: string) {
  const i = getProjectIndex(slug);
  if (i < 0) return { prev: undefined, next: undefined };

  const prev = i > 0 ? projects[i - 1] : undefined;
  const next = i < projects.length - 1 ? projects[i + 1] : undefined;
  return { prev, next };
}
