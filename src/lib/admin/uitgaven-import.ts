import { UitgaveInvoer } from "./uitgaven";

/**
 * Inkoopfacturen die eenmalig via "Importeren" op /admin/uitgaven worden
 * ingelezen. Dubbele factuurnummers (zelfde leverancier) worden overgeslagen,
 * dus de knop is veilig om vaker aan te klikken.
 */
export const IMPORT_UITGAVEN: UitgaveInvoer[] = [
  {
    leverancier: "Budget Cameraverhuur B.V. (Budgetcam)",
    omschrijving: "Huur 40\" C-Stand, Aputure Light Storm 600d Pro, Aputure Quick Dome 90cm (18–20 nov)",
    factuurnummer: "847719",
    categorie: "huur",
    datum: "2026-11-18",
    bedrag_excl_cent: 15900,
    btw_cent: 3339,
    opmerking: "Reservering 1361443, betaald per pin",
  },
  {
    leverancier: "Budget Cameraverhuur B.V. (Budgetcam)",
    omschrijving: "Huur Sony A7 IV body, Fader ND 82mm, Sony FE 24-70mm F2.8 GM II (19–20 nov)",
    factuurnummer: "847801",
    categorie: "huur",
    datum: "2026-11-19",
    bedrag_excl_cent: 14350,
    btw_cent: 3014,
    opmerking: "Reservering 1361077, betaald per pin",
  },
  {
    leverancier: "Antagonist B.V.",
    omschrijving: "Domein padelplek.com, 02-12-2026 t/m 01-12-2027 (incl. korting eerste jaar)",
    factuurnummer: "2183464",
    categorie: "software & hosting",
    datum: "2026-12-02",
    bedrag_excl_cent: 1020,
    btw_cent: 214,
    opmerking: "Vooruitbetaald",
  },
  {
    leverancier: "Coolblue B.V.",
    omschrijving: "Nanlite Octagonal Softbox 40cm FM Mount + Nanlite FC-60B LED Bi-color Spot Light",
    factuurnummer: "716181508",
    categorie: "apparatuur",
    datum: "2026-12-06",
    bedrag_excl_cent: 18595,
    btw_cent: 3905,
    opmerking: "Order 102232969, betaald met iDEAL",
  },
  {
    leverancier: "Cameranu B.V.",
    omschrijving: "Caruba LS-2 Lampstatief Geveerd 256cm",
    factuurnummer: "2600321047",
    categorie: "apparatuur",
    datum: "2026-12-06",
    bedrag_excl_cent: 2558,
    btw_cent: 537,
    opmerking: "Order 179655950634, betaald in winkel (Mollie)",
  },
];
