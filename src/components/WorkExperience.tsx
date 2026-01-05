import Image from "next/image";
import { experiences } from "@/data/experiences";
import Reveal from "@/components/Reveal";
import { SiNextdotjs } from "react-icons/si";
import { FaLaravel, FaReact } from "react-icons/fa";

const iconMap: Record<string, React.ComponentType<{ size: number; className: string }>> = {
  SiNextdotjs,
  FaLaravel,
  FaReact,
};

export default function WorkExperience() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="text-center">
        <Reveal>
          <p className="text-xs text-white/60">Professional Experience</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Work Experience</h2>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10 space-y-4">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={0.12 + idx * 0.05}>
              <div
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

                <div className="flex flex-1 items-center gap-4">
                  <div className="relative flex h-14 w-24 items-center justify-center overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10 transition duration-300 group-hover:ring-white/20">
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-indigo-500/10" />
                    {exp.logo && (
                      <div className="relative h-10 w-20 rounded-lg overflow-hidden">
                        <Image
                          src={exp.logo}
                          alt={exp.company}
                          fill
                          className="object-contain"
                        />
                      </div>
                    )}
                    {!exp.logo && iconMap[exp.icon] && 
                      (() => {
                        const IconComponent = iconMap[exp.icon];
                        return <IconComponent size={28} className="text-violet-300 relative z-10" />;
                      })()
                    }
                  </div>

                  <div className="flex-1">
                    <p className="text-xs text-white/60">{exp.period} • {exp.location}</p>
                    <h3 className="mt-1 font-semibold">{exp.company}</h3>
                    <p className="text-sm text-white/70">{exp.position}</p>
                    <p className="mt-2 text-xs leading-6 text-white/60">{exp.description}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
