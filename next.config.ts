import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "eminsa.com",
      },
      {
        protocol: "https",
        hostname: "ideatsg.com",
      },
      {
        protocol: "https",
        hostname: "st2.depositphotos.com",
      },
      {
        protocol: "https",
        hostname: "www.arkconcr.com",
      },
    ],
  },
};

export default nextConfig;
