import postgres from "postgres";
import { db } from "./db";

/**
 * Uitgaven (inkoopfacturen) voor de btw-aangifte en het jaaroverzicht.
 * Bedragen in eurocenten; btw is de voorbelasting die je terugkrijgt.
 */

export const UITGAVE_CATEGORIEEN = [
  "apparatuur",
  "huur",
  "software & hosting",
  "reiskosten",
  "marketing",
  "overig",
] as const;

export type UitgaveCategorie = (typeof UITGAVE_CATEGORIEEN)[number];

export type Uitgave = {
  id: number;
  leverancier: string;
  omschrijving: string;
  factuurnummer: string | null;
  categorie: string;
  datum: string; // YYYY-MM-DD
  bedrag_excl_cent: number;
  btw_cent: number;
  opmerking: string | null;
  created_at: string;
};

export type UitgaveInvoer = Omit<Uitgave, "id" | "created_at">;

declare global {
  var __uitgavenSchemaKlaar: Promise<void> | undefined;
}

async function maakSchema(sql: ReturnType<typeof postgres>) {
  await sql`
    CREATE TABLE IF NOT EXISTS uitgaven (
      id SERIAL PRIMARY KEY,
      leverancier TEXT NOT NULL,
      omschrijving TEXT NOT NULL,
      factuurnummer TEXT,
      categorie TEXT NOT NULL DEFAULT 'overig',
      datum DATE NOT NULL,
      bedrag_excl_cent INTEGER NOT NULL,
      btw_cent INTEGER NOT NULL DEFAULT 0,
      opmerking TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`;
  await sql`CREATE INDEX IF NOT EXISTS uitgaven_datum_idx ON uitgaven (datum)`;
}

async function uitgavenDb() {
  const sql = await db();
  globalThis.__uitgavenSchemaKlaar ??= maakSchema(sql).catch((e) => {
    globalThis.__uitgavenSchemaKlaar = undefined;
    throw e;
  });
  await globalThis.__uitgavenSchemaKlaar;
  return sql;
}

function isoDatum(d: unknown): string {
  if (d instanceof Date) return d.toISOString().slice(0, 10);
  return String(d).slice(0, 10);
}

function alsUitgave(r: postgres.Row): Uitgave {
  return {
    id: r.id,
    leverancier: r.leverancier,
    omschrijving: r.omschrijving,
    factuurnummer: r.factuurnummer,
    categorie: r.categorie,
    datum: isoDatum(r.datum),
    bedrag_excl_cent: Number(r.bedrag_excl_cent),
    btw_cent: Number(r.btw_cent),
    opmerking: r.opmerking,
    created_at: String(r.created_at),
  };
}

export async function alleUitgaven(): Promise<Uitgave[]> {
  const sql = await uitgavenDb();
  const rijen = await sql`SELECT * FROM uitgaven ORDER BY datum DESC, id DESC`;
  return rijen.map(alsUitgave);
}

export async function getUitgave(id: number): Promise<Uitgave | null> {
  const sql = await uitgavenDb();
  const rijen = await sql`SELECT * FROM uitgaven WHERE id = ${id}`;
  return rijen[0] ? alsUitgave(rijen[0]) : null;
}

export async function maakUitgave(u: UitgaveInvoer): Promise<number> {
  const sql = await uitgavenDb();
  const rijen = await sql`
    INSERT INTO uitgaven (leverancier, omschrijving, factuurnummer, categorie, datum, bedrag_excl_cent, btw_cent, opmerking)
    VALUES (${u.leverancier}, ${u.omschrijving}, ${u.factuurnummer}, ${u.categorie}, ${u.datum},
            ${u.bedrag_excl_cent}, ${u.btw_cent}, ${u.opmerking})
    RETURNING id`;
  return rijen[0].id;
}

export async function updateUitgave(id: number, u: UitgaveInvoer): Promise<void> {
  const sql = await uitgavenDb();
  await sql`
    UPDATE uitgaven SET
      leverancier = ${u.leverancier}, omschrijving = ${u.omschrijving},
      factuurnummer = ${u.factuurnummer}, categorie = ${u.categorie}, datum = ${u.datum},
      bedrag_excl_cent = ${u.bedrag_excl_cent}, btw_cent = ${u.btw_cent}, opmerking = ${u.opmerking}
    WHERE id = ${id}`;
}

export async function verwijderUitgave(id: number): Promise<void> {
  const sql = await uitgavenDb();
  await sql`DELETE FROM uitgaven WHERE id = ${id}`;
}

/**
 * Voegt een lijst uitgaven toe; rijen waarvan leverancier + factuurnummer al
 * bestaan worden overgeslagen. Geeft terug hoeveel er zijn toegevoegd.
 */
export async function importeerUitgaven(lijst: UitgaveInvoer[]): Promise<{
  toegevoegd: number;
  overgeslagen: number;
}> {
  const sql = await uitgavenDb();
  let toegevoegd = 0;
  let overgeslagen = 0;
  for (const u of lijst) {
    const bestaand = u.factuurnummer
      ? await sql`
          SELECT id FROM uitgaven
          WHERE leverancier = ${u.leverancier} AND factuurnummer = ${u.factuurnummer}`
      : [];
    if (bestaand.length > 0) {
      overgeslagen++;
      continue;
    }
    await maakUitgave(u);
    toegevoegd++;
  }
  return { toegevoegd, overgeslagen };
}
