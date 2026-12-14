const fs = require("fs");
const path = require("path");

const dir = "content/noticias";
const files = fs.existsSync(dir)
  ? fs.readdirSync(dir).filter((f) => f.endsWith(".json"))
  : [];

const noticias = files
  .map((f) => {
    const raw = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    const id = f.replace(/\.json$/, "");
    return {
      id,
      posicao: raw.posicao || "ultimas",
      titulo: raw.titulo || "",
      resumo: raw.resumo || "",
      categoria: raw.editoria || raw.categoria || "Notícias",
      data: raw.data || "",
      autor: raw.autor || "Redação Portal São Bento",
      foto: raw.imagem || raw.foto || "",
      alt: raw.alt || raw.titulo || "",
      legenda: raw.legenda || "",
      texto: raw.corpo || raw.texto || ""
    };
  })
  .sort((a, b) => String(b.id).localeCompare(String(a.id)));

fs.writeFileSync("noticias.json", JSON.stringify(noticias, null, 2));
