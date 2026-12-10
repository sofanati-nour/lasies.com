import createMDX from "@next/mdx";
/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  // Keep the next.js-generated AGENTS.md out of the repo root.
  agentRules: false,
  async redirects() {
    return [
      {
        // Bare domain → www (the canonical host), so Google sees one site.
        source: "/:path*",
        has: [{ type: "host", value: "lasies.com" }],
        destination: "https://www.lasies.com/:path*",
        permanent: true,
      },
      {
        // Old, misspelled URL – keep links and rankings working.
        source: "/wichteges-und-wissenswertes",
        destination: "/wichtiges-und-wissenswertes",
        permanent: true,
      },
    ];
  },
};

const withMDX = createMDX({
  options: {
    rehypePlugins: [],
  },
});

export default withMDX(nextConfig);
