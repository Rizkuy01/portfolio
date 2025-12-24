import { FaBriefcase, FaComments, FaHandshake, FaCheckCircle } from "react-icons/fa";
import Reveal from "@/components/Reveal";

const items = [
  {
    title: "Workaholic",
    desc: "I work hard and can adapt quickly to reach goals efficiently.",
    Icon: FaBriefcase,
  },
  {
    title: "Communicative",
    desc: "I can understand needs well and communicate clearly in teamwork.",
    Icon: FaComments,
  },
  {
    title: "Cooperative",
    desc: "I enjoy collaborating and supporting the team to achieve results.",
    Icon: FaHandshake,
  },
  {
    title: "Perfectionist",
    desc: "I care about details and always aim for high-quality results.",
    Icon: FaCheckCircle,
  },
];

export default function WhyHireMe() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="text-center">
        {/* <p className="text-xs text-white/60">Why Hire Me</p> */}
        <Reveal>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Why Hire Me?</h2>
        </Reveal>
      </div>

      <Reveal delay={0.05}>
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {items.map(({ title, desc, Icon }, idx) => (
            <Reveal key={title} delay={0.1 + idx * 0.05}>
              <div
                className={[
                  "group relative overflow-hidden rounded-2xl border p-6 text-center",
                  "transition duration-300 will-change-transform",
                  "hover:-translate-y-1 hover:scale-[1.02]",
                  "border-white/10 bg-white/5",
                ].join(" ")}
              >
                {/* glow on hover */}
                <div className="pointer-events-none absolute -top-10 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-violet-500/0 blur-2xl transition group-hover:bg-violet-500/20" />

                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-violet-500/10 ring-1 ring-violet-400/20 transition duration-300 group-hover:ring-violet-400/40">
                  <Icon className="text-violet-300" size={22} />
                </div>

                <h3 className="mt-5 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
