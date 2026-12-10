import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n.ts');

const useStandaloneOutput = process.env.NEXT_OUTPUT_STANDALONE === '1';
const publicAppUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
const parsedPublicAppUrl = (() => {
  try {
    return new URL(publicAppUrl);
  } catch {
    return null;
  }
})();
const isLocalHostname =
  parsedPublicAppUrl?.hostname === 'localhost' ||
  parsedPublicAppUrl?.hostname === '127.0.0.1';
const shouldEnforceHttpsHeaders =
  parsedPublicAppUrl?.protocol === 'https:' && !isLocalHostname;
const allowedDevOrigins = [
  '*.trycloudflare.com',
  ...(parsedPublicAppUrl?.hostname && !isLocalHostname
    ? [parsedPublicAppUrl.hostname]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  allowedDevOrigins,
  // puppeteer-core does dynamic requires and must not be bundled by the compiler.
  serverExternalPackages: ['puppeteer-core'],
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    qualities: [24, 28, 35, 40, 45, 50, 60, 75, 100],
    remotePatterns: [
      // Only hosts the site actually uses. A wildcard would turn /_next/image
      // into an open image proxy for any URL on the internet.
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  async redirects() {
    // Handled here (not in a page) so crawlers get a real 308 instead of a
    // streamed 200 with a meta refresh.
    return [
      {
        source: '/leistungen/branchen/ferienwohnung-website',
        destination: '/branchen/ferienwohnung-website',
        permanent: true,
      },
      {
        source: '/:locale(en|pfl)/leistungen/branchen/ferienwohnung-website',
        destination: '/:locale/branchen/ferienwohnung-website',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          ...(shouldEnforceHttpsHeaders
            ? [
                {
                  key: 'Strict-Transport-Security',
                  value: 'max-age=31536000; includeSubDomains; preload',
                },
              ]
            : []),
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value:
              'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
          {
            key: 'Cross-Origin-Resource-Policy',
            value: 'same-site',
          },
        ],
      },
    ];
  },
  // Keep local builds compatible with `next start`; Docker can opt in via NEXT_OUTPUT_STANDALONE=1.
  output: useStandaloneOutput ? 'standalone' : undefined,
};

export default withNextIntl(nextConfig);
