import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  eslint: {
    // Only run ESLint on CI to save dev time
    ignoreDuringBuilds: true
  },
  typescript: {
    // Only type-check on CI to save dev time
    ignoreBuildErrors: false
  },
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client']
  }
};

export default nextConfig;
