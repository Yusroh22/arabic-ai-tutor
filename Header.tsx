import Link from "next/link";

export default function Header() {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10">
      <Link href="/" className="flex items-center gap-2">
        <span className="font-kufi text-2xl text-lapis-deep">هُدى</span>
        <span className="font-display text-lg tracking-tight text-ink">
          Hudā
        </span>
      </Link>

      <nav className="hidden items-center gap-8 font-body text-sm text-ink-soft md:flex">
        <a href="#pillars" className="transition hover:text-lapis-deep">
          What you&apos;ll learn
        </a>
        <a href="#about" className="transition hover:text-lapis-deep">
          How it works
        </a>
      </nav>

      <Link
        href="/tutor"
        className="rounded-full border border-lapis-deep/20 bg-lapis-deep px-5 py-2.5 font-body text-sm font-medium text-parchment transition hover:bg-lapis"
      >
        Try AI Tutor
      </Link>
    </header>
  );
}
