import LandingPage, { landingMetadata } from "@/components/LandingPage";

const SLUG = "aftermovie-laten-maken";

export const metadata = landingMetadata(SLUG);

export default function Page() {
  return <LandingPage slug={SLUG} />;
}
