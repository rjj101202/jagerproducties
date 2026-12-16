import Link from "next/link";
import { alleFacturen } from "@/lib/admin/db";
import { alleUitgaven } from "@/lib/admin/uitgaven";
import {
  aangifteDeadline,
  berekenJaar,
  beschikbareJaren,
  huidigKwartaal,
  Periode,
} from "@/lib/admin/cijfers";
import { berekenTotalen, datumNL, euro } from "@/lib/admin/types";
import { knopStil, kop, paneel } from "../../ui";

function Bedrag({ cent, teken = false }: { cent: number; teken?: boolean }) {
  const kleur =
    teken && cent < 0 ? "text-green-400" : teken && cent > 0 ? "text-rec" : "text-ink";
  return <span className={`font-mono ${kleur}`}>{euro(cent)}</span>;
}

/** Kaart met de kerncijfers van één kwartaal of het hele jaar. */
function PeriodeKaart({
  p,
  actief,
  jaar,
}: {
  p: Periode;
  actief: boolean;
  jaar: number;
}) {
  const nogLeeg = p.facturen.length === 0 && p.uitgaven.length === 0;
  const teBetalen = p.btw_te_betalen_cent;
  return (
    <div className={`${paneel} ${actief ? "border-amber/60" : ""}`}>
      <div className="mb-4 flex items-baseline justify-between">
        <h3 className="font-display text-xl uppercase tracking-wide text-ink">{p.label}</h3>
        {actief ? (
          <span className="rounded-full border border-amber/50 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber">
            huidig
          </span>
        ) : null}
      </div>

      {nogLeeg ? (
        <p className="text-sm text-dim">Nog niets geboekt.</p>
      ) : (
        <dl className="space-y-1.5 text-sm">
          <div className="flex justify-between text-dim">
            <dt>Omzet excl. btw</dt>
            <dd>
              <Bedrag cent={p.omzet_cent} />
            </dd>
          </div>
          <div className="flex justify-between text-dim">
            <dt>Uitgaven excl. btw</dt>
            <dd>
              <Bedrag cent={-p.uitgaven_cent} />
            </dd>
          </div>
          <div className="flex justify-between border-t border-line pt-1.5 font-medium text-ink">
            <dt>Resultaat</dt>
            <dd>
              <Bedrag cent={p.resultaat_cent} />
            </dd>
          </div>

          <div className="flex justify-between pt-4 text-dim">
            <dt>Btw over omzet</dt>
            <dd>
              <Bedrag cent={p.btw_omzet_cent} />
            </dd>
          </div>
          <div className="flex justify-between text-dim">
            <dt>Voorbelasting (btw uitgaven)</dt>
            <dd>
              <Bedrag cent={-p.btw_uitgaven_cent} />
            </dd>
          </div>
          <div className="flex justify-between border-t border-line pt-1.5 font-medium text-ink">
            <dt>{teBetalen < 0 ? "Btw terug te krijgen" : "Btw te betalen"}</dt>
            <dd>
              <Bedrag cent={Math.abs(teBetalen)} />
            </dd>
          </div>
        </dl>
      )}

      {p.kwartaal > 0 ? (
        <p className="mt-4 font-mono text-[11px] text-dim">
          Aangifte en betaling uiterlijk {datumNL(aangifteDeadline(jaar, p.kwartaal))}
        </p>
      ) : null}
    </div>
  );
}

