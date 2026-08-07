const pillars = [
  {
    emoji: "📖",
    label: "Reading",
    arabic: "القراءة",
    desc: "Sound out script, build fluency, and read real texts.",
  },
  {
    emoji: "📚",
    label: "Vocabulary",
    arabic: "المفردات",
    desc: "Grow a working word bank rooted in everyday use.",
  },
  {
    emoji: "🧠",
    label: "Grammar",
    arabic: "القواعد",
    desc: "Understand structure through plain, worked examples.",
  },
  {
    emoji: "🗣️",
    label: "Speaking",
    arabic: "المحادثة",
    desc: "Practise conversation and get gentle, real corrections.",
  },
  {
    emoji: "🎧",
    label: "Listening",
    arabic: "الاستماع",
    desc: "Train your ear on natural pace and pronunciation.",
  },
  {
    emoji: "✍🏽",
    label: "Writing",
    arabic: "الكتابة",
    desc: "Form letters, connect them, and write full sentences.",
  },
];

export default function Pillars() {
  return (
    <section id="pillars" className="relative mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto mb-14 max-w-xl text-center">
        <h2 className="font-display text-3xl italic text-ink md:text-4xl">
          Everything Arabic, in one place
        </h2>
        <p className="mt-3 font-body text-ink-soft">
          Six pillars your tutor will help you build, at your own pace.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map((p) => (
          <div
            key={p.label}
            className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-parchment-dim/60 p-6 transition hover:border-gold/50 hover:bg-parchment-dim"
          >
            <div className="flex items-start justify-between">
              <span className="text-3xl">{p.emoji}</span>
              <span className="font-kufi text-lg text-lapis-deep/60">
                {p.arabic}
              </span>
            </div>
            <h3 className="mt-5 font-display text-xl text-ink">{p.label}</h3>
            <p className="mt-2 font-body text-sm leading-relaxed text-ink-soft">
              {p.desc}
            </p>
            <div className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 transition group-hover:opacity-100" />
          </div>
        ))}
      </div>
    </section>
  );
}
