import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import {
  ArrowLink,
  CtaBand,
  Frame,
  PageHeader,
  Slate,
  VideoEmbed,
} from "@/components/ui";
import { graph, videoObject } from "@/lib/schema";
import { MEDIA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Eventvideo Utrecht: aftermovies, sport en festivals",
  description:
    "Aftermovies, sportregistraties en festivalvideo's door videograaf Remy Jager, Utrecht. Gedraaid tussen het publiek, gemonteerd op het ritme van de avond. Heel Nederland.",
  alternates: { canonical: "/events" },
};

const VIDEOS = [
  {
    caption: "Stevin — Kennisevent",
    meta: "KENNISEVENT · 16:9",
    title: "Stevin: kennisevent",
    description: "Videoverslag van het kennisevent van Stevin.",
    src: "https://player.vimeo.com/video/1249620449?title=0&byline=0&portrait=0&dnt=1",
  },
  {
    caption: "De Maaltuin",
    meta: "HORECA · 16:9",
    title: "De Maaltuin: horecavideo",
    description: "Horecavideo voor De Maaltuin.",
    src: "https://player.vimeo.com/video/1014752844?title=0&byline=0&portrait=0&dnt=1",
  },
  {
    caption: "Swim to Fight Cancer",
    meta: "AFTERMOVIE · 16:9",
    title: "Swim to Fight Cancer: aftermovie Stichtse Vecht",
    description: "Aftermovie van Swim to Fight Cancer in Stichtse Vecht, met dronebeelden.",
    src: "https://player.vimeo.com/video/1014734945?title=0&byline=0&portrait=0&dnt=1",
  },
  {
    caption: "Winkelcentrum Bisonspoor",
    meta: "EVENT · 16:9",
    title: "Winkelcentrum Bisonspoor: eventvideo",
    description: "Eventvideo voor Winkelcentrum Bisonspoor.",
    src: "https://player.vimeo.com/video/996175955?title=0&byline=0&portrait=0&dnt=1",
  },
];

const TYPES = [
  {
    nr: "01",
    title: "Aftermovie",
    img: MEDIA.festivalFire,
    alt: "Feestend publiek voor een podium met vuureffecten",
    caption: "De avond in twee minuten",
    meta: "60–180 SEC",
    body: "Het event is voorbij, de aftermovie begint. Eén film die de energie vasthoudt: voor iedereen die erbij was om te delen, en voor iedereen die er volgend jaar bij wíl zijn. Jouw beste verkoopmiddel voor de volgende editie.",
  },
  {
    nr: "02",
    title: "Sportevenement",
    img: MEDIA.floodlitPitch,
    alt: "Verlicht voetbalveld in de avond",
    caption: "Van warming-up tot laatste fluitsignaal",
    meta: "WEDSTRIJD · TOERNOOI",
    body: "Toernooien, wedstrijden, clubdagen. Ik ken het ritme van sport: ik anticipeer op het moment in plaats van erachteraan te filmen. Voor FC De Bilt maakte ik een sportieve clubvideo die club én leden liet zien waar ze bij horen.",
  },
  {
    nr: "03",
    title: "Festival & podium",
    img: MEDIA.arenaLights,
    alt: "Podium met lichtshow en publiek in een volle zaal",
    caption: "Licht, geluid en publiek in één frame",
    meta: "LIVE",
    body: "Draaien in het donker, tussen lichtshow en publiek, is een vak apart. Ik film onopvallend, zonder de beleving te storen, en lever beeld waarin je de bas bijna voelt.",
  },
  {
    nr: "04",
    title: "Club & vereniging",
    img: MEDIA.monitorShot,
    alt: "Videograaf controleert beeld op de monitor tijdens een opname",
    caption: "Het verhaal van jouw club",
    meta: "LEDEN · SPONSORS",
    body: "Een clubvideo werft leden, bedankt vrijwilligers en geeft sponsors een podium. Eén draaidag rond een training, wedstrijd of clubavond levert materiaal op waar de vereniging jaren mee vooruit kan.",
  },
];

export default function EventsPage() {
  return (
    <>
      <JsonLd
        data={graph(
          VIDEOS.map((v) =>
            videoObject({ name: v.title, description: v.description, src: v.src })
          )
        )}
      />
      <PageHeader
        kicker="Voor events · aftermovie & sportvideo"
        title="Films die het weer laten gebeuren"
        intro="Ik film tussen het publiek, en zorg dat ik de emotie van de gasten vastleg. Zodat de sfeer van het evenement goed terug is te zien. De mensen maken je feest, en ik leg die mensen vast. Kijk hieronder hoe ik te werk ga!"
      />

      <section className="border-b border-line px-5 pb-10 pt-2 md:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="max-w-2xl text-[16px] leading-relaxed text-dim">
              Voor festivals, sportdagen en bedrijfsfeesten maak ik vooral{" "}
              <Link
                href="/aftermovie-laten-maken"
                className="text-amber underline decoration-amber/40 underline-offset-4 hover:decoration-amber"
              >
                aftermovies
              </Link>
              . Op de pagina{" "}
              <Link
                href="/videograaf-utrecht"
                className="text-amber underline decoration-amber/40 underline-offset-4 hover:decoration-amber"
              >
                videograaf Utrecht
              </Link>{" "}
              lees je hoe ik als maker in Utrecht door heel Nederland werk.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-6xl space-y-16">
          {VIDEOS.map((v) => (
            <Reveal key={v.src}>
              <Frame caption={v.caption} meta={v.meta} ratio="aspect-video">
                <VideoEmbed src={v.src} title={v.title} />
              </Frame>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 pb-16 md:px-8 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Slate
              scene="01"
              tc="00:00:06:00"
              title="Wat ik voor events maak: aftermovie, sport, festival, club"
            />
          </Reveal>

          <div className="mt-14 space-y-20">
            {TYPES.map((d, i) => (
              <Reveal key={d.nr}>
                <div
                  className={`grid items-center gap-8 lg:grid-cols-2 ${
                    i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <Frame
                    src={d.img}
                    alt={d.alt}
                    caption={d.caption}
                    meta={d.meta}
                    ratio="aspect-[16/9]"
                  />
                  <div>
                    <p className="font-mono text-sm text-amber">TAKE {d.nr}</p>
                    <h3 className="mt-3 font-display text-3xl uppercase tracking-wide sm:text-4xl">
                      {d.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-dim">
                      {d.body}
                      {d.nr === "01" && (
                        <>
                          {" "}
                          Meer over prijs en werkwijze:{" "}
                          <Link
                            href="/aftermovie-laten-maken"
                            className="text-amber underline decoration-amber/40 underline-offset-4 hover:decoration-amber"
                          >
                            aftermovie laten maken
                          </Link>
                          .
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              <li>
                <ArrowLink href="/aftermovie-laten-maken">
                  Aftermovie laten maken
                </ArrowLink>
              </li>
              <li>
                <ArrowLink href="/videograaf-utrecht">Videograaf Utrecht</ArrowLink>
              </li>
              <li>
                <ArrowLink href="/bedrijven/revolt">Casus Revolt (bedrijfsfilm)</ArrowLink>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Vertel me wanneer je event is, dan hou ik de datum vrij." />
    </>
  );
}
