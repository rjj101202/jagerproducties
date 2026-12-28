/**
 * Dienst-landingspagina's: data-gedreven, gerenderd door
 * components/LandingPage.tsx. Elke pagina = één zoekintentie
 * (videograaf Utrecht, aftermovie, bedrijfsfilm, recruitmentvideo).
 *
 * TODO(Remy): prijsindicaties invullen in `price.indication` (nu leeg, dan
 * wordt alleen de neutrale zin getoond) en levertijden in de FAQ's nalopen.
 */
import type { FaqItem } from "@/components/Faq";
import { MEDIA } from "@/lib/site";

export type LandingVideo = {
  title: string;
  src: string;
  meta: string;
  description: string;
  portrait?: boolean;
  /** Interne casuspagina bij deze productie. */
  caseHref?: string;
};

export type Landing = {
  slug: string;
  title: string;
  description: string;
  kicker: string;
  h1: string;
  intro: string;
  /** Scene 01: wat je krijgt. */
  offer: { title: string; intro: string; items: { title: string; body: string }[] };
  videos: LandingVideo[];
  /** Scene 03: werkwijze in vier stappen. */
  steps: { title: string; body: string }[];
  price: {
    title: string;
    body: string;
    /** Bijv. "Een aftermovie van één draaidag begint rond € 950." Leeg = niet tonen. */
    indication: string;
  };
  faq: FaqItem[];
  cta: string;
  /** Verwante pagina's onderaan. */
  related: { href: string; label: string }[];
  /** Optionele interne links direct onder de intro (indexeerbaar, niet in de footer). */
  spotlightLinks?: { href: string; label: string }[];
  serviceName: string;
};

const VIMEO = (id: string) =>
  `https://player.vimeo.com/video/${id}?title=0&byline=0&portrait=0&dnt=1`;

const STEPS_DEFAULT = [
  {
    title: "Gesprek",
    body: "We bellen of drinken koffie. Je vertelt wat je wilt bereiken en voor wie de video is. Ik vertel wat haalbaar is binnen je budget en kom met een voorstel: concept, draaidagen, oplevering en een vaste prijs.",
  },
  {
    title: "Draaidag",
    body: "Ik kom met camera, gimbal, licht, audio en als het past een drone. Ik werk compact en onopvallend, zodat jouw mensen gewoon hun werk kunnen doen en het event niet stilvalt voor de camera.",
  },
  {
    title: "Montage",
    body: "Binnen een paar dagen krijg je een eerste versie. Je kijkt mee, geeft feedback, en ik verwerk die. Twee correctierondes zitten standaard in de prijs.",
  },
  {
    title: "Oplevering",
    body: "Je ontvangt de film in elk formaat dat je nodig hebt: 16:9 voor je website en presentaties, 9:16 en 1:1 voor Instagram, LinkedIn en TikTok. Inclusief ondertiteling als je dat wilt.",
  },
];

