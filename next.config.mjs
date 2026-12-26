/** @type {import('next').NextConfig} */
// Proxy API + auth through the client origin so session cookies are
// first-party. Brave/Chrome block cross-site cookies, which made
// Google/GitHub login appear to succeed but show "not logged in".
const serverUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${serverUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
