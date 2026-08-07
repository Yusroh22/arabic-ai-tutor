const steps = [
  {
    title: "Say where you're starting from",
    desc: "Tell your tutor if you're a beginner, intermediate, or advanced learner — every explanation adapts to that.",
  },
  {
    title: "Ask, in Arabic or English",
    desc: "Type a grammar question, a word you don't understand, or a sentence you want checked.",
  },
  {
    title: "Get explained, corrected, and tested",
    desc: "Your tutor explains simply, gives a real example, then asks a short practice question to check it stuck.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="about"
      className="relative border-y border-ink/10 bg-lapis-deep/[0.03] px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="max-w-md font-display text-3xl italic text-ink md:text-4xl">
          How your tutor works
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <div key={s.title} className="relative">
              <div className="mb-4 h-px w-10 bg-gold" />
              <h3 className="font-display text-lg text-ink">{s.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink-soft">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
