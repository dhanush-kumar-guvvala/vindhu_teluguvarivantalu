/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  /**
   * Optional: only required if you use `next/image` directly with remote URLs.
   * Menu/hero/logo images go through `AppImage`, which uses `<img>` for http(s)
   * URLs so any public image URL in menu.json works without listing hosts here.
   */
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com", pathname: "/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "plus.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "cdn.pixabay.com", pathname: "/**" },
      { protocol: "https", hostname: "res.cloudinary.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
