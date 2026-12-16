/**
 * JSON-LD in de pagina. `<` wordt ge-escaped zodat content nooit de
 * script-tag kan afsluiten.
 */
export default function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
