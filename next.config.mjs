/** @type {import('next').NextConfig} */
const nextConfig = {
  // Emits a plain static site into ./out — no Node server needed.
  // Cloudflare Pages: build command `npm run build`, output directory `out`.
  output: "export",
  images: {
    // next/image optimization needs a server; this site ships one portrait.
    unoptimized: true,
  },
};

export default nextConfig;
