export type FaqItem = { q: string; a: string };

/** Veelgestelde vragen als details/summary, in de mono/slate-stijl van de site. */
export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="mt-10 border-t border-line">
      {items.map((it, i) => (
        <details key={it.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-baseline gap-4 py-6 md:gap-8 [&::-webkit-details-marker]:hidden">
            <span className="shrink-0 font-mono text-sm text-amber">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex-1 font-display text-xl uppercase tracking-wide sm:text-2xl">
              {it.q}
            </span>
            <span
              aria-hidden
              className="font-mono text-amber transition-transform duration-300 group-open:rotate-90"
            >
              ▶
            </span>
          </summary>
          <p className="max-w-2xl pb-7 pl-[calc(1rem+2ch)] text-[15.5px] leading-relaxed text-dim md:pl-[calc(2rem+2ch)]">
            {it.a}
          </p>
        </details>
      ))}
    </div>
  );
}
