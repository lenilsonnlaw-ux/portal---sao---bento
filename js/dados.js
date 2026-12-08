// Funções comuns da capa (index.html) e da página da matéria (portal.html).
// Os dados vêm de content/indice.json, gerado na Vercel por scripts/gerar-indice.js.
const PSB = {
  async carregar() {
    const r = await fetch("content/indice.json", { cache: "no-cache" });
    if (!r.ok) throw new Error("indice.json não encontrado");
    return r.json();
  },

  esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  },

  // "7 de dezembro de 2026 · 14h30"
  dataExtenso(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return "";
    const fuso = "America/Sao_Paulo";
    const dia = d.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: fuso });
    const hora = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: fuso }).replace(":", "h");
    return `${dia} · ${hora}`;
  },

  tempo(iso) {
    return iso ? `<time class="data" datetime="${PSB.esc(iso)}">${PSB.dataExtenso(iso)}</time>` : "";
  },

  // Toda foto passa por aqui: moldura com proporção fixa + object-fit: cover (ver style.css)
  foto(src, alt, formato, prioridade) {
    const img = src ? `<img src="${PSB.esc(src)}" alt="${PSB.esc(alt)}" loading="${prioridade ? "eager" : "lazy"}" decoding="async">` : "";
    return `<div class="foto foto-${formato}">${img}</div>`;
  },

  link(tipo, slug) {
    return `portal.html?${tipo === "descubra" ? "d" : "n"}=${encodeURIComponent(slug)}`;
  },

  meta(item) {
    return `<div class="meta"><span class="editoria">${PSB.esc(item.editoria)}</span>${PSB.tempo(item.data)}</div>`;
  },

  // Distribui as notícias pelos blocos da capa. A lista já vem da mais nova para a mais antiga.
  // Manchete: só a mais recente marcada como "manchete". Mosaico: as 4 mais recentes marcadas como "mosaico".
  // Todo o resto (inclusive manchetes e mosaicos antigos) vai para Últimas Notícias.
  separar(noticias) {
    const manchete = noticias.find(n => n.posicao === "manchete") || noticias[0] || null;
    const mosaico = noticias.filter(n => n.posicao === "mosaico" && n !== manchete).slice(0, 4);
    const usados = new Set([manchete, ...mosaico]);
    return { manchete, mosaico, ultimas: noticias.filter(n => !usados.has(n)) };
  },
};
