// Tells Eleventy where our source files are and where the finished site goes.
module.exports = function (eleventyConfig) {
  // Files Eleventy should copy 1:1 into the finished site:
  eleventyConfig.addPassthroughCopy("src/css");

  // Geologica font: only the two parts we need (Latin = German/English,
  // Latin-Ext = Polish letters like ł). The browser loads Latin-Ext only when needed.
  const fontDir = "node_modules/@fontsource-variable/geologica/files";
  eleventyConfig.addPassthroughCopy({
    [`${fontDir}/geologica-latin-wght-normal.woff2`]: "fonts/geologica-latin-wght-normal.woff2",
    [`${fontDir}/geologica-latin-ext-wght-normal.woff2`]: "fonts/geologica-latin-ext-wght-normal.woff2",
  });

  return {
    dir: { input: "src", output: "_site" },
  };
};
