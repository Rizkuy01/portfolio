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
        <div className="relative mt-12">
          {/* timeline center line */}
          <div className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-violet-500 via-violet-400 via-violet-300 to-transparent" />

          <div className="space-y-16">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <Reveal key={exp.id} delay={0.12 + idx * 0.05}>
                  <div className="flex items-start gap-8">
                    {/* left side */}
                    <div className={`flex-1 ${!isEven ? "hidden md:block" : ""}`}>
                      {isEven && (
                        <div
                          className={[
                            "rounded-2xl border p-5 transition duration-300 will-change-transform",
                            "hover:-translate-y-1 hover:scale-[1.01]",
                            idx === 0
                              ? "border-violet-400/40 bg-violet-500/10 ring-1 ring-violet-400/20"
                              : "border-white/10 bg-white/5 hover:bg-white/10",
                          ].join(" ")}
                        >
                          <div className="flex items-start gap-3">
                            {exp.logo && (
                              <div className="relative h-12 w-16 flex-shrink-0 overflow-hidden rounded-lg">
                                <Image
                                  src={exp.logo}
                                  alt={exp.company}
                                  fill
                                  className="object-contain"
                                />
                              </div>
                            )}
                            {!exp.logo && iconMap[exp.icon] && (
                              <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-lg bg-white/5 ring-1 ring-white/10">
                                {(() => {
                                  const IconComponent = iconMap[exp.icon];
                                  return <IconComponent size={24} className="text-violet-300" />;
                                })()}
                              </div>
                            )}
                            <div className="flex-1">
                              <p className="text-xs font-semibold text-violet-300">{exp.period}</p>
                              <h3 className="mt-1 font-semibold">{exp.company}</h3>
                              <p className="text-sm text-white/70">{exp.position}</p>
                            </div>
                          </div>
                          <p className="mt-3 text-xs leading-6 text-white/60">{exp.description}</p>
                          <p className="mt-2 text-xs text-white font-bold">{exp.location}</p>
                        </div>
                      )}
                    </div>

                    {/* center timeline node */}
                    <div className="flex flex-col items-center pt-2">
                      <div className="h-5 w-5 rounded-full border-3 border-violet-400 bg-black" />
                    </div>

                    {/* right side */}
                    <div className={`flex-1 ${isEven ? "hidden md:block" : ""}`}>
                      {!isEven && (
                        <div
                          className={[
                            "rounded-2xl border p-5 transition duration-300 will-change-transform",
                            "hover:-translate-y-1 hover:scale-[1.01]",
                            idx === 1
                              ? "border-violet-400/40 bg-violet-500/10 ring-1 ring-violet-400/20"
                              : "border-white/10 bg-white/5 hover:bg-white/10",
                          ].join(" ")}
                        >
                          <div className="flex items-start gap-3">
                            {exp.logo && (
                              <div className="relative h-12 w-16 flex-shrink-0 overflow-hidden rounded-lg">
                                <Image
                                  src={exp.logo}
                                  alt={exp.company}
                                  fill
                                  className="object-contain"
                                />
                              </div>
                            )}
                            {!exp.logo && iconMap[exp.icon] && (
                              <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-lg bg-white/5 ring-1 ring-white/10">
                                {(() => {
                                  const IconComponent = iconMap[exp.icon];
                                  return <IconComponent size={24} className="text-violet-300" />;
                                })()}
                              </div>
                            )}
                            <div className="flex-1">
                              <p className="text-xs font-semibold text-violet-300">{exp.period}</p>
                              <h3 className="mt-1 font-semibold">{exp.company}</h3>
                              <p className="text-sm text-white/70">{exp.position}</p>
                            </div>
                          </div>
                          <p className="mt-3 text-xs leading-6 text-white/60">{exp.description}</p>
                          <p className="mt-2 text-xs text-white font-bold">{exp.location}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
