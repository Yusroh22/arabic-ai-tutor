import Link from "next/link";
import GeometricPattern from "./GeometricPattern";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <GeometricPattern />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pb-24 pt-16 text-center md:pb-32 md:pt-24">
        <span className="mb-6 animate-fade-up rounded-full border border-gold/40 bg-parchment-dim px-4 py-1.5 font-body text-xs font-medium uppercase tracking-[0.18em] text-gold-dim">
          Your personal Arabic tutor, always awake
        </span>

        <h1 className="animate-fade-up font-display text-4xl italic leading-[1.15] text-ink [animation-delay:100ms] sm:text-5xl md:text-6xl">
          Learn Arabic with your{" "}
          <span className="not-italic text-lapis-deep">AI Tutor</span>
        </h1>

        <p className="mt-6 max-w-xl animate-fade-up font-body text-lg leading-relaxed text-ink-soft [animation-delay:200ms]">
          Learn, practise, and understand Arabic with a personal AI tutor
          that adapts to your level.
        </p>

        <div className="mt-10 flex animate-fade-up flex-col gap-4 [animation-delay:300ms] sm:flex-row">
          <Link
            href="/tutor"
            className="rounded-full bg-lapis-deep px-8 py-3.5 font-body text-sm font-semibold text-parchment shadow-[0_8px_24px_-8px_rgba(15,39,64,0.5)] transition hover:bg-lapis"
          >
            Start Learning
          </Link>
          <Link
            href="/tutor"
            className="rounded-full border border-ink/15 bg-transparent px-8 py-3.5 font-body text-sm font-semibold text-ink transition hover:border-gold hover:text-gold-dim"
          >
            Try AI Tutor
          </Link>
        </div>

        <div className="mt-4 font-naskh ar-text text-xl text-ink-soft/70 opacity-0 animate-fade-in [animation-delay:600ms] [animation-fill-mode:forwards]">
          تعلّم العربية بثقة
        </div>
      </div>
    </section>
  );
}
