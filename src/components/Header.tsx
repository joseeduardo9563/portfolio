import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold text-white">
          José Eduardo
        </Link>

        <nav className="flex items-center gap-6 text-sm text-slate-300">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          <Link href="/#projects" className="hover:text-white transition">
            Projetos
          </Link>
          <a
            href="https://linkedin.com/in/jose-eduardo-de-paiva-almeida"
            target="_blank"
            className="hover:text-white transition"
          >
            LinkedIn
          </a>
          <a
            href="mailto:josee.almeida@outlook.com"
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-500 transition"
          >
            Contato
          </a>
        </nav>
      </div>
    </header>
  );
}