/** Detailregels per kwartaal: de btw-rubrieken plus alle facturen en uitgaven. */
function PeriodeDetails({ p }: { p: Periode }) {
  if (p.facturen.length === 0 && p.uitgaven.length === 0) return null;
  const tarieven = Object.keys(p.omzet_per_tarief)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <details className="rounded-lg border border-line bg-panel">
      <summary className="cursor-pointer px-5 py-4 font-mono text-xs uppercase tracking-wider text-dim transition hover:text-ink">
        {p.label} — {p.facturen.length}{" "}
        {p.facturen.length === 1 ? "factuur" : "facturen"}, {p.uitgaven.length}{" "}
        {p.uitgaven.length === 1 ? "uitgave" : "uitgaven"}
      </summary>
      <div className="border-t border-line px-5 py-5">
        {tarieven.length > 0 ? (
          <div className="mb-6">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-amber">
              Voor de aangifte (rubriek 1)
            </p>
            <table className="w-full text-sm">
              <tbody>
                {tarieven.map((t) => (
                  <tr key={t} className="text-dim">
                    <td className="py-0.5">
                      {t === 21
                        ? "1a. Leveringen/diensten belast met hoog tarief"
                        : t === 9
                          ? "1b. Leveringen/diensten belast met laag tarief"
                          : "1e. Leveringen/diensten belast met 0%"}
                    </td>
                    <td className="py-0.5 text-right font-mono">
                      {euro(p.omzet_per_tarief[t])}
                    </td>
                    <td className="py-0.5 pl-6 text-right font-mono text-ink">
                      {euro(p.btw_per_tarief[t] ?? 0)}
                    </td>
                  </tr>
                ))}
                <tr className="text-dim">
                  <td className="py-0.5">5b. Voorbelasting</td>
                  <td />
                  <td className="py-0.5 pl-6 text-right font-mono text-ink">
                    {euro(p.btw_uitgaven_cent)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : null}

        {p.facturen.length > 0 ? (
          <div className="mb-6">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-dim">
              Verkoopfacturen
            </p>
            <ul className="divide-y divide-line">
              {p.facturen.map((f) => {
                const t = berekenTotalen(f.regels);
                return (
                  <li key={f.id} className="flex flex-wrap items-center gap-x-4 py-2 text-sm">
                    <Link
                      href={`/admin/facturen/${f.id}`}
                      className="font-mono text-ink hover:text-amber"
                    >
                      {f.nummer}
                    </Link>
                    <span className="hidden font-mono text-xs text-dim sm:inline">
                      {datumNL(f.datum)}
                    </span>
                    <span className="flex-1 truncate text-dim">{f.klant_naam}</span>
                    <span className="font-mono text-ink">{euro(t.subtotaal_cent)}</span>
                    <span className="w-24 text-right font-mono text-xs text-dim">
                      btw {euro(t.btw_cent)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}

        {p.uitgaven.length > 0 ? (
          <div>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-dim">
              Uitgaven
            </p>
            <ul className="divide-y divide-line">
              {p.uitgaven.map((u) => (
                <li key={u.id} className="flex flex-wrap items-center gap-x-4 py-2 text-sm">
                  <Link
                    href={`/admin/uitgaven/${u.id}`}
                    className="text-ink hover:text-amber"
                  >
                    {u.leverancier}
                  </Link>
                  <span className="hidden font-mono text-xs text-dim sm:inline">
                    {datumNL(u.datum)}
                  </span>
                  <span className="flex-1 truncate text-dim">{u.omschrijving}</span>
                  <span className="font-mono text-ink">{euro(u.bedrag_excl_cent)}</span>
                  <span className="w-24 text-right font-mono text-xs text-dim">
                    btw {euro(u.btw_cent)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </details>
  );
}

export default async function BtwPagina({
  searchParams,
}: {
  searchParams: Promise<{ jaar?: string }>;
}) {
  const [{ jaar: jaarParam }, facturen, uitgaven] = await Promise.all([
    searchParams,
    alleFacturen(),
    alleUitgaven(),
  ]);

  const jaren = beschikbareJaren(facturen, uitgaven);
  const nu = huidigKwartaal();
  const jaar = jaren.includes(Number(jaarParam)) ? Number(jaarParam) : nu.jaar;
  const cijfers = berekenJaar(jaar, facturen, uitgaven);

  const concepten = facturen.filter(
    (f) => f.status === "concept" && f.datum.startsWith(String(jaar))
  ).length;

  const categorieen = new Map<string, number>();
  for (const u of cijfers.jaar.uitgaven) {
    categorieen.set(u.categorie, (categorieen.get(u.categorie) ?? 0) + u.bedrag_excl_cent);
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className={kop}>Btw &amp; cijfers {jaar}</h1>
        <div className="flex flex-wrap gap-2">
          {jaren.map((j) => (
            <Link
              key={j}
              href={`/admin/btw?jaar=${j}`}
              className={`${knopStil} ${j === jaar ? "border-amber text-ink" : ""}`}
            >
              {j}
            </Link>
          ))}
        </div>
      </div>

      <p className="mb-8 max-w-3xl text-sm text-dim">
        Per kwartaal zie je wat je aan de Belastingdienst betaalt: de btw over je verstuurde
        en betaalde facturen min de voorbelasting over je uitgaven. Conceptfacturen tellen niet
        mee
        {concepten > 0
          ? ` (er ${concepten === 1 ? "staat" : "staan"} nog ${concepten} concept${concepten === 1 ? "" : "en"} in ${jaar})`
          : ""}
        . Alles telt op factuurdatum.
      </p>

      <div className="mb-10 grid gap-4 md:grid-cols-2">
        {cijfers.kwartalen.map((p) => (
          <PeriodeKaart
            key={p.kwartaal}
            p={p}
            jaar={jaar}
            actief={jaar === nu.jaar && p.kwartaal === nu.kwartaal}
          />
        ))}
      </div>

      <h2 className="mb-4 font-mono text-xs uppercase tracking-wider text-dim">
        Jaaroverzicht {jaar}
      </h2>
      <div className="mb-10 grid gap-4 lg:grid-cols-[1fr_1fr]">
        <PeriodeKaart p={cijfers.jaar} jaar={jaar} actief={false} />
        <div className={paneel}>
          <h3 className="mb-4 font-display text-xl uppercase tracking-wide text-ink">
            Uitgaven per categorie
          </h3>
          {categorieen.size === 0 ? (
            <p className="text-sm text-dim">Nog geen uitgaven in {jaar}.</p>
          ) : (
            <dl className="space-y-1.5 text-sm">
              {[...categorieen.entries()]
                .sort((a, b) => b[1] - a[1])
                .map(([cat, cent]) => (
                  <div key={cat} className="flex justify-between text-dim">
                    <dt className="capitalize">{cat}</dt>
                    <dd>
                      <Bedrag cent={cent} />
                    </dd>
                  </div>
                ))}
              <div className="flex justify-between border-t border-line pt-1.5 font-medium text-ink">
                <dt>Totaal excl. btw</dt>
                <dd>
                  <Bedrag cent={cijfers.jaar.uitgaven_cent} />
                </dd>
              </div>
              <div className="flex justify-between text-dim">
                <dt>Totaal incl. btw</dt>
                <dd>
                  <Bedrag cent={cijfers.jaar.uitgaven_cent + cijfers.jaar.btw_uitgaven_cent} />
                </dd>
              </div>
            </dl>
          )}
        </div>
      </div>

      <h2 className="mb-4 font-mono text-xs uppercase tracking-wider text-dim">
        Details per kwartaal
      </h2>
      <div className="space-y-3">
        {cijfers.kwartalen.map((p) => (
          <PeriodeDetails key={p.kwartaal} p={p} />
        ))}
        {cijfers.jaar.facturen.length === 0 && cijfers.jaar.uitgaven.length === 0 ? (
          <p className="text-sm text-dim">Nog geen facturen of uitgaven in {jaar}.</p>
        ) : null}
      </div>
    </div>
  );
}
