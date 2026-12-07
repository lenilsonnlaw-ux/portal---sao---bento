// Prévia do painel: mostra cada conteúdo exatamente como aparece no portal,
// com a mesma moldura de foto e um contador de caracteres por campo.
CMS.registerPreviewStyle("https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,600&family=IBM+Plex+Sans:wght@400;500;600&display=swap");
CMS.registerPreviewStyle("/style.css");

const BLOCOS = {
  manchete: { nome: "Manchete Principal da Capa", formato: "16x9", medida: "1200 × 675 px", largura: 720, titulo: [20, 90], resumo: [60, 160] },
  mosaico:  { nome: "Mosaico Lateral",            formato: "4x3",  medida: "800 × 600 px",  largura: 280, titulo: [20, 70], resumo: [60, 140] },
  ultimas:  { nome: "Últimas Notícias",           formato: "3x2",  medida: "900 × 600 px",  largura: 360, titulo: [20, 80], resumo: [60, 140] },
};

function dataBR(v) {
  const d = v ? new Date(v) : null;
  if (!d || isNaN(d)) return "";
  return d.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" }) + " · " +
    d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }).replace(":", "h");
}

function foto(props, campo, formato) {
  const v = props.entry.getIn(["data", campo]);
  const src = v ? String(props.getAsset(v)) : "";
  return h("div", { className: "foto foto-" + formato },
    src ? h("img", { src }) :
      h("span", { style: { position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "#5a6b7d", fontSize: "13px" } }, "Sem foto"));
}

function contador(rotulo, texto, faixa) {
  const n = (texto || "").length, [min, max] = faixa;
  const aviso = n > max ? " — longo demais, vai cortar no card" : (n > 0 && n < min ? " — curto demais" : "");
  return h("div", { style: { display: "flex", justifyContent: "space-between", gap: "12px", padding: "3px 0", color: aviso ? "#b3261e" : "#1f4f80" } },
    h("span", null, rotulo), h("strong", null, n + " / " + max + aviso));
}

function aviso(titulo, ...linhas) {
  return h("div", { style: { fontFamily: "IBM Plex Sans, sans-serif", fontSize: "13px", background: "#e8f1fa", border: "1px solid #cfdced", borderRadius: "8px", padding: "10px 14px", marginBottom: "8px" } },
    h("div", { style: { fontWeight: 600, marginBottom: "4px" } }, titulo), ...linhas);
}

const secao = txt => h("p", { className: "bloco-titulo", style: { margin: "28px 0 12px" } }, txt);
const caixa = (...filhos) => h("div", { style: { padding: "24px", fontFamily: "IBM Plex Sans, sans-serif" } }, ...filhos);
const meta = (editoria, data) => h("div", { className: "meta" }, h("span", { className: "editoria" }, editoria || ""), h("time", { className: "data" }, dataBR(data)));

function paginaInterna(p, g) {
  return h("article", { className: "materia", style: { padding: 0, margin: 0 } },
    meta(g("editoria"), g("data")),
    h("h1", null, g("titulo")),
    g("resumo") ? h("p", { className: "resumo" }, g("resumo")) : null,
    g("autor") ? h("p", { className: "autor" }, "Por " + g("autor")) : null,
    h("figure", null, foto(p, "imagem", "16x9"), g("legenda") ? h("figcaption", null, g("legenda")) : null),
    h("div", { className: "corpo" }, p.widgetFor("corpo")));
}

const NoticiaPreview = createClass({
  render() {
    const p = this.props, g = k => p.entry.getIn(["data", k]) || "";
    const pos = BLOCOS[g("posicao")] ? g("posicao") : "ultimas", b = BLOCOS[pos];
    const card = pos === "manchete"
      ? h("div", { className: "manchete" }, foto(p, "imagem", b.formato), meta(g("editoria"), g("data")), h("h2", null, g("titulo")), h("p", { className: "clamp-3" }, g("resumo")))
      : h("div", { className: "card" }, foto(p, "imagem", b.formato), meta(g("editoria"), g("data")), h("h3", { className: "clamp-3" }, g("titulo")),
          pos === "ultimas" ? h("p", { className: "clamp-3" }, g("resumo")) : null);
    return caixa(
      aviso("Bloco: " + b.nome + " · foto " + b.formato.replace("x", ":") + " (" + b.medida + ")",
        contador("Título", g("titulo"), b.titulo), contador("Resumo", g("resumo"), b.resumo), contador("Texto da matéria", g("corpo"), [300, 15000])),
      secao("Como aparece na capa"),
      h("div", { style: { maxWidth: b.largura + "px" } }, card),
      secao("Página da matéria (portal.html)"),
      paginaInterna(p, g));
  },
});
["manchete", "mosaico", "ultimas"].forEach(c => CMS.registerPreviewTemplate(c, NoticiaPreview));

CMS.registerPreviewTemplate("descubra", createClass({
  render() {
    const p = this.props, g = k => p.entry.getIn(["data", k]) || "";
    return caixa(
      aviso("Bloco: Descubra São Bento · foto 3:4 (900 × 1200 px)",
        contador("Título", g("titulo"), [10, 50]), contador("Resumo", g("resumo"), [40, 110]), contador("Texto", g("corpo"), [200, 15000])),
      secao("Como aparece na capa"),
      h("div", { className: "descubra-card", style: { maxWidth: "260px" } },
        foto(p, "imagem", "3x4"),
        h("div", { className: "texto" }, h("time", { className: "data" }, dataBR(g("data"))), h("h3", { className: "clamp-2" }, g("titulo")), h("p", { className: "clamp-2" }, g("resumo")))),
      secao("Página completa (portal.html)"),
      paginaInterna(p, g));
  },
}));

CMS.registerPreviewTemplate("anunciantes", createClass({
  render() {
    const p = this.props, g = k => p.entry.getIn(["data", k]);
    const ativo = g("ativo") !== false;
    return caixa(
      aviso("Bloco: Vitrine Comercial · foto 1:1 (800 × 800 px)" + (ativo ? "" : " · DESATIVADO, não aparece no site"),
        contador("Nome", g("nome"), [2, 40]), contador("Segmento", g("segmento"), [3, 30]), contador("Descrição", g("descricao"), [20, 90])),
      secao("Como aparece na capa"),
      h("article", { className: "anunciante", style: { maxWidth: "220px", opacity: ativo ? 1 : .45 } },
        foto(p, "logo", "1x1"),
        h("h3", { className: "clamp-2" }, g("nome") || ""),
        h("span", { className: "segmento" }, g("segmento") || ""),
        h("p", { className: "clamp-2" }, g("descricao") || ""),
        h("div", { className: "acoes" },
          g("whatsapp") ? h("span", { className: "btn" }, "WhatsApp") : null,
          g("site") ? h("span", { className: "btn-sec" }, "Site") : null)));
  },
}));
