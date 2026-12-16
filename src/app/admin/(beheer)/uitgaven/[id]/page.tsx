import { notFound } from "next/navigation";
import { getUitgave } from "@/lib/admin/uitgaven";
import { euro } from "@/lib/admin/types";
import { uitgaveBijwerkenActie, uitgaveVerwijderenActie } from "../../../actions";
import { foutmelding, knop, knopGevaar, kop, paneel } from "../../../ui";
import UitgaveVelden from "../UitgaveVelden";

export default async function UitgaveBewerken({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ fout?: string }>;
}) {
  const [{ id }, { fout }] = await Promise.all([params, searchParams]);
  const uitgave = await getUitgave(Number(id));
  if (!uitgave) notFound();

  return (
    <div className="max-w-2xl">
      <h1 className={`${kop} mb-2`}>{uitgave.leverancier}</h1>
      <p className="mb-8 font-mono text-xs text-dim">
        {euro(uitgave.bedrag_excl_cent)} excl. · btw {euro(uitgave.btw_cent)} · incl.{" "}
        {euro(uitgave.bedrag_excl_cent + uitgave.btw_cent)}
      </p>
      {fout ? <p className={foutmelding}>{fout}</p> : null}

      <div className={paneel}>
        <form action={uitgaveBijwerkenActie}>
          <input type="hidden" name="id" value={uitgave.id} />
          <UitgaveVelden uitgave={uitgave} standaardDatum={uitgave.datum} />
          <button type="submit" className={`${knop} mt-6`}>
            Opslaan
          </button>
        </form>
      </div>

      <form action={uitgaveVerwijderenActie} className="mt-6">
        <input type="hidden" name="id" value={uitgave.id} />
        <button type="submit" className={knopGevaar}>
          Uitgave verwijderen
        </button>
      </form>
    </div>
  );
}
