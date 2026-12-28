import type { Metadata } from "next";
import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import JsonLd from "@/components/JsonLd";
import LogoBand from "@/components/LogoBand";
import Reveal from "@/components/Reveal";
import Testimonials from "@/components/Testimonials";
import { ArrowLink, CtaBand, Frame, Slate } from "@/components/ui";
import { graph, videoObject } from "@/lib/schema";
import { MAILTO, MEDIA, SERVICE_LINKS } from "@/lib/site";

const TITLE = "Videograaf Utrecht | Jager Producties";
const DESCRIPTION =
  "Videograaf in Utrecht voor bedrijfsfilms, recruitmentvideo's, aftermovies en sportvideo's. Jager Producties van Remy Jager werkt door heel Nederland. Vaste prijs, één aanspreekpunt.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
};

const SELECTS = [
  {
    caption: "Stevin — kennisevent",
    meta: "EVENT · KENNISEVENT",
    title: "Stevin: kennisevent door Jager Producties",
    description:
      "Videoverslag van het kennisevent van Stevin: sprekers, gesprekken en de sfeer van de dag in één film.",
    src: "https://player.vimeo.com/video/1249620449?title=0&byline=0&portrait=0&dnt=1",
  },
  {
    caption: "De Maaltuin — horecavideo",
    meta: "HORECA · SFEER",
    title: "De Maaltuin: horecavideo door Jager Producties",
    description:
      "Horecavideo voor De Maaltuin: keuken, borden en gastvrijheid vertellen samen het verhaal.",
    src: "https://player.vimeo.com/video/1014752844?title=0&byline=0&portrait=0&dnt=1",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd
        data={graph(
          SELECTS.map((v) =>
            videoObject({ name: v.title, description: v.description, src: v.src })
          )
        )}
      />
      {/* ——— HERO: fullscreen shot uit de montage ——— */}
      <section className="grain relative flex h-svh max-h-[1100px] min-h-[640px] flex-col justify-end overflow-hidden">
        <HeroVideo src={MEDIA.heroVideo} poster={MEDIA.heroPoster} />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-coal via-coal/45 to-coal/25"
        />

        {/* mono-metadata bovenin het frame */}
        <div className="absolute inset-x-0 top-16 z-10 mx-auto flex max-w-6xl items-center justify-between px-5 pt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70 md:px-8">
          <span>Shot 001 — A-cam</span>
          <span className="hidden sm:inline">4K · 25 fps</span>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
          <p className="title-rise font-mono text-[12px] uppercase tracking-[0.25em] text-amber">
            Videograaf Utrecht · bedrijven &amp; events
          </p>
          <h1 className="title-rise mt-5 max-w-4xl font-display text-[13vw] uppercase leading-[0.98] tracking-wide sm:text-7xl md:text-8xl">
            Beeld dat
            <br />
            blijft hangen
          </h1>
          <p className="title-rise-late mt-6 max-w-xl text-lg leading-relaxed text-ink/85">
            Jager Producties is het videoproductiebedrijf van videograaf Remy
            Jager in Utrecht. Ik maak bedrijfsfilms, recruitmentvideo&apos;s,
            aftermovies en sportvideo&apos;s voor opdrachtgevers in heel
            Nederland.
          </p>
          <div className="title-rise-late mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={MAILTO}
              className="inline-flex items-center gap-3 border border-amber bg-amber px-7 py-4 font-mono text-[13px] uppercase tracking-[0.18em] text-coal transition-colors hover:bg-transparent hover:text-amber"
            >
              <span aria-hidden>▶</span> Plan een kort gesprek
            </a>
            <ArrowLink href="/werk">Bekijk het werk</ArrowLink>
          </div>
        </div>
      </section>

      <LogoBand />

      {/* ——— SCENE 01: voor wie — double bill ——— */}
      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Slate
              scene="01"
              tc="00:00:12:00"
              title="Videoproductie voor bedrijven en events in Utrecht"
              intro="We bieden twee soorten video's aan: voor bedrijven of events. Van bedrijfsfilm en recruitmentvideo tot aftermovie: alles onder één dak bij je videograaf in Utrecht."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                href: "/bedrijven",
                img: MEDIA.cameraOperator,
                alt: "Cameraman filmt een interviewopstelling in warm licht",
                kicker: "Voor bedrijven",
                title: "Films die je merk vertellen",
                items: [
                  "Bedrijfsfilm",
                  "Recruitmentvideo",
                  "Productvideo",
                  "Social content",
                ],
              },
              {
                href: "/events",
                img: MEDIA.festivalFire,
                alt: "Publiek met geheven armen voor een podium met vuureffecten",
                kicker: "Voor events",
                title: "Films die het weer laten gebeuren",
                items: [
                  "Aftermovie",
                  "Sportevenement",
                  "Festival & podium",
                  "Club & vereniging",
                ],
              },
            ].map((card, i) => (
              <Reveal key={card.href} delay={i * 120}>
                <Link
                  href={card.href}
                  className="group relative block aspect-[4/5] overflow-hidden border border-line sm:aspect-[3/4] md:aspect-[4/5] lg:aspect-[3/4]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.img}
                    alt={card.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-coal via-coal/35 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">
                      {card.kicker}
                    </p>
                    <h3 className="mt-2 font-display text-3xl uppercase leading-tight tracking-wide sm:text-4xl">
                      {card.title}
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] uppercase tracking-[0.14em] text-ink/75">
                      {card.items.map((it) => (
                        <li key={it}>· {it}</li>
                      ))}
                    </ul>
                    <span className="mt-5 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.18em] text-amber">
                      <span
                        aria-hidden
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        ▶
                      </span>
                      Bekijk {card.kicker.toLowerCase().replace("voor ", "")}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <p className="max-w-2xl text-[16px] leading-relaxed text-dim">
              Zoek je een specifieke dienst? Bekijk{" "}
              <Link
                href="/bedrijfsfilm-laten-maken"
                className="text-amber underline decoration-amber/40 underline-offset-4 hover:decoration-amber"
              >
                bedrijfsfilm laten maken
              </Link>
              ,{" "}
              <Link
                href="/recruitmentvideo-laten-maken"
                className="text-amber underline decoration-amber/40 underline-offset-4 hover:decoration-amber"
              >
                recruitmentvideo laten maken
              </Link>{" "}
              of{" "}
              <Link
                href="/aftermovie-laten-maken"
                className="text-amber underline decoration-amber/40 underline-offset-4 hover:decoration-amber"
              >
                aftermovie laten maken
              </Link>
              . In het{" "}
              <Link
                href="/bedrijven"
                className="text-amber underline decoration-amber/40 underline-offset-4 hover:decoration-amber"
              >
                werk voor bedrijven
              </Link>{" "}
              staan casussen zoals{" "}
              <Link
                href="/bedrijven/revolt"
                className="text-amber underline decoration-amber/40 underline-offset-4 hover:decoration-amber"
              >
                Revolt
              </Link>
              ,{" "}
              <Link
                href="/bedrijven/mpower"
                className="text-amber underline decoration-amber/40 underline-offset-4 hover:decoration-amber"
              >
                MPower
              </Link>{" "}
              en{" "}
              <Link
                href="/bedrijven/stichting-duos"
                className="text-amber underline decoration-amber/40 underline-offset-4 hover:decoration-amber"
              >
                Stichting Duos
              </Link>
              .
            </p>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-dim">
              Direct naar
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
              {SERVICE_LINKS.map((s) => (
                <li key={s.href}>
                  <ArrowLink href={s.href}>{s.label}</ArrowLink>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ——— SCENE 02: uitgelicht werk ——— */}
      <section className="border-t border-line bg-panel/40 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Slate
              scene="02"
              tc="00:01:24:16"
              title="Uit de selects"
              intro="Twee producties die laten zien hoe ik werk: dichtbij, met gevoel voor de plek en de mensen."
            />
          </Reveal>

          <div className="mt-12 space-y-14">
            {SELECTS.map((v) => (
              <Reveal key={v.src}>
                <Frame caption={v.caption} meta={v.meta} ratio="aspect-video">
                  <iframe
                    src={v.src}
                    title={v.title}
                    loading="lazy"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                </Frame>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <ArrowLink href="/werk">Naar het volledige werk</ArrowLink>
          </Reveal>
        </div>
      </section>

      <Testimonials scene="02b" />

      {/* ——— SCENE 03: de maker ——— */}
      <section className="border-t border-line bg-panel/40 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <Reveal>
            <Frame
              src={MEDIA.remyPortrait}
              alt="Portret van Remy Jager"
              caption="Remy Jager"
              meta="DE MAKER"
              ratio="aspect-[4/3]"
            />
          </Reveal>
          <Reveal delay={120}>
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-amber">
                Scene 03 — De maker
              </p>
              <h2 className="mt-4 font-display text-4xl uppercase leading-[1.05] tracking-wide sm:text-5xl">
                Remy Jager
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-dim">
                Als mensen vroeger aan me vroegen wat ik wilde worden, zei ik
                altijd: &ldquo;Regisseur!&rdquo;, en ondanks dat ik dat niet ben
                geworden, heb ik wel altijd veel passie gehad voor films en
                video. Ik vind het een prachtig medium, dat er voor zorgt dat je
                een mooi verhaal kunt delen met veel mensen, zonder dat je die
                mensen persoonlijk hebt gesproken.
              </p>
              <ArrowLink href="/over" className="mt-7">
                Meer over de maker
              </ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
