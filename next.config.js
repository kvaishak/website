/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingIncludes: {
    "/now": ["./content/now.md"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.literal.club",
      },
    ],
  },
};

module.exports = nextConfig;
