import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  reactStrictMode: false,
  outputFileTracingIncludes: {
    '/**': ['./cloned-pages/**/*'],
  },
  async rewrites() {
    return {
      fallback: [
        {
          source: '/wp-content/:path*',
          destination: 'https://yogicpathytt.com/wp-content/:path*',
        },
        {
          source: '/wp-includes/:path*',
          destination: 'https://yogicpathytt.com/wp-includes/:path*',
        },
      ],
    };
  },
};

export default nextConfig;
