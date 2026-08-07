import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-12 text-center md:flex-row md:justify-between md:px-10 md:text-left">
      <div className="flex items-center gap-2">
        <span className="font-kufi text-lg text-lapis-deep">هُدى</span>
        <span className="font-body text-sm text-ink-soft">
          Hudā · your AI Arabic tutor
        </span>
      </div>
      <Link
        href="/tutor"
        className="font-body text-sm font-medium text-lapis-deep underline decoration-gold/50 underline-offset-4 hover:decoration-gold"
      >
        Start a conversation →
      </Link>
    </footer>
  );
}
