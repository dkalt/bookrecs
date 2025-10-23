/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
   
  cacheComponents: true,
  
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'covers.openlibrary.org',
        pathname: '/b/**',
      },
      {
        protocol: 'https',
        hostname: 'archive.org',
        pathname: '/download/**',
      },
    ],
  },
}

module.exports = nextConfig
