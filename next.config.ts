import type { NextConfig } from "next";

/**
 * Unlisted pages: static HTML in public/, served at a clean URL, never linked
 * from the site, left out of the sitemap, and marked noindex for search engines.
 * Anyone with the URL can still open them, and they are readable in the repo.
 */
const unlisted = [{ path: "/kitchenerp-demo-guide", file: "/kitchenerp-demo-guide.html" }];

const nextConfig: NextConfig = {
  async rewrites() {
    return unlisted.map(u => ({ source: u.path, destination: u.file }));
  },
  async headers() {
    return unlisted.flatMap(u => [u.path, u.file]).map(source => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }));
  },
};

export default nextConfig;