export const LANDINGS: Landing[] = [
  {
    slug: "videograaf-utrecht",
    serviceName: "Videograaf Utrecht",
    title: "Videograaf Utrecht voor bedrijven en events",
    description:
      "Zoek je een videograaf in Utrecht? Remy Jager (Jager Producties) maakt bedrijfsfilms, recruitmentvideo's, aftermovies en sportvideo's. Vaste prijs, één aanspreekpunt, heel Nederland.",
    kicker: "Videograaf Utrecht",
    h1: "Videograaf in Utrecht",
    intro:
      "Jager Producties is het videoproductiebedrijf van Remy Jager, gevestigd in Utrecht en werkzaam door heel Nederland. Bedrijfsfilm, recruitmentvideo, aftermovie of sportvideo: één maker die concept, camera en montage in eigen hand houdt.",
    offer: {
      title: "Wat een videograaf uit Utrecht voor je maakt",
      intro:
        "Geen productiehuis met vijf lagen ertussen, maar één videograaf die van het eerste idee tot de laatste frame bij je project blijft. Dit zijn de vier dingen waarvoor bedrijven en organisaties uit Utrecht en de rest van Nederland me bellen.",
      items: [
        {
          title: "Bedrijfsfilm",
          body: "Een film die laat zien wie jullie zijn en waarom klanten voor jullie kiezen. Gedraaid op jullie eigen locatie, met echte medewerkers in plaats van acteurs. Voor je website, beurzen, presentaties en LinkedIn.",
        },
        {
          title: "Recruitmentvideo",
          body: "Kandidaten willen zien waar ze gaan werken en met wie. Een eerlijke recruitmentvideo laat de werkvloer, het team en de sfeer zien, zodat de juiste mensen solliciteren en de verkeerde niet.",
        },
        {
          title: "Aftermovie en eventvideo",
          body: "Kennisevents, festivals, sportdagen, bedrijfsfeesten. Ik film tussen het publiek en monteer een aftermovie die de energie van de dag vasthoudt. Voor Stevin, Swim to Fight Cancer en Kunstmarkt De Bilt deed ik precies dat.",
        },
        {
          title: "Sportvideo en social content",
          body: "Clubvideo's, wedstrijdregistraties en korte verticale video's voor Instagram en TikTok. Uit één draaidag haal ik materiaal waar een club of bedrijf maandenlang mee vooruit kan.",
        },
      ],
    },
    videos: [
      {
        title: "Stevin: kennisevent",
        src: VIMEO("1249620449"),
        meta: "EVENT · UTRECHT",
        description:
          "Videoverslag van het kennisevent van Stevin: sprekers, gesprekken en de sfeer van de dag in één film.",
      },
      {
        title: "De Maaltuin: horecavideo",
        src: VIMEO("1014752844"),
        meta: "HORECA · SFEER",
        description:
          "Horecavideo voor De Maaltuin: keuken, borden en gastvrijheid vertellen samen het verhaal.",
      },
    ],
    steps: STEPS_DEFAULT,
    price: {
      title: "Wat kost een videograaf in Utrecht?",
      body: "Dat hangt af van het aantal draaidagen, de montage en de formaten die je nodig hebt. Daarom werk ik niet met standaardpakketten. Je krijgt na één gesprek een voorstel met een vaste prijs, inclusief reiskosten binnen Nederland en twee correctierondes. Geen verrassingen achteraf.",
      indication: "",
    },
    faq: [
      {
        q: "Wat kost een videograaf in Utrecht?",
        a: "Dat hangt af van draaidagen en montage. Na één gesprek krijg je een voorstel met vaste prijs, zonder verrassingen achteraf.",
      },
      {
        q: "Werk je alleen in Utrecht?",
        a: "Nee. Ik ben gevestigd in Utrecht en werk door heel Nederland; reiskosten zijn onderdeel van de vaste prijs.",
      },
      {
        q: "Hoe snel is een video klaar?",
        a: "Een aftermovie of social-video meestal binnen één tot twee weken na de draaidag, een bedrijfsfilm binnen drie tot vier weken.",
      },
      {
        q: "Film je ook met drone?",
        a: "Ja, ik heb een drone en goede audio-apparatuur; luchtbeelden zijn mogelijk waar dat is toegestaan.",
      },
      {
        q: "Kan je ook verticale video voor social media maken?",
        a: "Ja, ik lever horizontaal en verticaal, zodat dezelfde draaidag ook Instagram-, LinkedIn- en TikTok-content oplevert.",
      },
      {
        q: "Werk je alleen of met een team?",
        a: "Meestal alleen, voor grotere producties met een vast team van videografen en editors.",
      },
    ],
    cta: "Zoek je een videograaf in Utrecht? Eén mailtje is genoeg.",
    spotlightLinks: [
      { href: "/aftermovie-laten-maken", label: "Aftermovie laten maken" },
      { href: "/recruitmentvideo-laten-maken", label: "Recruitmentvideo laten maken" },
      { href: "/bedrijven/revolt", label: "Casus Revolt" },
      { href: "/bedrijven/mpower", label: "Casus MPower" },
    ],
    related: [
      { href: "/bedrijfsfilm-laten-maken", label: "Bedrijfsfilm laten maken" },
      { href: "/recruitmentvideo-laten-maken", label: "Recruitmentvideo laten maken" },
      { href: "/aftermovie-laten-maken", label: "Aftermovie laten maken" },
      { href: "/werk", label: "Bekijk het werk" },
    ],
  },
  {
    slug: "aftermovie-laten-maken",
    serviceName: "Aftermovie",
    title: "Aftermovie laten maken: event, festival of sport",
    description:
      "Aftermovie laten maken in Utrecht of elders in Nederland? Jager Producties filmt tussen het publiek en levert een aftermovie die de energie van je event vasthoudt.",
    kicker: "Aftermovie · Utrecht & heel Nederland",
    h1: "Aftermovie laten maken",
    intro:
      "Het event is voorbij, de aftermovie begint. Eén film die laat zien wat er gebeurde, voor iedereen die erbij was om te delen en voor iedereen die er volgend jaar bij wil zijn. Ik film vanuit het publiek, niet vanaf de zijlijn, en monteer op het ritme van de dag.",
    offer: {
      title: "Wat je krijgt bij een aftermovie",
      intro:
        "Een aftermovie is geen registratie maar een verhaal van twee minuten. De opening, de piek, het moment waarop het publiek loskomt, de afterparty. Dit zit standaard in een aftermovie van Jager Producties.",
      items: [
        {
          title: "Eén film van 60 tot 180 seconden",
          body: "Lang genoeg om de sfeer te laten voelen, kort genoeg om tot het einde te kijken. Gemonteerd op muziek, met geluid van de locatie zodat je de bas bijna voelt.",
        },
        {
          title: "Korte versies voor social media",
          body: "Naast de hoofdfilm krijg je verticale cuts van 15 tot 30 seconden voor Instagram Reels, TikTok en LinkedIn. Zo kun je de dag na het event al posten en weken later nog eens.",
        },
        {
          title: "Dronebeelden waar het kan",
          body: "Een festivalterrein, een zwemevent in open water, een sportpark vol mensen: van bovenaf zie je pas hoe groot het was. Ik vlieg waar dat is toegestaan en veilig is.",
        },
        {
          title: "Snelle oplevering",
          body: "Een teaser binnen 48 uur als je dat wilt, de volledige aftermovie binnen één tot twee weken. Zo lift je mee op de energie die er na het event nog is.",
        },
      ],
    },
    videos: [
      {
        title: "Swim to Fight Cancer: aftermovie Stichtse Vecht",
        src: VIMEO("1014734945"),
        meta: "AFTERMOVIE · DRONE",
        description:
          "Aftermovie van Swim to Fight Cancer in Stichtse Vecht, het zwemevent waar deelnemers geld ophalen voor de strijd tegen kanker.",
      },
      {
        title: "Kunstmarkt De Bilt: sfeerimpressie",
        src: VIMEO("1011277435"),
        meta: "EVENT · SFEER",
        description:
          "Sfeerimpressie van de Kunstmarkt in De Bilt: de kramen, de kunst en de bezoekers in een korte film.",
      },
    ],
    steps: [
      {
        title: "Gesprek",
        body: "Je vertelt wat voor event het is, hoe groot, waar en wanneer. Ik vraag door op het doel: wil je kaarten verkopen voor de volgende editie, sponsors bedanken of deelnemers iets geven om te delen? Daarna krijg je een voorstel met vaste prijs.",
      },
      {
        title: "Eventdag",
        body: "Ik ben er vanaf de opbouw tot het laatste nummer. Compact, met camera en gimbal tussen het publiek, en als het mag de drone erboven. Je hoeft niets te regelen behalve een plek waar ik accu's kan laden.",
      },
      {
        title: "Montage",
        body: "Eerst de teaser voor social, dan de volledige aftermovie. Je kijkt mee op een eerste versie en geeft feedback; twee correctierondes zitten in de prijs.",
      },
      {
        title: "Oplevering",
        body: "Je krijgt de aftermovie in 16:9 en de social-cuts in 9:16, klaar om te uploaden. Met ondertiteling als er gesproken wordt, en met muziek die je mag gebruiken.",
      },
    ],
    price: {
      title: "Wat kost een aftermovie?",
      body: "De prijs hangt af van de duur van het event, het aantal camera's en of er drone bij komt. Je krijgt na één gesprek een voorstel met vaste prijs, inclusief reiskosten in Nederland, muziek en twee correctierondes.",
      indication: "",
    },
    faq: [
      {
        q: "Wat kost een aftermovie?",
        a: "Dat hangt af van de duur van het event, het aantal draaiuren en of er dronebeelden bij komen. Na één gesprek krijg je een voorstel met vaste prijs, zonder verrassingen achteraf.",
      },
      {
        q: "Hoe lang is een aftermovie?",
        a: "Meestal 60 tot 180 seconden. Lang genoeg om de sfeer te laten voelen, kort genoeg om tot het einde te kijken. Daarnaast krijg je korte social-versies van 15 tot 30 seconden.",
      },
      {
        q: "Hoe snel na het event is de aftermovie klaar?",
        a: "Een teaser kan binnen 48 uur, de volledige aftermovie is meestal binnen één tot twee weken klaar.",
      },
      {
        q: "Maak je ook korte social-versies?",
        a: "Ja. Verticale cuts voor Instagram Reels, TikTok en LinkedIn zitten standaard in het voorstel, zodat je dezelfde dag al kunt posten.",
      },
      {
        q: "Film je ook sportevenementen en festivals?",
        a: "Ja. Van zwemevents en voetbaltoernooien tot festivals en kennisevents. Ik ken het ritme van sport en de dynamiek van een vol terrein in het donker.",
      },
      {
        q: "Heb je rechtenvrije muziek?",
        a: "Ja, ik werk met muziek waarvoor een licentie is geregeld, zodat je de aftermovie zonder zorgen op je website en social media kunt zetten.",
      },
    ],
    cta: "Vertel me wanneer je event is, dan hou ik de datum vrij.",
    spotlightLinks: [
      { href: "/events", label: "Eventvideo en portfolio" },
      { href: "/videograaf-utrecht", label: "Videograaf Utrecht" },
      { href: "/bedrijven/mpower", label: "Casus MPower (brand video)" },
    ],
    related: [
      { href: "/events", label: "Alles over eventvideo" },
      { href: "/videograaf-utrecht", label: "Videograaf Utrecht" },
      { href: "/werk", label: "Bekijk het werk" },
    ],
  },
  {
    slug: "bedrijfsfilm-laten-maken",
    serviceName: "Bedrijfsfilm",
    title: "Bedrijfsfilm en bedrijfsvideo laten maken in Utrecht",
    description:
      "Bedrijfsvideo of bedrijfsfilm laten maken in Utrecht? Remy Jager maakt eerlijke bedrijfsfilms voor heel Nederland: concept, draaidag, montage en vaste prijs.",
    kicker: "Bedrijfsfilm · Utrecht",
    h1: "Bedrijfsfilm laten maken",
    intro:
      "Een goede bedrijfsfilm voelt niet als reclame, maar als een eerlijk verhaal dat toevallig heel goed gefilmd is. Als videograaf in Utrecht maak ik bedrijfsvideo's en bedrijfsfilms voor bedrijven door heel Nederland: gedraaid op jullie locatie, met jullie mensen, in jullie woorden.",
    spotlightLinks: [
      { href: "/bedrijven/revolt", label: "Casus Revolt (brand video)" },
      { href: "/bedrijven/mpower", label: "Casus MPower" },
      { href: "/bedrijven/stichting-duos", label: "Casus Stichting Duos" },
      { href: "/recruitmentvideo-laten-maken", label: "Recruitmentvideo laten maken" },
    ],
    offer: {
      title: "Wat je krijgt bij een bedrijfsfilm",
      intro:
        "Een bedrijfsfilm is het eerste wat een klant, partner of kandidaat van je ziet. Hij moet in één minuut duidelijk maken wat jullie doen, voor wie en waarom het jullie zijn. Dit zit in elke bedrijfsfilm van Jager Producties.",
      items: [
        {
          title: "Concept en script",
          body: "We beginnen met één vraag: wat moet de kijker na afloop weten of voelen? Daar bouw ik het concept omheen. Ik schrijf de opzet en de interviewvragen, zodat je medewerkers niets uit hun hoofd hoeven te leren.",
        },
        {
          title: "Echte mensen, echte locatie",
          body: "Geen acteurs of stockbeeld. Ik film op de werkvloer, in de werkplaats of het kantoor, en laat collega's vertellen in hun eigen woorden. Dat is wat klanten geloven.",
        },
        {
          title: "Eén hoofdfilm plus losse onderdelen",
          body: "De bedrijfsfilm van één tot twee minuten voor je website en presentaties. Daarnaast uit dezelfde draaidag korte video's per dienst of per onderwerp, zoals ik voor Revolt deed met uitlegvideo's en how-to's.",
        },
        {
          title: "Alle formaten",
          body: "16:9 voor je website, beurs en pitch, 9:16 en 1:1 voor LinkedIn en Instagram. Met ondertiteling, zodat je film ook zonder geluid werkt.",
        },
      ],
    },
    videos: [
      {
        title: "Revolt: brand video",
        src: VIMEO("1249620492"),
        meta: "BRAND · 16:9",
        caseHref: "/bedrijven/revolt",
        description:
          "Brand video voor Revolt, aanbieder van laadpalen in abonnementsvorm: één film die laat zien waar het bedrijf voor staat.",
      },
      {
        title: "MPower: brand video",
        src: VIMEO("1046776509"),
        meta: "BRAND · 16:9",
        caseHref: "/bedrijven/mpower",
        description:
          "Brand video voor MPower, gedraaid op locatie tussen de mensen om wie het gaat.",
      },
    ],
    steps: STEPS_DEFAULT,
    price: {
      title: "Wat kost een bedrijfsfilm?",
      body: "Een bedrijfsfilm van één draaidag met interviews en sfeerbeeld is iets anders dan een serie films over meerdere locaties. Daarom krijg je na één gesprek een voorstel met vaste prijs, inclusief concept, draaidag(en), montage, muziek en twee correctierondes.",
      indication: "",
    },
    faq: [
      {
        q: "Wat kost een bedrijfsfilm?",
        a: "Dat hangt af van het aantal draaidagen, het aantal interviews en de montage. Na één gesprek krijg je een voorstel met vaste prijs, inclusief concept, muziek en twee correctierondes.",
      },
      {
        q: "Hoe lang duurt het maken van een bedrijfsfilm?",
        a: "Reken op drie tot vier weken van eerste gesprek tot oplevering: een week voorbereiding, één of twee draaidagen en twee weken montage met feedbackrondes.",
      },
      {
        q: "Moeten onze medewerkers voor de camera?",
        a: "Het liefst wel, want echte collega's zijn geloofwaardiger dan acteurs. Ik interview rustig en zonder script, zodat ook mensen die het spannend vinden natuurlijk overkomen. Een versie met alleen voice-over kan ook.",
      },
      {
        q: "Schrijf je ook het script?",
        a: "Ja. Ik schrijf de opzet, de structuur van de film en de interviewvragen. Jij levert de inhoud; ik zorg dat het een verhaal wordt.",
      },
      {
        q: "Krijgen we ook korte versies voor social media?",
        a: "Ja. Uit dezelfde draaidag maak ik korte verticale video's voor LinkedIn en Instagram, zodat je maandenlang content hebt.",
      },
      {
        q: "Werken jullie ook voor zorg en onderwijs?",
        a: "Ja. Voor Stichting DUOS maak ik patiëntenvideo's met artsen van onder meer Erasmus MC. Rust op de set en zorgvuldigheid met gevoelige onderwerpen zijn daar vanzelfsprekend.",
      },
    ],
    cta: "Vertel me wat je bedrijf te vertellen heeft.",
    related: [
      { href: "/bedrijven", label: "Casussen voor bedrijven" },
      { href: "/recruitmentvideo-laten-maken", label: "Recruitmentvideo laten maken" },
      { href: "/videograaf-utrecht", label: "Videograaf Utrecht" },
    ],
  },
  {
    slug: "recruitmentvideo-laten-maken",
    serviceName: "Recruitmentvideo",
    title: "Recruitmentvideo laten maken: laat zien wie jullie zijn",
    description:
      "Recruitmentvideo laten maken door videograaf Remy Jager uit Utrecht. Eerlijk beeld van je team en werkplek, voor vacatures, LinkedIn en Indeed. Heel Nederland.",
    kicker: "Recruitmentvideo · Utrecht",
    h1: "Recruitmentvideo laten maken",
    intro:
      "Een vacaturetekst vertelt wat je zoekt. Een recruitmentvideo laat zien waar iemand terechtkomt: de werkvloer, de collega's, de sfeer op dinsdagochtend. Ik maak recruitmentvideo's voor bedrijven en organisaties in Utrecht en heel Nederland die de juiste kandidaten willen aantrekken.",
    offer: {
      title: "Wat je krijgt bij een recruitmentvideo",
      intro:
        "Kandidaten besluiten in de eerste tien seconden of ze doorkijken. Een recruitmentvideo moet dus eerlijk, concreet en kort zijn. Dit zit in elke recruitmentvideo van Jager Producties.",
      items: [
        {
          title: "De werkplek zoals hij is",
          body: "Geen glimmende stockbeelden, maar jullie eigen locatie en jullie eigen mensen. Kandidaten herkennen echt van nep, en kiezen voor echt.",
        },
        {
          title: "Collega's aan het woord",
          body: "Twee of drie collega's vertellen wat ze doen en waarom ze blijven. Ik interview zonder script, zodat het klinkt als een gesprek en niet als een persbericht.",
        },
        {
          title: "Eén hoofdvideo plus verticale cuts",
          body: "De recruitmentvideo van 45 tot 90 seconden voor je vacaturepagina en Indeed, plus verticale versies per functie of per collega voor LinkedIn, Instagram en TikTok.",
        },
        {
          title: "Herbruikbaar voor elke vacature",
          body: "Ik bouw de video zo op dat hij niet aan één functie hangt. Zo gebruik je hem bij de vacature van vandaag en die van volgend jaar.",
        },
      ],
    },
    videos: [
      {
        title: "MPower: brand video",
        src: VIMEO("1046776509"),
        meta: "MENSEN · LOCATIE",
        description:
          "Brand video voor MPower: echte mensen op echte locaties, de basis van elke goede recruitmentvideo.",
      },
      {
        title: "Stichting DUOS: patiënten en artsen aan het woord",
        src: "https://www.youtube-nocookie.com/embed/X5uMEyhSCbg?start=3&rel=0",
        meta: "INTERVIEW · ZORG",
        description:
          "Patiënten en artsen vertellen voor de camera over onderzoek en behandeling: rustige interviews met mensen die geen acteur zijn.",
      },
    ],
    steps: [
      {
        title: "Gesprek",
        body: "Wie zoek je, en wat maakt werken bij jullie anders dan bij de concurrent? We bepalen samen welke collega's in beeld komen en welke plekken de sfeer het beste laten zien. Daarna krijg je een voorstel met vaste prijs.",
      },
      {
        title: "Draaidag",
        body: "Meestal is één draaidag genoeg. Ik interview twee of drie collega's en film de werkplek, de pauze, het overleg. Compact, zonder de dag plat te leggen.",
      },
      {
        title: "Montage",
        body: "Eerste versie binnen een week. Je kijkt mee met HR en de betrokken collega's; twee correctierondes zitten in de prijs.",
      },
      {
        title: "Oplevering",
        body: "Hoofdvideo in 16:9 voor je vacaturepagina en Indeed, verticale cuts voor social, allemaal met ondertiteling. Klaar om te plaatsen bij de eerstvolgende vacature.",
      },
    ],
    price: {
      title: "Wat kost een recruitmentvideo?",
      body: "Een recruitmentvideo van één draaidag met interviews en sfeerbeeld is overzichtelijk te begroten. Je krijgt na één gesprek een voorstel met vaste prijs, inclusief interviews, montage, verticale cuts, ondertiteling en twee correctierondes.",
      indication: "",
    },
    faq: [
      {
        q: "Wat kost een recruitmentvideo?",
        a: "Dat hangt af van het aantal draaidagen en interviews. Na één gesprek krijg je een voorstel met vaste prijs, inclusief verticale cuts en ondertiteling.",
      },
      {
        q: "Hoe lang moet een recruitmentvideo zijn?",
        a: "45 tot 90 seconden voor de hoofdvideo, plus verticale cuts van 15 tot 30 seconden voor social media. Kandidaten haken af bij lange video's.",
      },
      {
        q: "Hoeveel draaidagen zijn nodig?",
        a: "Meestal één. Met een goede voorbereiding film ik op één dag de interviews, de werkplek en de sfeer.",
      },
      {
        q: "Kunnen we de video op meerdere vacatures gebruiken?",
        a: "Ja. Ik bouw de video zo op dat hij niet aan één functie hangt, zodat je hem bij elke vacature en op je werken-bij-pagina kunt gebruiken.",
      },
      {
        q: "Maak je ook een versie zonder gesproken tekst?",
        a: "Ja. Een versie met alleen beeld, muziek en tekst in beeld werkt goed op social media, waar de meeste mensen zonder geluid kijken.",
      },
    ],
    cta: "Laat zien wie jullie zijn. Eén mailtje is genoeg.",
    spotlightLinks: [
      { href: "/bedrijfsfilm-laten-maken", label: "Bedrijfsfilm laten maken" },
      { href: "/bedrijven/mpower", label: "Casus MPower" },
      { href: "/bedrijven/stichting-duos", label: "Casus Stichting Duos" },
      { href: "/videograaf-utrecht", label: "Videograaf Utrecht" },
    ],
    related: [
      { href: "/bedrijfsfilm-laten-maken", label: "Bedrijfsfilm laten maken" },
      { href: "/bedrijven", label: "Casussen voor bedrijven" },
      { href: "/videograaf-utrecht", label: "Videograaf Utrecht" },
    ],
  },
];

export function getLanding(slug: string) {
  const l = LANDINGS.find((x) => x.slug === slug);
  if (!l) throw new Error(`Onbekende landingspagina: ${slug}`);
  return l;
}

/** Fallback-afbeelding voor OG etc. */
export const LANDING_IMAGE = MEDIA.heroPoster;
