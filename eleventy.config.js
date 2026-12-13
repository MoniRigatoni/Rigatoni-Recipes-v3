// Tells Eleventy where our source files are and where the finished site goes.
module.exports = async function (eleventyConfig) {
  // eleventy-img is an ES module, so a CommonJS config loads it like this:
  const { eleventyImageTransformPlugin } = await import("@11ty/eleventy-img");

  // Files Eleventy should copy 1:1 into the finished site:
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/assets"); // logo, favicon, characters (copied as they are, no photo processing)

  // Geologica font: only the two parts we need (Latin = German/English,
  // Latin-Ext = Polish letters like ł). The browser loads Latin-Ext only when needed.
  const fontDir = "node_modules/@fontsource-variable/geologica/files";
  eleventyConfig.addPassthroughCopy({
    [`${fontDir}/geologica-latin-wght-normal.woff2`]: "fonts/geologica-latin-wght-normal.woff2",
    [`${fontDir}/geologica-latin-ext-wght-normal.woff2`]: "fonts/geologica-latin-ext-wght-normal.woff2",
  });

  // Shows an amount the German way: 0.5 -> "0,5", 2 -> "2".
  eleventyConfig.addFilter("formatAmount", (n) =>
    new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 }).format(n)
  );

  // Turns the recipes data (an object) into a list sorted A to Z by German title.
  eleventyConfig.addFilter("recipeList", (recipes) =>
    Object.values(recipes).sort((a, b) => a.title.de.localeCompare(b.title.de, "de"))
  );

  // Sorts collection items (lexicon entries) A to Z by their title.
  eleventyConfig.addFilter("sortByTitle", (items) =>
    [...items].sort((a, b) => a.data.title.localeCompare(b.data.title, "de"))
  );

  // Photos: write a normal <img src="/images/pizza.jpg"> in a template. At build time this plugin
  // makes smaller copies in modern formats and turns the <img> into a <picture> with srcset.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    extensions: "html",
    formats: ["avif", "webp", "jpeg"],
    widths: [480, 900, 1600],
    outputDir: "_site/img/",
    urlPath: "/img/",
    defaultAttributes: { loading: "lazy", decoding: "async" },
  });

  return {
    dir: { input: "src", output: "_site" },
  };
};
