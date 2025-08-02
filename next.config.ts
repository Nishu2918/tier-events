/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/photo-*', // ✅ Add this line to allow photo URLs
      },
    ],
  },
  experimental: {
    serverActions: {},
  },
};

module.exports = nextConfig;
