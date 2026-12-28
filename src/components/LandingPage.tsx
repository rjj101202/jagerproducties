import type { Metadata } from "next";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import Testimonials from "@/components/Testimonials";
import {
  ArrowLink,
  CtaBand,
  Frame,
  NumberRow,
  PageHeader,
  Slate,
  VideoEmbed,
} from "@/components/ui";
import { getLanding } from "@/lib/landings";
import { faqPage, graph, service, videoObject } from "@/lib/schema";

/** Metadata voor een landingspagina (title via template "%s | Jager Producties"). */
export function landingMetadata(slug: string): Metadata {
  const l = getLanding(slug);
  const path = `/${l.slug}`;
  return {
    title: l.title,
    description: l.description,
    alternates: { canonical: path },
  };
}

/** Gedeelde render voor de dienst-landingspagina's (data in lib/landings.ts). */
export default function LandingPage({ slug }: { slug: string }) {
  const l = getLanding(slug);
  const path = `/${l.slug}`;

  return (
    <>
      <JsonLd
        data={graph(
          service(l.serviceName, l.description, path),
          faqPage(l.faq),
          l.videos.map((v) =>
            videoObject({ name: v.title, description: v.description, src: v.src })
          )
        )}
      />

      <PageHeader kicker={l.kicker} title={l.h1} intro={l.intro} />
      {l.spotlightLinks && l.spotlightLinks.length > 0 && (
        <section className="border-b border-line px-5 pb-10 pt-2 md:px-8">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <ul className="flex flex-wrap gap-x-8 gap-y-3">
                {l.spotlightLinks.map((link) => (
                  <li key={link.href}>
                    <ArrowLink href={link.href}>{link.label}</ArrowLink>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      )}

      {/* Scene 01: wat je krijgt */}
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Slate
              scene="01"
              tc="00:00:08:00"
              title={l.offer.title}
              intro={l.offer.intro}
            />
          </Reveal>
          <div className="mt-10">
            {l.offer.items.map((it, i) => (
              <Reveal key={it.title} delay={i * 80}>
                <NumberRow index={String(i + 1).padStart(2, "0")} title={it.title}>
                  {it.body}
                </NumberRow>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Scene 02: voorbeelden */}
      <section className="border-t border-line bg-panel/40 px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Slate
              scene="02"
              tc="00:01:24:16"
              title="Uit de selects"
              intro="Twee producties die laten zien hoe ik werk: dichtbij, met gevoel voor de plek en de mensen."
            />
          </Reveal>
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            {l.videos.map((v) => (
              <Reveal key={v.src}>
                <Frame caption={v.title} meta={v.meta} ratio="aspect-video">
                  <VideoEmbed src={v.src} title={v.title} />
                </Frame>
                <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-dim">
                  {v.description}
                </p>
                {v.caseHref && (
                  <ArrowLink href={v.caseHref} className="mt-4">
                    Lees de casus
                  </ArrowLink>
                )}
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <ArrowLink href="/werk">Naar het volledige werk</ArrowLink>
          </Reveal>
        </div>
      </section>

      {/* Scene 03: werkwijze */}
      <section className="border-t border-line px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Slate
              scene="03"
              tc="00:02:40:00"
              title="Werkwijze in vier stappen"
              intro="Van eerste mailtje tot bestand in je inbox. Zo verloopt elk project, groot of klein."
            />
          </Reveal>
          <div className="mt-10">
            {l.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <NumberRow index={`STAP ${i + 1}`} title={s.title}>
                  {s.body}
                </NumberRow>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Scene 04: prijs */}
      <section className="border-t border-line bg-panel/40 px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Slate scene="04" tc="00:03:10:12" title={l.price.title} />
          </Reveal>
          <Reveal>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-dim">
              {l.price.body}
            </p>
            {l.price.indication && (
              <p className="mt-4 max-w-2xl font-mono text-[13px] uppercase tracking-[0.14em] text-ink">
                {l.price.indication}
              </p>
            )}
          </Reveal>
          <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-3">
            {[
              {
                t: "Eén aanspreekpunt",
                b: "Je schakelt rechtstreeks met de maker, zonder accountmanager ertussen.",
              },
              {
                t: "Vaste prijs vooraf",
                b: "Na één gesprek een voorstel met vaste prijs. Geen verrassingen achteraf.",
              },
              {
                t: "Alle formats",
                b: "16:9, 9:16 en 1:1: je video werkt op je site, in presentaties én op social.",
              },
            ].map((c) => (
              <div key={c.t} className="bg-coal p-7">
                <h3 className="font-display text-xl uppercase tracking-wide">{c.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-dim">{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scene 05: FAQ */}
      <section className="border-t border-line px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Slate scene="05" tc="00:04:02:10" title="Veelgestelde vragen" />
          </Reveal>
          <Reveal>
            <Faq items={l.faq} />
          </Reveal>
          <Reveal className="mt-10">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {l.related.map((r) => (
                <li key={r.href}>
                  <ArrowLink href={r.href}>{r.label}</ArrowLink>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Testimonials scene="06" />

      <CtaBand title={l.cta} />
    </>
  );
}
