(async () => {
  const $ = id => document.getElementById(id);
  const e = PSB.esc;
  $("ano").textContent = new Date().getFullYear();

  let d;
  try { d = await PSB.carregar(); }
  catch { $("manchete").innerHTML = '<p class="vazio">Não foi possível carregar as notícias agora.</p>'; return; }

  const { manchete, mosaico, ultimas } = PSB.separar(d.noticias || []);

  // 1. Manchete Principal da Capa — foto 16:9
  $("manchete").innerHTML = manchete
    ? `<a class="manchete" href="${PSB.link("n", manchete.slug)}">
        ${PSB.foto(manchete.imagem, manchete.alt, "16x9", true)}
        ${PSB.meta(manchete)}
        <h2>${e(manchete.titulo)}</h2>
        <p class="clamp-3">${e(manchete.resumo)}</p>
      </a>`
    : '<p class="vazio">Nenhuma manchete publicada.</p>';

  // 2. Mosaico Lateral — até 4 cards, foto 4:3, sem resumo
  $("mosaico").innerHTML = mosaico.map(n => `
    <a class="card" href="${PSB.link("n", n.slug)}">
      ${PSB.foto(n.imagem, n.alt, "4x3")}
      ${PSB.meta(n)}
      <h3 class="clamp-3">${e(n.titulo)}</h3>
    </a>`).join("");

  // 3. Últimas Notícias — foto 3:2, título + resumo
  $("lista-ultimas").innerHTML = ultimas.length
    ? ultimas.map(n => `
      <a class="card" href="${PSB.link("n", n.slug)}">
        ${PSB.foto(n.imagem, n.alt, "3x2")}
        ${PSB.meta(n)}
        <h3 class="clamp-3">${e(n.titulo)}</h3>
        <p class="clamp-3">${e(n.resumo)}</p>
      </a>`).join("")
    : '<p class="vazio">Sem outras notícias por enquanto.</p>';

  // 4. Descubra São Bento — foto vertical 3:4 com texto sobreposto
  const descubra = d.descubra || [];
  $("lista-descubra").innerHTML = descubra.length
    ? descubra.map(x => `
      <a class="descubra-card" href="${PSB.link("descubra", x.slug)}">
        ${PSB.foto(x.imagem, x.alt, "3x4")}
        <div class="texto">
          ${PSB.tempo(x.data)}
          <h3 class="clamp-2">${e(x.titulo)}</h3>
          <p class="clamp-2">${e(x.resumo)}</p>
        </div>
      </a>`).join("")
    : '<p class="vazio">Em breve.</p>';

  // 5. Vitrine Comercial / Anunciantes — foto 1:1 (já vem só com ativos, na ordem definida)
  const anunciantes = d.anunciantes || [];
  $("lista-vitrine").innerHTML = anunciantes.length
    ? anunciantes.map(a => {
      const zap = String(a.whatsapp || "").replace(/\D/g, "");
      return `
      <article class="anunciante">
        ${PSB.foto(a.logo, a.nome, "1x1")}
        <h3 class="clamp-2">${e(a.nome)}</h3>
        <span class="segmento">${e(a.segmento)}</span>
        <p class="clamp-2">${e(a.descricao)}</p>
        <div class="acoes">
          ${zap ? `<a class="btn" href="https://wa.me/55${zap}" target="_blank" rel="noopener">WhatsApp</a>` : ""}
          ${a.site ? `<a class="btn-sec" href="${e(a.site)}" target="_blank" rel="noopener">Site</a>` : ""}
        </div>
      </article>`;
    }).join("")
    : '<p class="vazio">Anuncie aqui.</p>';
})();
