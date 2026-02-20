export default function Footer() {
  return (
    <footer className="border-t border-slate-800 mt-16">
      <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm text-slate-400">
        <p>
          © {new Date().getFullYear()} José Eduardo de Paiva Almeida
        </p>
        <p className="mt-2">
          Desenvolvido com React, Next.js e Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}