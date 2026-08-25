import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "kovaisafetynets.in",
          },
        ],
        destination: "https://www.kovaisafetynets.in/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "kovaisafetynets.com",
          },
        ],
        destination: "https://www.kovaisafetynets.in/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.kovaisafetynets.com",
          },
        ],
        destination: "https://www.kovaisafetynets.in/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
