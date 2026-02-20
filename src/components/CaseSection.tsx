export default function CaseSection({
  title,
  text,
  bullets,
}: {
  title: string;
  text?: string;
  bullets?: string[];
}) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold">{title}</h2>
      {text && <p className="mt-2 text-slate-300 leading-relaxed">{text}</p>}
      {bullets && (
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300">
          {bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
      )}
    </section>
  );
}