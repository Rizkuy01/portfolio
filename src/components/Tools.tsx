import { FaFigma, FaNodeJs, FaReact, FaLaravel } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";
import Reveal from "@/components/Reveal";

const tools = [
  { name: "Figma", Icon: FaFigma },
  { name: "Node.js", Icon: FaNodeJs },
  { name: "React", Icon: FaReact },
  { name: "Laravel", Icon: FaLaravel },
  { name: "Next.js", Icon: SiNextdotjs },
];
export default function Tools() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-16" id="skills">
        <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-violet-600/10 blur-3xl" />
            <div className="absolute -bottom-28 left-0 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
        </div>
      {/* watermark text */}
      <div className="pointer-events-none absolute inset-x-0 top-6 hidden select-none md:block">
        <p className="text-center text-6xl font-extrabold tracking-widest text-white/5">
          TOOLS AND SKILLS
        </p>
      </div>

      <div className="relative text-center">
        <Reveal>
          <p className="text-xs text-white/60">My Kit to Create the Digital Art.</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Tools and skills</h2>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="relative mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {tools.map(({ name, Icon }, idx) => (
            <Reveal key={name} delay={0.12 + idx * 0.04}>
              <div
                className={[
                  "group relative overflow-hidden rounded-2xl border p-6 text-center",
                  "transition duration-300 will-change-transform",
                  "hover:-translate-y-1 hover:scale-[1.03]",
                  "border-white/10 bg-white/5",
                ].join(" ")}
              >
                {/* glow on hover */}
                <div className="pointer-events-none absolute -top-10 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-violet-500/0 blur-2xl transition group-hover:bg-violet-500/20" />

                <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-black/20 ring-1 ring-white/10 transition duration-300 group-hover:ring-white/20">
                  <Icon className="text-white/85" size={34} />
                </div>

                <p className="mt-4 text-sm font-semibold text-white/85">{name}</p>
                <p className="mt-1 text-[11px] text-white/45">Used in workflow</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
