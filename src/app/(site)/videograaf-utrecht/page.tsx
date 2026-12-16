import LandingPage, { landingMetadata } from "@/components/LandingPage";

const SLUG = "videograaf-utrecht";

export const metadata = landingMetadata(SLUG);

export default function Page() {
  return <LandingPage slug={SLUG} />;
}
