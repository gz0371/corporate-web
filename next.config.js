/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath: '/corporate-web',
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
