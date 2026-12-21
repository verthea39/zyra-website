/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/terms-and-conditions', destination: '/terms', permanent: true },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'zyrabusinesshub.com',
          },
        ],
        destination: 'https://www.zyrabusinesshub.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
