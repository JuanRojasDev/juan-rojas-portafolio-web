/* Se ejecuta despues del build. Las redes sociales no ejecutan JavaScript, asi
   que cada pagina necesita su propio HTML con titulo, descripcion e imagen.
   Tambien crea 404.html, que Vercel responde cuando la direccion no existe. */
const fs = require("fs");
const path = require("path");
const seo = require("../src/data/seo.json");

const build = path.join(__dirname, "../build");
const { files } = require(path.join(build, "asset-manifest.json"));
const base = fs.readFileSync(path.join(build, "index.html"), "utf8");

// Los proyectos se leen de work.js; cada imagen pasa a ser su nombre de archivo
const source = fs
  .readFileSync(path.join(__dirname, "../src/data/work.js"), "utf8")
  .replace(/^import (\w+) from "([^"]+)";/gm, (_, name, file) => `const ${name} = "${path.basename(file)}";`)
  .replace(/^export /gm, "");
const work = new Function(`${source}\nreturn work;`)();

const imageUrl = (file) => {
  const { name, ext } = path.parse(file);
  const url = Object.values(files).find(
    (f) => f.includes(`/media/${name}.`) && f.endsWith(ext)
  );
  if (!url) throw new Error(`No encontre ${file} en el build`);
  return seo.site + url;
};

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const setContent = (html, key, value) => {
  const tag = new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*`);
  if (!tag.test(html)) throw new Error(`Falta la etiqueta ${key} en index.html`);
  return html.replace(tag, (_, start) => start + escape(value));
};

const page = ({ title, description, url, image }) => {
  let html = base.replace(/<title>[^<]*/, () => `<title>${escape(title)}`);
  html = setContent(html, "og:title", title);
  html = setContent(html, "twitter:title", title);
  if (description) {
    ["description", "og:description", "twitter:description"].forEach((key) => {
      html = setContent(html, key, description);
    });
  }
  if (image) {
    html = setContent(html, "og:image", image);
    html = setContent(html, "twitter:image", image);
  }
  return url ? setContent(html, "og:url", seo.site + url) : html;
};

const write = (file, html) => {
  const target = path.join(build, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
};

Object.entries(seo.pages).forEach(([url, { es }]) => {
  write(path.join(url, "index.html"), page({ ...es, url }));
});

work.forEach(({ slug, title, intro, gallery }) => {
  const url = `/work/${slug}`;
  const cover = gallery.find((shot) => shot.hero);
  write(
    path.join(url, "index.html"),
    page({
      title: `${title} | Juan Andrés Rojas`,
      description: intro.es,
      image: cover && imageUrl(cover.src),
      url,
    })
  );
});

write(
  "404.html",
  page(seo.missing.es).replace('content="index, follow"', 'content="noindex"')
);

console.log(`Paginas creadas: ${Object.keys(seo.pages).length + work.length} y 404.html`);
