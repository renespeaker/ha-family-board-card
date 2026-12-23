/* The build step that squeezes the card's CSS: it must never change what the CSS means. */
import { describe, it, expect } from "vitest";
// @ts-expect-error – a plain .mjs build helper without type declarations
import { minifyCss } from "../tools/build/minify-css.mjs";
import cardCss from "./card-styles.ts?raw";

describe("minifyCss", () => {
  it("drops indentation, line breaks and comments", () => {
    expect(minifyCss(".a {\n  color: red; /* it's red */\n  margin: 0;\n}\n")).toBe(
      ".a{color: red;margin: 0;}",
    );
  });

  it("keeps the space of a descendant selector and inside values", () => {
    expect(minifyCss(".a .b,\n.c   > .d {\n  margin: 0  4px;\n}")).toBe(
      ".a .b,.c > .d{margin: 0 4px;}",
    );
  });

  it("leaves quoted strings alone, data URLs included", () => {
    const svg = `url("data:image/svg+xml;utf8,<svg width='2'  height='3'>/* not a comment */</svg>")`;
    expect(minifyCss(`.a {\n  content: "  x  ";\n  background: ${svg};\n}`)).toBe(
      `.a{content: "  x  ";background: ${svg};}`,
    );
  });

  it("keeps every rule of the card's real CSS", () => {
    const body = cardCss.slice(cardCss.indexOf("css`") + 4, cardCss.lastIndexOf("`"));
    const strip = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, "");
    const out = minifyCss(body);
    expect(out.length).toBeLessThan(body.length * 0.8);
    expect(strip(out)).toBe(strip(body));
  });
});
