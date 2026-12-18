/** Vite / Vitest: import a file's text with "?raw" (used by the editor coverage test). */
declare module "*?raw" {
  const text: string;
  export default text;
}
