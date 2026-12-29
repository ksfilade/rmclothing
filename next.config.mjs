/** @type {import('next').NextConfig} */
const nextConfig = {
  // Temporary "coming soon" page at "/". Remove this block to restore src/app/page.js.
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/naskoro.html' }],
    };
  },
};

export default nextConfig;
