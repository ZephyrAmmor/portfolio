import createMDX from "@next/mdx";
import { codeThemes } from "./lib/code-theme";

const withMDX = createMDX({
  options: {
    remarkPlugins: [
      "remark-frontmatter",
      "remark-mdx-frontmatter",
      "remark-math",
    ],
    rehypePlugins: [
      ["rehype-katex", { output: "htmlAndMathml" }],
      ["rehype-pretty-code", { theme: codeThemes }],
    ],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
};

export default withMDX(nextConfig);
