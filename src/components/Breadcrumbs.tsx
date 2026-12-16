import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbList, graph } from "@/lib/schema";

export type Crumb = { name: string; path: string };

/** Kruimelpad als nav + BreadcrumbList-schema. */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <JsonLd data={graph(breadcrumbList(items))} />
      <nav aria-label="Kruimelpad">
        <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12px] uppercase tracking-[0.18em] text-dim">
          {items.map((it, i) => {
            const last = i === items.length - 1;
            return (
              <li key={it.path} className="flex items-center gap-3">
                {last ? (
                  <span aria-current="page" className="text-ink">
                    {it.name}
                  </span>
                ) : (
                  <Link href={it.path} className="hover:text-ink">
                    {it.name}
                  </Link>
                )}
                {!last && <span aria-hidden>/</span>}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
