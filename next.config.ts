import type { NextConfig } from "next";

/**
 * Oude WordPress-URL's die Google nog kent, permanent (308) doorsturen naar
 * de nieuwe pagina's, zodat index en linkwaarde behouden blijven.
 */
const OLD_URLS: { source: string; destination: string }[] = [
  { source: "/evenementen", destination: "/events" },
  { source: "/evenementen/:slug*", destination: "/events" },
  { source: "/social-media-content", destination: "/bedrijven" },
  { source: "/bedrijfsfilms", destination: "/bedrijven" },
  { source: "/bedrijfsvideos", destination: "/bedrijven" },
  { source: "/diensten", destination: "/bedrijven" },
  { source: "/revolt", destination: "/bedrijven/revolt" },
  { source: "/stichting-duos", destination: "/bedrijven/stichting-duos" },
  { source: "/mpower", destination: "/bedrijven/mpower" },
  { source: "/de-maaltuin", destination: "/werk" },
  { source: "/portfolio", destination: "/werk" },
  { source: "/over-ons", destination: "/over" },
  { source: "/over-mij", destination: "/over" },
  { source: "/about", destination: "/over" },
  { source: "/about/", destination: "/over" },
  { source: "/works", destination: "/werk" },
  { source: "/works/", destination: "/werk" },
  // WordPress-restanten
  { source: "/wp-content/:path*", destination: "/" },
  { source: "/wp-admin/:path*", destination: "/" },
  { source: "/feed", destination: "/" },
  { source: "/category/:path*", destination: "/" },
  { source: "/tag/:path*", destination: "/" },
  { source: "/author/:path*", destination: "/" },
];

const nextConfig: NextConfig = {
  experimental: {
    viewTransition: true,
  },
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return OLD_URLS.map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
