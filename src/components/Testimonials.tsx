import Reveal from "@/components/Reveal";
import { Slate } from "@/components/ui";
import { TESTIMONIALS } from "@/lib/site";

/**
 * Quotes van opdrachtgevers. Rendert niets zolang er geen enkele quote is
 * ingevuld (zie TESTIMONIALS in lib/site.ts), zodat er nooit verzonnen
 * reviews live staan.
 */
export default function Testimonials({ scene = "04" }: { scene?: string }) {
  const items = TESTIMONIALS.filter((t) => t.quote.trim() !== "");
  if (items.length === 0) return null;

  return (
    <section className="border-t border-line px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Slate scene={scene} tc="00:04:02:10" title="Wat opdrachtgevers zeggen" />
        </Reveal>
        <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2">
          {items.map((t) => (
            <blockquote key={t.org} className="bg-coal p-8">
              <p className="text-[17px] leading-relaxed text-ink">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-5 font-mono text-[12px] uppercase tracking-[0.18em] text-dim">
                {t.name ? `${t.name} · ` : ""}
                {t.org}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
