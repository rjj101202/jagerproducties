import Link from "next/link";
import { alleUitgaven } from "@/lib/admin/uitgaven";
import { IMPORT_UITGAVEN } from "@/lib/admin/uitgaven-import";
import { datumNL, euro } from "@/lib/admin/types";
import { uitgaveMakenActie, uitgavenImporterenActie } from "../../actions";
import { foutmelding, knop, knopStil, kop, paneel, succesmelding } from "../../ui";
import UitgaveVelden from "./UitgaveVelden";

export default async function UitgavenPagina({
  searchParams,
}: {
  searchParams: Promise<{
    fout?: string;
    toegevoegd?: string;
    geimporteerd?: string;
    overgeslagen?: string;
  }>;
}) {
  const [{ fout, toegevoegd, geimporteerd, overgeslagen }, uitgaven] = await Promise.all([
    searchParams,
    alleUitgaven(),
  ]);

  const vandaag = new Date().toISOString().slice(0, 10);
  const totaalExcl = uitgaven.reduce((som, u) => som + u.bedrag_excl_cent, 0);
  const totaalBtw = uitgaven.reduce((som, u) => som + u.btw_cent, 0);

  // Importknop alleen tonen zolang er nog iets uit de vaste lijst ontbreekt
  const nogTeImporteren = IMPORT_UITGAVEN.filter(
    (i) =>
      !uitgaven.some(
        (u) => u.leverancier === i.leverancier && u.factuurnummer === i.factuurnummer
      )
  ).length;
  const mv = (n: number) => (n === 1 ? "factuur" : "facturen");

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className={kop}>Uitgaven</h1>
        <Link href="/admin/btw" className={knopStil}>
          Naar btw &amp; cijfers →
        </Link>
      </div>

      {fout ? <p className={foutmelding}>{fout}</p> : null}
      {toegevoegd ? <p className={succesmelding}>Uitgave toegevoegd.</p> : null}
      {geimporteerd !== undefined ? (
        <p className={succesmelding}>
          {geimporteerd} {mv(Number(geimporteerd))} geïmporteerd
          {Number(overgeslagen) > 0 ? `, ${overgeslagen} stond er al in` : ""}.
        </p>
      ) : null}

      {nogTeImporteren > 0 ? (
        <form action={uitgavenImporterenActie} className={`${paneel} mb-8`}>
          <h2 className="mb-2 font-mono text-xs uppercase tracking-wider text-amber">
            Klaarstaande inkoopfacturen
          </h2>
          <p className="mb-4 text-sm text-dim">
            Er {nogTeImporteren === 1 ? "staat" : "staan"} {nogTeImporteren}{" "}
            {mv(nogTeImporteren)} klaar uit de map Facturen&amp;Uitgaven (Q4 2026: Budgetcam,
            Antagonist, Coolblue, Cameranu). Facturen die er al in staan worden overgeslagen.
          </p>
          <button type="submit" className={knop}>
            Importeer {nogTeImporteren} {mv(nogTeImporteren)}
          </button>
        </form>
      ) : null}

      {uitgaven.length === 0 ? (
        <p className="mb-10 text-sm text-dim">Nog geen uitgaven.</p>
      ) : (
        <div className="mb-12">
          <ul className="divide-y divide-line rounded-lg border border-line bg-panel">
            {uitgaven.map((u) => (
              <li key={u.id}>
                <Link
                  href={`/admin/uitgaven/${u.id}`}
                  className="flex flex-wrap items-center gap-x-6 gap-y-1 px-5 py-4 transition hover:bg-coal/60"
                >
                  <span className="hidden w-32 font-mono text-xs text-dim sm:inline">
                    {datumNL(u.datum)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-ink">
                      {u.leverancier}
                    </span>
                    <span className="block truncate text-xs text-dim">{u.omschrijving}</span>
                  </span>
                  <span className="hidden rounded-full border border-line px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-dim md:inline">
                    {u.categorie}
                  </span>
                  <span className="text-right">
                    <span className="block font-mono text-sm text-ink">
                      {euro(u.bedrag_excl_cent)}
                    </span>
                    <span className="block font-mono text-[11px] text-dim">
                      btw {euro(u.btw_cent)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-right font-mono text-xs text-dim">
            Totaal excl. btw {euro(totaalExcl)} · voorbelasting {euro(totaalBtw)} · incl.{" "}
            {euro(totaalExcl + totaalBtw)}
          </p>
        </div>
      )}

      <div className={paneel}>
        <h2 className="mb-5 font-mono text-xs uppercase tracking-wider text-amber">
          Nieuwe uitgave
        </h2>
        <form action={uitgaveMakenActie}>
          <UitgaveVelden standaardDatum={vandaag} />
          <button type="submit" className={`${knop} mt-6`}>
            Uitgave toevoegen
          </button>
        </form>
      </div>
    </div>
  );
}
