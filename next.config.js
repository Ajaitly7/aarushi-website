/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Serve the new static site at "/" and leave /projects, /research and the rest alone.
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/site/index.html' }],
    }
  },
}

module.exports = nextConfig
