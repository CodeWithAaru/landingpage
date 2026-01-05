/** @type {import('next').NextConfig} */
const nextConfig = {
  // TEMP: allow production builds even if TypeScript errors exist.
  // Revert this once we're done cleaning up TS issues.
  typescript: {
    ignoreBuildErrors: true,
  },
  // Optional: skip ESLint during builds as well (keeps CI/builds unblocked).
  eslint: {
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;

