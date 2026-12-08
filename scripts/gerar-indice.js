// Roda na Vercel a cada publicação (buildCommand em vercel.json).
// Junta todos os arquivos de content/noticias, content/descubra e content/anunciantes
// em content/indice.json, que é o único arquivo que o site lê.
const fs = require("fs");
const path = require("path");
const raiz = path.join(__dirname, "..");

function ler(pasta) {
  const dir = path.join(raiz, "content", pasta);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith(".json"))
    .map(f => {
      try {
        const item = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
        item.slug = f.replace(/\.json$/, "");
        return item;
      } catch (e) {
        console.warn(`Ignorado (JSON inválido): content/${pasta}/${f} — ${e.message}`);
        return null;
      }
    })
    .filter(Boolean)
    .sort((a, b) => new Date(b.data || 0) - new Date(a.data || 0));
}

const indice = {
  geradoEm: new Date().toISOString(),
  noticias: ler("noticias"),
  descubra: ler("descubra"),
  anunciantes: ler("anunciantes")
    .filter(a => a.ativo !== false)
    .sort((a, b) => (a.ordem ?? 99) - (b.ordem ?? 99)),
};

fs.writeFileSync(path.join(raiz, "content", "indice.json"), JSON.stringify(indice, null, 2));
console.log(`indice.json: ${indice.noticias.length} notícias, ${indice.descubra.length} Descubra, ${indice.anunciantes.length} anunciantes ativos.`);
