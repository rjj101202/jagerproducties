/**
 * schema.org-builders (JSON-LD). Eén `@graph` op elke pagina (organisatie,
 * persoon, website) plus per pagina extra objecten (VideoObject, FAQPage,
 * BreadcrumbList, Service).
 */
import {
  CITY,
  EMAIL,
  KVK,
  MEDIA,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIALS,
  TEL_INTL,
  HOTFROG,
} from "@/lib/site";
import { uploadDateForEmbedSrc } from "@/lib/vimeo-upload-dates";

export const ORG_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const sameAs = (urls: string[]) => urls.filter((u) => u !== "");

const SERVICES = [
  "Bedrijfsfilm",
  "Recruitmentvideo",
  "Aftermovie",
  "Sportvideo",
  "Social content",
] as const;

export function organizationGraph() {
  return [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: SITE_NAME,
      alternateName: "Jager Producties videograaf Utrecht",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
      image: `${SITE_URL}${MEDIA.heroPoster}`,
      description: SITE_DESCRIPTION,
      telephone: TEL_INTL,
      email: EMAIL,
      identifier: { "@type": "PropertyValue", propertyID: "KvK", value: KVK },
      // TODO(Remy): straat + postcode toevoegen zodra het Google Business
      // Profile een vestigingsadres toont (moet exact gelijk zijn).
      address: {
        "@type": "PostalAddress",
        addressLocality: CITY,
        addressRegion: "Utrecht",
        addressCountry: "NL",
      },
      areaServed: [
        { "@type": "City", name: CITY },
        { "@type": "Country", name: "Nederland" },
      ],
      priceRange: "€€",
      founder: { "@id": PERSON_ID },
      knowsAbout: [
        "bedrijfsfilm",
        "recruitmentvideo",
        "aftermovie",
        "eventvideo",
        "sportvideo",
        "productvideo",
        "social media video",
      ],
      sameAs: sameAs([
        SOCIALS.linkedin,
        SOCIALS.vimeo,
        SOCIALS.instagram,
        SOCIALS.youtube,
        HOTFROG,
      ]),
      makesOffer: SERVICES.map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
          provider: { "@id": ORG_ID },
          areaServed: "Nederland",
        },
      })),
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Remy Jager",
      jobTitle: "Videograaf",
      worksFor: { "@id": ORG_ID },
      image: `${SITE_URL}${MEDIA.remyPortrait}`,
      homeLocation: { "@type": "City", name: CITY },
      sameAs: sameAs([SOCIALS.linkedin]),
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "nl-NL",
      publisher: { "@id": ORG_ID },
    },
  ];
}

export type VideoInput = {
  name: string;
  description: string;
  /** Embed-URL (iframe-src); query-parameters worden gestript. */
  src: string;
  /** ISO 8601 met timezone; anders uit {@link uploadDateForEmbedSrc}. */
  uploadDate?: string;
};

export function videoObject(v: VideoInput) {
  const uploadDate = v.uploadDate ?? uploadDateForEmbedSrc(v.src);
  return {
    "@type": "VideoObject",
    name: v.name,
    description: v.description,
    thumbnailUrl: `${SITE_URL}${MEDIA.heroPoster}`,
    embedUrl: v.src.split("?")[0],
    ...(uploadDate ? { uploadDate } : {}),
    publisher: { "@id": ORG_ID },
  };
}

export function faqPage(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbList(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

export function service(name: string, description: string, path: string) {
  return {
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "City", name: CITY },
      { "@type": "Country", name: "Nederland" },
    ],
  };
}

/** Verpakt losse objecten in één JSON-LD-document. */
export function graph(...items: unknown[]) {
  return { "@context": "https://schema.org", "@graph": items.flat() };
}
