import Reveal from "@/components/Reveal";
import { FaPalette, FaCode, FaChartLine } from "react-icons/fa";

const services = [
  { title: "Content Design", desc: "Crafting visually compelling and strategically designed content that tells your brand story and engages your audience effectively.", Icon: FaPalette },
  { title: "Website Development", desc: "Building fast, responsive, and modern web applications with cutting-edge technologies to elevate your digital presence.", active: true, Icon: FaCode },
  { title: "Digital Marketing", desc: "Driving measurable results through data-driven strategies and creative campaigns that connect your brand with the right audience.", Icon: FaChartLine },
];

export default function Services() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <Reveal>
        <p className="text-center text-xs text-white/60">What Do I Offer</p>
      </Reveal>

      <Reveal delay={0.05}>
        <h2 className="mx-auto mt-3 max-w-2xl text-center text-2xl font-bold leading-snug md:text-3xl">
          Creates Professional Design That&apos;s
          <br className="hidden md:block" /> Oriented Towards Client Needs
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-10 rounded-2xl border border-white/10 bg-black/30 p-5">
          <div className="grid gap-4 md:grid-cols-3">
            {services.map((s, idx) => (
              <Reveal key={s.title} delay={0.12 + idx * 0.06}>
                <div
                  className={[
                    "group relative overflow-hidden rounded-2xl border p-6",
                    "transition duration-300 will-change-transform",
                    "hover:-translate-y-1 hover:scale-[1.01]",
                    s.active
                      ? "border-violet-400/60 bg-violet-500/10 ring-1 ring-violet-400/30"
                      : "border-white/10 bg-white/5 hover:bg-white/10",
                  ].join(" ")}
                >
                  {/* glow on hover */}
                  <div className="pointer-events-none absolute -top-10 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-violet-500/0 blur-2xl transition group-hover:bg-violet-500/20" />

                  {/* icon */}
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 transition duration-300 group-hover:ring-white/20">
                    <s.Icon className="text-violet-300" size={24} />
                  </div>

                  <h3 className="text-base font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/65">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.35}>
            <div className="mt-6 flex items-center justify-center gap-2">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-6 rounded-full bg-violet-400/80" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </div>
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}
