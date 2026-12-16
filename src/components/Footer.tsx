import Link from "next/link";
import { EMAIL, KVK, SERVICE_LINKS, SOCIAL_LINKS, TEL } from "@/lib/site";

const PAGES = [
  { href: "/bedrijven", label: "Video voor bedrijven" },
  { href: "/events", label: "Video voor events" },
  { href: "/werk", label: "Werk" },
  { href: "/over", label: "Over Remy" },
  { href: "/contact", label: "Contact" },
];

const linkCls =
  "font-mono text-[12px] uppercase tracking-[0.16em] text-dim transition-colors hover:text-ink";

/** Footer: contactgegevens, diensten, socials en KvK. */
export default function Footer() {
  return (
    <footer className="border-t border-line bg-coal">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="text-center">
          <a
            href={`mailto:${EMAIL}`}
            className="font-display text-2xl uppercase tracking-wide text-amber hover:text-ink sm:text-3xl"
          >
            {EMAIL}
          </a>
          <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.18em] text-dim">
            Videograaf Utrecht · Tel: {TEL} · werkt door heel Nederland
          </p>
        </div>

        <div className="mt-14 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
          <nav aria-label="Diensten">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">
              Diensten
            </p>
            <ul className="mt-4 space-y-2">
              {SERVICE_LINKS.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className={linkCls}>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Pagina's">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">
              Pagina&apos;s
            </p>
            <ul className="mt-4 space-y-2">
              {PAGES.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={linkCls}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {SOCIAL_LINKS.length > 0 && (
            <nav aria-label="Social">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">
                Volg
              </p>
              <ul className="mt-4 space-y-2">
                {SOCIAL_LINKS.map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer me"
                      className={linkCls}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        <div className="mt-12 flex flex-col items-center gap-2 border-t border-line pt-8 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">
            © 2026 Jager Producties · videoproductie Utrecht · KVK {KVK}
          </p>
        </div>
      </div>
    </footer>
  );
}
