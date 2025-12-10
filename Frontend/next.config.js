/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/r/:ref',
        destination: '/donate?ref=:ref'
      }
    ];
  }
};

module.exports = nextConfig;
