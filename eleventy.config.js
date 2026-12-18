// Configuración de Eleventy: genera la web en _site/ a partir de src/.
export default function (eleventyConfig) {
  // Archivos que se copian tal cual
  eleventyConfig.addPassthroughCopy({ "src/imgs": "imgs", "src/css": "css", "src/js": "js" });

  // Mantener las direcciones actuales: src/ventas.html -> /ventas.html
  eleventyConfig.addGlobalData("permalink", () => (data) => `${data.page.filePathStem}.html`);

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    // El contenido de las páginas es HTML normal: no se procesa como plantilla
    htmlTemplateEngine: false,
  };
}
