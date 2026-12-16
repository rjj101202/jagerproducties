import { berekenTotalen, Factuur } from "./types";
import { Uitgave } from "./uitgaven";

/**
 * Kwartaal- en jaarcijfers voor de btw-aangifte en het jaaroverzicht.
 *
 * Omzet telt op factuurdatum (factuurstelsel) en alleen voor verstuurde of
 * betaalde facturen; concepten tellen niet mee. Uitgaven tellen op de datum
 * van de inkoopfactuur. Alles in eurocenten.
 */

export type Periode = {
  /** 1 t/m 4 voor een kwartaal, 0 voor het hele jaar */
  kwartaal: number;
  jaar: number;
  label: string;
  /** omzet excl. btw per btw-tarief, bijv. { 21: 120000 } */
  omzet_per_tarief: Record<number, number>;
  /** verschuldigde btw over de omzet per tarief */
  btw_per_tarief: Record<number, number>;
  omzet_cent: number;
  btw_omzet_cent: number;
  uitgaven_cent: number;
  /** voorbelasting: btw die je over uitgaven terugkrijgt */
  btw_uitgaven_cent: number;
  /** btw_omzet - btw_uitgaven; negatief = je krijgt terug */
  btw_te_betalen_cent: number;
  /** omzet - uitgaven, beide excl. btw */
  resultaat_cent: number;
  facturen: (Factuur & { klant_naam: string })[];
  uitgaven: Uitgave[];
};

export function kwartaalVan(isoDatum: string): number {
  const maand = Number(isoDatum.slice(5, 7));
  return Math.ceil(maand / 3);
}

export function jaarVan(isoDatum: string): number {
  return Number(isoDatum.slice(0, 4));
}

export function huidigKwartaal(nu = new Date()): { jaar: number; kwartaal: number } {
  return { jaar: nu.getFullYear(), kwartaal: Math.ceil((nu.getMonth() + 1) / 3) };
}

function legePeriode(jaar: number, kwartaal: number): Periode {
  return {
    kwartaal,
    jaar,
    label: kwartaal === 0 ? `Heel ${jaar}` : `Q${kwartaal} ${jaar}`,
    omzet_per_tarief: {},
    btw_per_tarief: {},
    omzet_cent: 0,
    btw_omzet_cent: 0,
    uitgaven_cent: 0,
    btw_uitgaven_cent: 0,
    btw_te_betalen_cent: 0,
    resultaat_cent: 0,
    facturen: [],
    uitgaven: [],
  };
}

function telFactuur(p: Periode, f: Factuur & { klant_naam: string }) {
  const t = berekenTotalen(f.regels);
  for (const r of f.regels) {
    const excl = Math.round(r.aantal * r.prijs_cent);
    p.omzet_per_tarief[r.btw] = (p.omzet_per_tarief[r.btw] ?? 0) + excl;
  }
  for (const [tarief, cent] of Object.entries(t.btw_per_tarief)) {
    const k = Number(tarief);
    p.btw_per_tarief[k] = (p.btw_per_tarief[k] ?? 0) + cent;
  }
  p.omzet_cent += t.subtotaal_cent;
  p.btw_omzet_cent += t.btw_cent;
  p.facturen.push(f);
}

function telUitgave(p: Periode, u: Uitgave) {
  p.uitgaven_cent += u.bedrag_excl_cent;
  p.btw_uitgaven_cent += u.btw_cent;
  p.uitgaven.push(u);
}

function sluitAf(p: Periode) {
  p.btw_te_betalen_cent = p.btw_omzet_cent - p.btw_uitgaven_cent;
  p.resultaat_cent = p.omzet_cent - p.uitgaven_cent;
}

/** Vier kwartalen plus jaartotaal (index 0 = heel jaar, 1..4 = kwartalen). */
export function berekenJaar(
  jaar: number,
  facturen: (Factuur & { klant_naam: string })[],
  uitgaven: Uitgave[]
): { jaar: Periode; kwartalen: Periode[] } {
  const totaal = legePeriode(jaar, 0);
  const kwartalen = [1, 2, 3, 4].map((k) => legePeriode(jaar, k));

  for (const f of facturen) {
    if (f.status === "concept" || jaarVan(f.datum) !== jaar) continue;
    telFactuur(kwartalen[kwartaalVan(f.datum) - 1], f);
    telFactuur(totaal, f);
  }
  for (const u of uitgaven) {
    if (jaarVan(u.datum) !== jaar) continue;
    telUitgave(kwartalen[kwartaalVan(u.datum) - 1], u);
    telUitgave(totaal, u);
  }
  for (const p of kwartalen) sluitAf(p);
  sluitAf(totaal);
  return { jaar: totaal, kwartalen };
}

/** Alle jaren waar facturen of uitgaven in zitten, plus het huidige jaar. */
export function beschikbareJaren(
  facturen: { datum: string; status: string }[],
  uitgaven: { datum: string }[]
): number[] {
  const jaren = new Set<number>([new Date().getFullYear()]);
  for (const f of facturen) if (f.status !== "concept") jaren.add(jaarVan(f.datum));
  for (const u of uitgaven) jaren.add(jaarVan(u.datum));
  return [...jaren].sort((a, b) => b - a);
}

/** Uiterste aangifte-/betaaldatum: laatste dag van de maand ná het kwartaal. */
export function aangifteDeadline(jaar: number, kwartaal: number): string {
  // maand ná het kwartaal: april, juli, oktober, januari (volgend jaar)
  const maand = kwartaal * 3 + 1; // 4, 7, 10, 13
  const d = new Date(jaar, maand, 0); // dag 0 = laatste dag van de maand ervoor
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}
