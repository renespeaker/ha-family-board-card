import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";
import { minifyCssTemplates } from "./tools/build/minify-css.mjs";

export default {
  input: "src/ha-family-board-card.ts",
  output: {
    file: "dist/ha-family-board-card.js",
    format: "es",
    // Single, self-contained bundle so HACS can serve one file.
    // The editor is imported dynamically but inlined here.
    inlineDynamicImports: true,
    sourcemap: false,
  },
  plugins: [
    resolve(),
    // the card's CSS without indentation and comments (about a sixth of the bundle)
    minifyCssTemplates(["src/card-styles.ts", "src/editor.ts"]),
    typescript({ tsconfig: "./tsconfig.json" }),
    terser({ format: { comments: false } }),
  ],
};
