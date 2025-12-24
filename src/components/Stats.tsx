import Reveal from "@/components/Reveal";

const stats = [
  { value: "07", label: "Client Order" },
  { value: "10+", label: "Completed Projects", highlight: true },
  { value: "4.5", label: "Star Rating" },
  { value: "36", label: "Month of Experience" },
];

export default function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-14">
      <Reveal>
        <div className="grid gap-3 md:grid-cols-4">
          {stats.map((s, idx) => (
            <Reveal key={s.label} delay={0.05 + idx * 0.05}>
              <div
                className={[
                  "group relative overflow-hidden rounded-2xl border px-6 py-7 text-center",
                  "transition duration-300 will-change-transform",
                  "hover:-translate-y-1 hover:scale-[1.02]",
                  s.highlight
                    ? "border-violet-400/50 bg-violet-500/10 ring-1 ring-violet-400/25"
                    : "border-white/10 bg-white/5 hover:bg-white/10",
                ].join(" ")}
              >
                {/* glow on hover */}
                <div className="pointer-events-none absolute -top-10 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-violet-500/0 blur-2xl transition group-hover:bg-violet-500/20" />

                <div className="text-2xl font-extrabold tracking-wide md:text-3xl">
                  {s.value}
                </div>
                <div className="mt-2 text-xs text-white/60">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
