(async () => {
  const e = PSB.esc;
  document.getElementById("ano").textContent = new Date().getFullYear();
  const alvo = document.getElementById("materia");
  const p = new URLSearchParams(location.search);
  const tipo = p.has("d") ? "descubra" : "noticias";
  const slug = p.get("d") || p.get("n");

  try {
    const d = await PSB.carregar();
    const item = (d[tipo] || []).find(x => x.slug === slug);
    if (!item) throw new Error("não encontrada");

    document.title = `${item.titulo} | Portal de São Bento`;
    document.querySelector('meta[name="description"]').setAttribute("content", item.resumo || "");

    alvo.innerHTML = `
      <a class="voltar" href="./">← Voltar à capa</a>
      ${PSB.meta(item)}
      <h1>${e(item.titulo)}</h1>
      ${item.resumo ? `<p class="resumo">${e(item.resumo)}</p>` : ""}
      ${item.autor ? `<p class="autor">Por ${e(item.autor)}</p>` : ""}
      ${item.imagem ? `<figure>${PSB.foto(item.imagem, item.alt, "16x9", true)}${item.legenda ? `<figcaption>${e(item.legenda)}</figcaption>` : ""}</figure>` : ""}
      <div class="corpo">${window.marked ? marked.parse(item.corpo || "") : e(item.corpo)}</div>`;
  } catch {
    alvo.innerHTML = '<h1>Matéria não encontrada</h1><p><a class="voltar" href="./">← Voltar à capa</a></p>';
  }
})();
