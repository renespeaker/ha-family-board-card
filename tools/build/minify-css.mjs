/* ------------------------------------------------------------------ */
/*  Build step: squeeze the whitespace and comments out of the card's  */
/*  css`` template (src/card-styles.ts). Quoted strings (data URLs,    */
/*  content: "") are copied untouched; outside them runs of whitespace */
/*  become one space, and the spaces around { } ; , go. The source     */
/*  stays readable; only the bundle gets smaller.                      */
/* ------------------------------------------------------------------ */
export function minifyCss(css) {
  let out = "";
  let i = 0;
  let pendingSpace = false;
  const tight = "{};,";
  const emit = (s) => {
    if (pendingSpace && out && !tight.includes(out[out.length - 1]) && !tight.includes(s[0]))
      out += " ";
    pendingSpace = false;
    out += s;
  };
  while (i < css.length) {
    const c = css[i];
    if (c === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      if (end < 0) throw new Error("minify-css: unclosed comment");
      i = end + 2;
      pendingSpace = true;
      continue;
    }
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < css.length && css[j] !== c) j += css[j] === "\\" ? 2 : 1;
      if (j >= css.length) throw new Error("minify-css: unclosed string");
      emit(css.slice(i, j + 1));
      i = j + 1;
      continue;
    }
    if (/\s/.test(c)) {
      pendingSpace = true;
      i++;
      continue;
    }
    emit(c);
    i++;
  }
  return out.trim();
}

/** Rollup plugin: minify the css`` template of the files given by name. */
export function minifyCssTemplates(files) {
  return {
    name: "minify-css-templates",
    transform(code, id) {
      if (!files.some((f) => id.endsWith(f))) return null;
      let n = 0;
      const next = code.replace(/css\s*`([\s\S]*?)`/g, (_m, body) => {
        if (body.includes("${")) throw new Error("minify-css: interpolation not supported");
        n++;
        return `css\`${minifyCss(body)}\``;
      });
      if (!n) throw new Error(`minify-css: no css\`\` template in ${id}`);
      return { code: next, map: null };
    },
  };
}
