import { Uitgave, UITGAVE_CATEGORIEEN } from "@/lib/admin/uitgaven";
import { invoer, label } from "../../ui";

function centenNaarInvoer(cent: number): string {
  return (cent / 100).toFixed(2).replace(".", ",");
}

/** Invulvelden voor een uitgave; hergebruikt door de nieuw- en bewerkpagina. */
export default function UitgaveVelden({
  uitgave,
  standaardDatum,
}: {
  uitgave?: Uitgave;
  standaardDatum: string;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className={label} htmlFor="leverancier">
          Leverancier *
        </label>
        <input
          id="leverancier"
          name="leverancier"
          required
          placeholder="bijv. Coolblue B.V."
          defaultValue={uitgave?.leverancier}
          className={invoer}
        />
      </div>
      <div>
        <label className={label} htmlFor="factuurnummer">
          Factuurnummer leverancier
        </label>
        <input
          id="factuurnummer"
          name="factuurnummer"
          defaultValue={uitgave?.factuurnummer ?? ""}
          className={invoer}
        />
      </div>
      <div className="sm:col-span-2">
        <label className={label} htmlFor="omschrijving">
          Omschrijving *
        </label>
        <input
          id="omschrijving"
          name="omschrijving"
          required
          placeholder="bijv. Nanlite FC-60B LED-lamp"
          defaultValue={uitgave?.omschrijving}
          className={invoer}
        />
      </div>
      <div>
        <label className={label} htmlFor="datum">
          Factuurdatum *
        </label>
        <input
          id="datum"
          name="datum"
          type="date"
          required
          defaultValue={uitgave?.datum ?? standaardDatum}
          className={invoer}
        />
      </div>
      <div>
        <label className={label} htmlFor="categorie">
          Categorie
        </label>
        <select
          id="categorie"
          name="categorie"
          defaultValue={uitgave?.categorie ?? "apparatuur"}
          className={invoer}
        >
          {UITGAVE_CATEGORIEEN.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={label} htmlFor="bedrag_excl">
          Bedrag excl. btw *
        </label>
        <input
          id="bedrag_excl"
          name="bedrag_excl"
          required
          inputMode="decimal"
          placeholder="185,95"
          defaultValue={uitgave ? centenNaarInvoer(uitgave.bedrag_excl_cent) : ""}
          className={`${invoer} text-right`}
        />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className={label} htmlFor="btw_tarief">
            Btw-tarief
          </label>
          <select id="btw_tarief" name="btw_tarief" defaultValue="21" className={invoer}>
            <option value="21">21%</option>
            <option value="9">9%</option>
            <option value="0">0%</option>
          </select>
        </div>
        <div>
          <label className={label} htmlFor="btw_bedrag">
            Btw-bedrag
          </label>
          <input
            id="btw_bedrag"
            name="btw_bedrag"
            inputMode="decimal"
            placeholder="auto"
            defaultValue={uitgave ? centenNaarInvoer(uitgave.btw_cent) : ""}
            className={`${invoer} text-right`}
          />
        </div>
      </div>
      <div className="sm:col-span-2">
        <label className={label} htmlFor="opmerking">
          Opmerking (optioneel)
        </label>
        <input
          id="opmerking"
          name="opmerking"
          placeholder="bijv. ordernummer, betaalwijze"
          defaultValue={uitgave?.opmerking ?? ""}
          className={invoer}
        />
      </div>
      <p className="text-xs text-dim sm:col-span-2">
        Laat het btw-bedrag leeg om het uit het tarief te berekenen. Staat er op de factuur
        een ander bedrag (bijv. meerdere tarieven of een korting), vul dan dat bedrag in.
      </p>
    </div>
  );
}
