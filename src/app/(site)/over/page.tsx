import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { CtaBand, Frame } from "@/components/ui";
import { EMAIL, MEDIA, TEL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Over videograaf Remy Jager, Utrecht",
  description:
    "Remy Jager is videograaf en oprichter van Jager Producties in Utrecht. Bedrijfsfilms, aftermovies en sportvideo's door heel Nederland, met vast team voor grotere producties.",
  alternates: { canonical: "/over" },
};

// TODO(Remy): oprichtingsjaar invullen, bijv. "2019". Leeg = niet getoond.
const SINCE = "";

export default function OverPage() {
  return (
    <>
      <section className="px-5 pb-16 pt-32 md:px-8 md:pb-24 md:pt-40">
        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[380px_1fr]">
          <Reveal>
            <Frame
              src={MEDIA.remyPortrait}
              alt="Portret van Remy Jager"
              caption="Remy Jager"
              meta="DE MAKER"
              ratio="aspect-[3/4]"
            />
          </Reveal>
          <Reveal delay={120}>
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.22em] text-amber">
                Remy Jager · videograaf Utrecht
              </p>
              <h1 className="mt-4 font-display text-4xl uppercase leading-[1.05] tracking-wide sm:text-5xl">
                Even voorstellen
              </h1>
              <div className="mt-6 max-w-2xl space-y-5 text-[16.5px] leading-relaxed text-dim">
                <p>
                  Ik ben Remy Jager, videograaf en oprichter van Jager
                  Producties in Utrecht{SINCE ? ` sinds ${SINCE}` : ""}. Vanuit
                  Utrecht werk ik door heel Nederland voor bedrijven,
                  organisaties en events: van een bedrijfsfilm voor een
                  zorginstelling tot de aftermovie van een festival of de
                  clubvideo van een voetbalvereniging. Ik werkte onder meer voor
                  Erasmus MC, Stichting DUOS, Revolt, MPower, De Maaltuin, Stevin
                  en FC De Bilt.
                </p>
                <p>
                  Wat ik mooi vind aan dit vak: je komt overal. De ene week een
                  winkelcentrum, dan een theater, een restaurant of een
                  sportveld. Overal spreek je mensen met een verhaal, en dat
                  verhaal breng ik in beeld zonder dat het als reclame voelt.
                  Naast bedrijfs- en eventvideo heb ik ervaring met bruiloften.
                </p>
                <p>
                  Ik film met een Sony A7III, voorzien van een goede lens, en een
                  DJI Gimbal om stabiel te kunnen filmen. Ook heb ik een drone en
                  beschik ik over goede audio-opnameapparatuur. Ik kan zowel
                  verticaal (voor op de socials) als horizontaal stabiel filmen.
                </p>
                <p>
                  Verder werk ik samen met een team van vaste videografen en
                  editors. Hierdoor pakken we ook grotere projecten op, die voor
                  mij alleen te groot zijn!
                </p>
                <p>
                  Bel me op{" "}
                  <a
                    href={`tel:${TEL.replace(/\s/g, "")}`}
                    className="text-ink underline decoration-amber/50 underline-offset-4 hover:decoration-amber"
                  >
                    {TEL}
                  </a>
                  , of mail op{" "}
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-ink underline decoration-amber/50 underline-offset-4 hover:decoration-amber"
                  >
                    {EMAIL}
                  </a>{" "}
                  voor contact.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Benieuwd of het klikt? Eén mailtje is genoeg." />
    </>
  );
}
