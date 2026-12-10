import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  redirects() {
    return [
      {
        source: "/zerotosuperhero/:path*",
        destination: "/zero-to-superhero/:path*",
        permanent: true,
      },
      {
        source: "/first-coach-read",
        destination: "/zero-to-superhero/kick-off-your-coaching",
        permanent: true,
      },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
