"use strict";
const WA = "https://wa.me/5582988945349";
const wa = m => WA + "?text=" + encodeURIComponent(m);
const NAV = ["Início","Notícias","Turismo","Agenda","Guia Comercial","Imóveis","Empregos","Hospedagem","Gastronomia","Passeios","Entrevistas","Anuncie","Expediente"];
const slug = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ /g,"-");
const norm = s => String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const matches = (t,q) => norm(q).split(/\s+/).every(w => norm(t).includes(w));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ext = h => h.startsWith("http") ? ' target="_blank" rel="noreferrer"' : "";
const $ = s => document.querySelector(s);

// Anunciantes (cadastro em anunciantes.js). Todo banner e card leva ao perfil.
const perfil = k => "#anunciante/" + k;
const ADS = Object.fromEntries(Object.entries(ANUNCIANTES_BASE).map(([k, x]) => [k, {key:k, name:x.nome, line:x.chamada || "", tag:x.tag.toUpperCase(), img:x.img, href:perfil(k), rot:!!x.rot}]));

// Banner principal: peças horizontais na ordem original
const newBanner = (cls, label, emb, tag, title, line, phone, addr, href) =>
  `<a class="slide b-new ${cls}" href="${href}" aria-label="${label}"><div class="emb">${emb}</div><div class="copy"><small>${tag}</small><strong>${title}</strong><span>${line}</span></div><div class="cont"><b>${phone}</b><span>${addr}</span></div></a>`;
const imageBanner = a => `<a class="slide slide-img" href="${a.href}"${ext(a.href)}>${img(a.img,"","blur")}${img(a.img,"Imagem integral de divulgação de "+a.name,"full")}</a>`;
let LOWER = [];
const TOP_SLIDES_BASE = () => [
 `<a class="slide slide-img" href="#inicio"><img src="/assets/uploads/file_00000000f93c820eaaa61841d7db5bf1.png" alt="Portal São Bento: nossa terra, nossa gente" style="width:100%;height:100%;object-fit:cover;display:block"></a>`,
 newBanner("b-mano","Restaurante do Mano",'<svg viewBox="0 0 180 150" role="img" aria-hidden="true"><circle cx="90" cy="75" r="54" fill="#d97706" opacity=".2"/><path d="M52 84c14-18 52-22 76-4-18 16-54 18-76 4z" fill="#fbbf24"/></svg>',"Gastronomia","RESTAURANTE DO MANO","Frutos do mar • Desde 1970","(82) 99391-5683","São Bento • Maragogi/AL",perfil("mano")),
 `<a class="slide slide-img" href="https://wa.me/5582999585610" target="_blank" rel="noopener"><img src="/assets/uploads/file_0000000038f8820e9efd6d53149e8ad5.png" alt="Colégio Santa Clara - Matrículas Abertas" style="width:100%;height:100%;object-fit:cover;display:block"></a>`,
  
  imageBanner(ADS.central),
  imageBanner(ADS.cozinha),
  imageBanner(ADS.refrigeracao)
];
const TOP_KEYS = ["portal","mano","santaclara","central","cozinha","refrigeracao"];



const TOP_SLIDES = () => TOP_SLIDES_BASE();
  





// Guia Comercial: premium primeiro, depois intermediário e compacto
const ORDEM_PLANO = {A:0, B:0, C:1, D:1, E:2};
let GUIDE = [];
function buildGuide() {
  GUIDE = Object.entries(ANUNCIANTES).map(([k, x]) => ({key:k, fill:!!x.preencher, name:x.nome, category:x.categoria, kicker:x.tag.toUpperCase(), terms:[x.tag, x.chamada, x.desc, x.busca].join(" "), img:x.img, rot:!!x.rot, art:x.arte || "", desc:x.desc || x.chamada || "", wa:(x.whatsapp || [])[0] ? waLink(x.whatsapp[0], x.nome) : "", plano:x.plano}))
  .sort((p, q) => (ORDEM_PLANO[p.plano] ?? 3) - (ORDEM_PLANO[q.plano] ?? 3));
}
buildGuide();

// Estado
let NOTICIAS = [];
const S = {page:"inicio", q:"", id:"", filter:"", guideCat:"Todas", newsCat:"Todas", propType:"Todos", ad:0, lower:0, paused:matchMedia("(prefers-reduced-motion: reduce)").matches};
const ROUTES = NAV.map(slug).concat(["busca","guia-comercial","anunciante","n","conteudo"]);
function allNews() {
  const json = NOTICIAS.map(n => ({id:n.id, href:"#n/"+encodeURIComponent(n.id), categoria:n.categoria||"Notícias", titulo:n.titulo, resumo:n.resumo||"", fotoUrl:fotoValida(n.foto) ? n.foto : "", alt:n.alt||""}));
  const mig = MATERIAS.map(m => ({id:m.id, href:"#"+m.id, categoria:m.categoria, titulo:m.titulo, resumo:m.resumo, foto:m.foto, alt:m.alt, inteira:m.inteira}));
  return [...json, ...mig];
}
const newsCard = n => `<a class="card" href="${n.href}">${n.foto ? img(n.foto, n.alt, n.inteira ? "inteira" : "") : n.fotoUrl ? `<img src="${esc(n.fotoUrl)}" alt="${esc(n.alt)}" loading="lazy">` : '<div class="card-ph">PORTAL SÃO BENTO</div>'}<div class="card-body"><span class="kicker">${esc(n.categoria)}</span><h3>${esc(n.titulo)}</h3><p>${esc(n.resumo)}</p></div></a>`;
const chips = (list, cur, key) => `<div class="chips">${list.map(c => `<button type="button" data-chip="${key}" data-v="${esc(c)}" aria-pressed="${c===cur}">${esc(c)}</button>`).join("")}</div>`;

// Capa: a notícia mais recente vira manchete; as 2 anteriores ficam ao lado.
const newsImg = n => n.foto ? img(n.foto, n.alt, n.inteira ? "inteira" : "") : n.fotoUrl ? `<img src="${esc(n.fotoUrl)}" alt="${esc(n.alt)}" loading="lazy">` : '<div class="card-ph" style="aspect-ratio:16/9">PORTAL SÃO BENTO</div>';
function frente() {
  const [p, ...r] = allNews(); if (!p) return "";
  return `<div class="front"><a class="lead-main" href="${p.href}">${newsImg(p)}<span class="kicker">${esc(p.categoria)} • Destaque</span><h1>${esc(p.titulo)}</h1><p>${esc(p.resumo)}</p><b>Leia a matéria →</b></a><div class="lead-side">${r.slice(0,2).map(n => `<a href="${n.href}">${newsImg(n)}<span class="kicker">${esc(n.categoria)}</span><h2>${esc(n.titulo)}</h2></a>`).join("")}</div></div>`;
}

// Formatos comerciais: [largura relativa %, proporção, onde aparece]
const FMT = {
  A: [100, "4/1", "Topo da página inicial, em rotação com os demais banners principais."],
  B: [75, "3/2", "Vitrine Comercial da página inicial, 2 por linha, com nome e chamada em destaque. Aparece primeiro no Guia Comercial."],
  C: [100, "20/3", "Faixa rotativa no fim de todas as páginas do portal."],
  D: [37.5, "3/2", "Vitrine Comercial, 4 por linha, com nome e chamada."],
  E: [18.75, "3/2", "Vitrine Comercial, 6 por linha, com o nome do anunciante."]
};

// Vitrine Comercial: três tamanhos de card bem distintos
const tierCard = (k, x, t) => `<a class="tier-card tier-${t}" href="${perfil(k)}"><div class="tier-media">${x.img ? img(x.img, "Divulgação de " + x.nome, (x.rot ? "rot " : "") + (x.preencher ? "fill" : "")) : `<div class="tier-art">${esc(x.nome)}</div>`}</div><div class="tier-txt"><small>${esc(x.tag)}</small><strong>${esc(x.nome)}</strong>${t !== "e" && x.chamada ? `<span>${esc(x.chamada)}</span>` : ""}${t === "b" ? "<b>Ver perfil →</b>" : ""}</div></a>`;
function vitrine() {
  const plano = p => Object.entries(ANUNCIANTES).filter(([, x]) => x.plano === p);
  const grid = (p, t) => { const l = plano(p); return l.length ? `<div class="tier tier-grid-${t}">${l.map(([k, x]) => tierCard(k, x, t)).join("")}</div>` : ""; };
  return `<section class="wrap section" aria-label="Vitrine Comercial"><div class="sec-head"><div><span class="kicker">VITRINE COMERCIAL</span><h2>Anunciantes de São Bento</h2></div><a href="#guia-comercial" style="font-weight:700">Guia Comercial →</a></div>${grid("B", "b")}${grid("D", "d")}${grid("E", "e")}</section>`;
}

// Perfil do anunciante: mostra só os contatos que ele indicou
const ICO = {
  wa: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.6-.1 1.2Z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  site: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  map: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>'
};
function anunciantePage(k) {
  const x = ANUNCIANTES[k];
  if (!x) return '<section class="wrap section"><h1 class="h-page">Anunciante não encontrado</h1><a class="btn" href="#guia-comercial">Abrir Guia Comercial</a></section>';
  const c = [];
  (x.whatsapp || []).forEach(n => c.push(`<a class="contact wa" href="${waLink(n, x.nome)}" target="_blank" rel="noreferrer"><i>${ICO.wa}</i><span>WhatsApp<small>${esc(n)}</small></span></a>`));
  (x.instagram || []).forEach(u => c.push(`<a class="contact ig" href="https://instagram.com/${encodeURIComponent(u)}" target="_blank" rel="noreferrer"><i>${ICO.ig}</i><span>Instagram<small>@${esc(u)}</small></span></a>`));
  if (x.site) c.push(`<a class="contact site" href="${esc(x.site)}" target="_blank" rel="noreferrer"><i>${ICO.site}</i><span>Site<small>${esc(x.site.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</small></span></a>`);
  if (x.endereco) c.push(`<a class="contact map" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.endereco + ", Maragogi, AL")}" target="_blank" rel="noreferrer"><i>${ICO.map}</i><span>Como chegar<small>${esc(x.endereco)}</small></span></a>`);
  const outros = Object.entries(ANUNCIANTES).filter(([j]) => j !== k).slice(0, 6);
  return `<section class="wrap section">
  <div class="profile">
    <div class="profile-media">${x.img ? img(x.img, "Divulgação de " + x.nome, x.rot ? "rot" : "") : `<div class="tier-art" style="font-size:32px">${esc(x.nome)}</div>`}</div>
    <div class="profile-info">
      <span class="kicker">${esc(x.tag)} • ${esc(x.categoria)}</span>
      <h1>${esc(x.nome)}</h1>
      ${x.chamada ? `<p class="chamada">${esc(x.chamada)}</p>` : ""}
      ${x.desc && x.desc !== x.chamada ? `<p style="margin:0;font-size:16.5px;line-height:1.6;color:var(--soft)">${esc(x.desc)}</p>` : ""}
      ${c.length ? `<div class="contact-list">${c.join("")}</div>` : '<p class="empty" style="margin-top:8px">Contatos em breve.</p>'}
      <small style="color:var(--muted)">Informações indicadas pelo anunciante. Confirme horários, valores e disponibilidade diretamente com ele.</small>
    </div>
  </div>
  ${(x.galeria || []).length ? `<div class="photos" style="margin-top:28px">${x.galeria.map(g => img(g, "Foto de " + x.nome)).join("")}</div>` : ""}
  <div class="sec-head" style="margin-top:40px"><h2 style="margin:0;font-size:24px">Outros anunciantes</h2><a href="#guia-comercial" style="font-weight:700">Ver todos →</a></div>
  <div class="tier tier-grid-e">${outros.map(([j, y]) => tierCard(j, y, "e")).join("")}</div>
</section>`;
}

// Páginas
const V = {};
V.inicio = () => `
<section class="wrap vitrine" aria-label="Vitrine principal">
  <div class="ad-head"><span class="ad-label">PUBLICIDADE • VITRINE COMERCIAL</span><button type="button" id="pause">${S.paused ? "Retomar rotação" : "Pausar rotação"}</button></div>
  <div class="slider" id="top">${TOP_SLIDES().join("")}<div class="slider-arrows"><button type="button" id="topPrev" aria-label="Anúncio anterior">‹</button><button type="button" id="topNext" aria-label="Próximo anúncio">›</button></div></div>
  <div class="dots" id="dots"></div>
</section>
<section class="wrap section" style="padding-top:34px">
  <div class="edition"><span>EDIÇÃO DE LANÇAMENTO</span><span>14 DE DEZEMBRO • 2026</span></div>
  ${frente()}
</section>
<section class="wrap section"><h2 style="margin:0 0 16px;font-size:26px">O que você procura?</h2><div class="tiles"><a href="#hospedagem">Onde ficar</a><a href="#gastronomia">Onde comer</a><a href="#passeios">Passeios</a><a href="#guia-comercial">Guia Comercial</a><a href="#agenda">Agenda</a><a href="#empregos">Empregos</a></div></section>
${vitrine()}
${newsBlock("Últimas notícias", (allNews().length > 3 ? allNews().slice(3) : allNews()).slice(0,6), true)}
<section class="wrap section"><div class="band"><div><span class="kicker">GUIA DA REGIÃO</span><h2 style="margin-top:6px">Encontre empresas e serviços em São Bento</h2><p>Pesquise por nome ou escolha uma categoria no Guia Comercial.</p></div><a class="btn" href="#guia-comercial">Abrir Guia Comercial →</a></div></section>`;

function newsBlock(title, list, home, chipsHtml) {
  return `<section class="wrap section" style="padding-top:40px"><div class="sec-head"><div><span class="kicker">JORNALISMO LOCAL</span><h2>${title}</h2></div>${home ? '<a href="#noticias" style="font-weight:700">Todas as notícias →</a>' : ""}</div>${chipsHtml||""}<div class="cards">${list.map(newsCard).join("")}</div>${home ? "" : `<a class="more" href="${wa("Olá! Gostaria de sugerir uma pauta para o Portal de São Bento.")}" target="_blank" rel="noreferrer">Sugerir uma pauta pelo WhatsApp →</a>`}</section>`;
}
V.noticias = () => {
  const extras = [...new Set(NOTICIAS.map(n => n.categoria).filter(c => c && !["Comunidade","Entrevistas","Gastronomia"].includes(c)))];
  return newsBlock("Notícias de São Bento", allNews().filter(n => S.newsCat==="Todas" || n.categoria===S.newsCat), false, chips(["Todas","Comunidade","Entrevistas","Gastronomia",...extras], S.newsCat, "newsCat"));
};
V.entrevistas = () => newsBlock("Entrevistas", allNews().filter(n => n.categoria==="Entrevistas"), false);

function shareWa(titulo, resumo, link) {
  const texto = `*${titulo}*\n\n${resumo ? resumo + "\n\n" : ""}Leia a matéria completa no Portal São Bento:\n${link}`;
  return `<div style="margin:26px 0 10px;padding:16px;border-top:1px solid #e2e8f0"><p style="margin:0 0 10px;font-size:14px;font-weight:700;color:#475569">Gostou desta matéria? Compartilhe com amigos e grupos:</p>
  <a href="${"https://" + "wa.me/?text=" + encodeURIComponent(texto)}"
  target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:8px;background:#16a34a;color:#fff;font-weight:700;padding:12px 18px;border-radius:10px;text-decoration:none;box-shadow:0 2px 8px rgba(22,163,74,.25)">📲 Compartilhar no WhatsApp</a></div>`;
}

function materia(m) {
  const link = location.origin + location.pathname + (location.hash || "");
  return `<article class="article"><span class="kicker">${m.kicker}</span><h1>${m.manchete}</h1><p class="deck">${m.linhaFina}</p><div class="byline">${m.assinatura}${m.data ? " • Publicado em " + m.data : ""}</div>${m.midia()}<div class="body">${m.corpo}</div>${shareWa(m.manchete, m.linhaFina, link)}</article>`;
}
function related(id) {
  return `<section class="related"><h2 style="margin:0 0 10px;font-size:24px">Veja também</h2><div class="results">${allNews().filter(n => n.id!==id).slice(0,4).map(n => `<a href="${n.href}"><span class="kicker">${esc(n.categoria)}</span><strong>${esc(n.titulo)}</strong></a>`).join("")}</div><a class="more" href="#noticias">Voltar para notícias</a></section>`;
}
function noticiaJson(id) {
  const n = NOTICIAS.find(x => x.id===id);
  if (!n) return `<section class="wrap section"><p class="empty">Notícia não encontrada.</p><a class="more" href="#noticias">Voltar para notícias</a></section>`;
  const foto = fotoValida(n.foto) ? `<figure class="art-fig"><img src="${esc(n.foto)}" alt="${esc(n.alt)}"></figure>` : "";
  const paras = String(n.texto||"").split(/\n\s*\n|\r?\n/).filter(p => p.trim()).map(p => `<p>${esc(p.trim())}</p>`).join("");
  const link = `${location.origin}/#n=${encodeURIComponent(n.id)}`;
  return `<article class="article"><span class="kicker">${esc(n.categoria)}${n.data ? " • " + esc(n.data) : ""}</span><h1>${esc(n.titulo)}</h1>${n.resumo ? `<p class="deck">${esc(n.resumo)}</p>` : ""}<div class="byline">Por <strong>${esc(n.autor)}</strong> • Portal São Bento${n.data ? " • Publicado em " + esc(n.data) : ""}</div>${foto}<div class="body">${paras}</div>${shareWa(n.titulo, n.resumo, link)}</article>` + related(id);
}

V.turismo = () => `<section class="wrap section"><span class="kicker">CONHEÇA A REGIÃO</span><h1 class="h-page">Turismo em São Bento</h1><p class="intro">Planeje a visita e descubra as pessoas, a gastronomia e as paisagens que fazem parte do povoado.</p><div class="tiles"><a href="#hospedagem">Onde ficar</a><a href="#gastronomia">Onde comer</a><a href="#passeios">Passeios</a><a href="#guia-comercial">Guia Comercial</a></div></section>` + materia(MATERIAS[0]);

V.gastronomia = () => `<section class="wrap section" style="padding-top:36px">
  <div class="feature"><img class="cover" src="https://lirp.cdn-website.com/5a3832e6/dms3rep/multi/opt/teju%2B01-1920w.jpg" alt="Sugestão ilustrativa de café da manhã regional com tapioca, cuscuz e queijo coalho"><div><span class="kicker">SABORES DA REGIÃO</span><h2>Um café da manhã com <em>gosto nordestino</em></h2><p>Tapioca, cuscuz, queijo coalho e frutas ajudam a compor uma mesa regional acolhedora para começar o dia em São Bento.</p><small>Imagem ilustrativa de referência gastronômica. Não representa necessariamente o cardápio ou serviço de um estabelecimento local.</small><small>Imagem de referência: Pousada Teju-Açu</small></div></div>
  <div class="pair">
    <article class="card">${img("cocoVerde","Veículo de divulgação da Coco Verde Maragogi")}<div class="card-body"><span class="kicker">BEBIDAS • GASTRONOMIA</span><h3>Coco Verde Maragogi</h3><p>Água de coco para refrescar moradores e visitantes. Contato informado na imagem: (82) 98816-2323 • Instagram @cocoverdemaragogi.</p></div></article>
    <article class="card">${img("imperio","Identificação da Pousada e Restaurante Império do Marisco")}<div class="card-body"><span class="kicker">RESTAURANTE • HOSPEDAGEM</span><h3>Império do Marisco</h3><p>Uma opção local identificada como pousada e restaurante em São Bento.</p></div></article>
  </div>
</section>` + materia(MATERIAS[2]);

V.passeios = () => `<section class="wrap section"><span class="kicker">PASSEIOS E EXPERIÊNCIAS</span><h1 class="h-page">Descubra São Bento <em>e a região</em></h1><p class="intro">Conheça operadores e roteiros que levam às paisagens do litoral.</p>
<article class="feature">${img("assets/uploads/file_0000000085c4820ebcbe27fc3afd644a.png","Luz da Manhã Passeios — Croas de São Bento • Maragogi")}<div><span class="kicker">PASSEIOS EM DESTAQUE</span><h2>Luz da Manhã Passeios</h2><p>Passeios marítimos e piscinas naturais nas Croas de São Bento, em Maragogi. Roteiros exclusivos com conforto e segurança para você e sua família.</p><p><strong>Contatos informados:</strong><br><a href="${wa("Olá! Vi a Luz da Manhã Passeios no Portal São Bento e gostaria de informações sobre passeios.")}" target="_blank" rel="noopener">(82) 98894-5349 (WhatsApp)</a></p><small>Consulte diretamente a operadora sobre roteiros, horários de maré e valores.</small></div></article></section>`;


V.hospedagem = () => `<section class="wrap section"><span class="kicker">ONDE FICAR</span><h1 class="h-page">Hospedagem em <em>São Bento</em></h1><p class="intro">Conheça os ambientes da Pousada Molinete e de outros empreendimentos da região.</p>
<div class="photos">${img("molineteTv","Quarto da Pousada Molinete com televisão e frigobar")}${img("molineteCasal","Quarto de casal da Pousada Molinete")}${img("molineteSolteiro","Quarto com duas camas de solteiro da Pousada Molinete")}</div>
<article class="feature">${img("imperio","Fachada identificada como Pousada e Restaurante Império do Marisco")}<div><span class="kicker">POUSADA E RESTAURANTE</span><h3>Império do Marisco</h3><p>O letreiro identifica o empreendimento como pousada e restaurante. Informações sobre acomodações, reservas e funcionamento devem ser confirmadas diretamente com o estabelecimento.</p></div></article>
<p class="caption">Consulte diretamente os estabelecimentos para disponibilidade, tarifas e condições.</p></section>`;

V.imoveis = () => `<section class="wrap section"><span class="kicker">IMÓVEIS • ALUGUEL E TEMPORADA</span><h1 class="h-page">Encontre um lugar para <em>ficar em São Bento</em></h1><p class="intro">Opções anunciadas na região para quem procura hospedagem por diária ou temporada.</p>
${chips(["Todos","Temporada","Aluguel","Venda"], S.propType, "propType")}
${S.propType==="Venda" ? '<p class="empty">Ainda não há imóveis à venda no momento.</p>' : `<article class="feature">${img("casaAluguel","Imóvel anunciado para aluguel de apartamentos por diária e temporada")}<div><span class="kicker">ALUGUEL • APARTAMENTOS</span><h3>Apartamentos para diária e temporada</h3><p>O anúncio fotografado informa disponibilidade para aluguel por diária e temporada.</p><p><strong>Contato indicado no anúncio:</strong> (82) 98812-9052</p><small>Consulte diretamente o responsável sobre localização, capacidade, valores, disponibilidade e condições da locação.</small></div></article>`}
<a class="more" href="${wa("Olá! Gostaria de anunciar um imóvel no Portal de São Bento.")}" target="_blank" rel="noreferrer">Anunciar um imóvel →</a></section>`;

function guideCards() {
  const list = GUIDE.filter(g => (S.guideCat==="Todas" || g.category===S.guideCat) && matches(g.name+" "+g.category+" "+g.terms, S.filter));
  $("#guideCount").textContent = list.length + (list.length===1 ? " resultado" : " resultados");
  $("#guideList").innerHTML = list.map(g => `<article class="card">
    <a href="${perfil(g.key)}" aria-label="Perfil de ${esc(g.name)}">${g.img ? `<div class="card-media">${img(g.img, g.name, (g.rot ? "rot " : "") + (g.fill ? "fill" : ""))}</div>` : `<div class="card-art"><span class="kicker" style="font-style:normal">${g.kicker}</span><strong>${g.name}</strong><span>${g.art}</span></div>`}</a>
    <div class="card-body"><span class="kicker">${g.kicker}</span><h3><a href="${perfil(g.key)}" style="color:inherit">${g.name}</a></h3><p>${g.desc}</p>
    <div class="contacts">${g.wa ? `<a href="${g.wa}" target="_blank" rel="noreferrer">WhatsApp →</a>` : ""}<a href="${perfil(g.key)}">Ver perfil →</a></div></div></article>`).join("");
  $("#guideEmpty").hidden = list.length > 0;
}
V["guia-comercial"] = () => `<section class="wrap section guide"><div class="sec-head"><div><span class="kicker">NEGÓCIOS DA COMUNIDADE</span><h1 class="h-page">Guia Comercial</h1><p class="intro" style="margin:0">Empresas e serviços que fazem parte do dia a dia de São Bento, em Maragogi.</p></div><a href="#anuncie" style="font-weight:700">Anuncie no Portal →</a></div>
<div class="filters"><label for="guide-search">Buscar empresa ou serviço</label><input id="guide-search" type="search" value="${esc(S.filter)}" placeholder="Ex.: refrigeração, pousada, buggy">${chips(["Todas","Hospedagem","Gastronomia","Passeios","Comércio","Serviços"], S.guideCat, "guideCat")}</div>
<p class="count" id="guideCount" aria-live="polite"></p><p class="empty" id="guideEmpty" hidden>Nenhuma empresa encontrada. Experimente outro termo ou categoria.</p>
<div class="cards" id="guideList"></div></section>`;

V.anuncie = () => {
  const f = [["A","1200 × 300 px","Banner principal","Portal São Bento","TURISMO E INFORMAÇÃO","midiaInstitucional"],["B","900 × 600 px","Card premium",ADS.molinete.name,ADS.molinete.tag,ADS.molinete.img],["C","1200 × 180 px","Faixa secundária",ADS.ja.name,ADS.ja.tag,ADS.ja.img],["D","450 × 300 px","Card intermediário","Tortas da Vovó","GASTRONOMIA","tortasCuscuz"],["E","225 × 150 px","Card compacto",ADS.marcos.name,ADS.marcos.tag,ADS.marcos.img]];
  return `<section class="wrap section"><div class="pitch"><div style="flex:1 1 360px"><span class="kicker">PUBLICIDADE • SÃO BENTO, MARAGOGI</span><h1>Anuncie no Portal</h1><p>Mostre seu negócio a quem mora, visita ou procura serviços em São Bento e na região de Maragogi.</p></div><div class="pitch-box"><strong>Fale com a equipe comercial</strong><a href="${wa("Olá! Gostaria de saber como anunciar no Portal de São Bento.")}" target="_blank" rel="noreferrer">WhatsApp: (82) 9 8894-5349 →</a><small>Consulte os formatos e a disponibilidade dos espaços.</small></div></div>
<div class="sec-head" style="margin-top:36px"><div><span class="kicker">DEMONSTRAÇÃO</span><h2>Veja exemplos de divulgação</h2><p style="margin:6px 0 0;color:#4b5f75">Imagens ilustrativas de negócios e serviços locais. Esta vitrine não indica contratação.</p></div><a href="#guia-comercial" style="font-weight:700">Abrir Guia Comercial →</a></div>
<p class="intro" style="margin:0 0 14px">Cada formato aparece abaixo na mesma proporção em que é exibido no portal.</p><div class="fmt-list">${f.map(([l,s,n,item,tag,k]) => { const [w,r,onde] = FMT[l]; return `<div class="fmt-row"><div><div class="fmt-box" style="width:${w}%;aspect-ratio:${r}">${img(k,item)}<b>${l}</b></div></div><div class="fmt-info"><span class="kicker">Formato ${l} • ${s}</span><strong>${n}</strong><p>${onde}</p></div></div>`; }).join("")}</div>
<details class="samples"><summary>Outros exemplos de divulgação</summary><div class="cards formats">${["molinete","ja","mercadinho","academia","cozinha","buggy","marcos"].map(k => ADS[k]).map(a => `<a href="${a.href}" style="color:inherit"><figure>${img(a.img,"Material de divulgação de "+a.name)}<figcaption><span>${a.tag}</span><strong>${a.name}</strong></figcaption></figure></a>`).join("")}</div></details>
<div class="band"><div><h2>Como anunciar</h2><p>Apresente sua empresa, seus produtos ou seus serviços à equipe comercial. Assim podemos indicar o espaço mais adequado, da vitrine publicitária ao Guia Comercial.</p></div><a class="btn" href="${wa("Olá! Gostaria de conhecer os formatos de publicidade do Portal de São Bento.")}" target="_blank" rel="noreferrer">Consultar formatos →</a></div></section>`;
};

const servico = (tipo) => {
  const ag = tipo==="agenda";
  const posts = allNews().filter(n => String(n.categoria||"").toLowerCase().trim() === tipo.toLowerCase());

  return `<section class="wrap section"><span class="kicker">PRESTAÇÃO DE SERVIÇO</span><h1 class="h-page">${ag ? "Agenda de São Bento e Maragogi" : "Empregos em São Bento e Maragogi"}</h1><p class="intro">${ag ? "Eventos, cultura e atividades da região." : "Oportunidades de trabalho no comércio, no turismo e nos serviços locais."}</p>
  ${posts.length ? `<div class="cards">${posts.map(newsCard).join("")}</div>` : `<div class="box"><strong>${ag ? "Nenhum evento confirmado no momento." : "Nenhuma vaga confirmada no momento."}</strong><p style="margin:6px 0 10px;color:#4b5f75">${ag ? "Organiza um evento? Envie data, local e contato à equipe editorial." : "Contratando? Envie o cargo, os requisitos e o canal de candidatura à equipe editorial."}</p><a href="${wa(ag ? "Olá! Gostaria de sugerir um evento para a agenda do Portal de São Bento." : "Olá! Gostaria de enviar uma vaga para o Portal de São Bento.")}" target="_blank" rel="noreferrer" style="font-weight:700">${ag ? "Sugerir evento" : "Divulgar vaga"} →</a></div>`}</section>`;
};
V.agenda = () => servico("agenda");
V.empregos = () => servico("empregos");

V.expediente = () => `<section class="wrap section" style="max-width:860px"><span class="kicker">INSTITUCIONAL</span><h1 class="h-page" style="margin-bottom:20px">Expediente</h1><div class="box"><p style="margin:0 0 10px">Portal de São Bento • Maragogi, Alagoas</p><p style="margin:0 0 10px"><strong>Jornalista responsável:</strong> Lenilson Silva, DRT-SE 2321.</p><p style="margin:0 0 16px"><strong>Gestão:</strong> Lenilson Silva e Airí Pereira.</p><a href="${WA}" target="_blank" rel="noreferrer" style="font-weight:700">WhatsApp do Portal: (82) 9 8894-5349 →</a></div></section>`;

V.busca = () => {
  const items = [
    ...allNews().map(n => ({title:n.titulo,label:n.categoria,desc:n.resumo,href:n.href})),
    ...GUIDE.map(g => ({title:g.name,label:"Guia Comercial",desc:"",terms:g.terms,href:perfil(g.key)})),
    ...NAV.slice(1).map(l => ({title:l,label:"Seção",desc:"",href:"#"+slug(l)})),
    {title:"Apartamentos para diária e temporada",label:"Imóveis",desc:"Aluguel de temporada em São Bento",href:"#imoveis"}
  ];
  const r = S.q ? items.filter(x => matches(x.title+" "+x.label+" "+x.desc+" "+(x.terms||""), S.q)) : [];
  return `<section class="wrap section" style="max-width:900px"><span class="kicker">PESQUISA NO PORTAL</span><h1 class="h-page" style="margin-bottom:20px">Resultados para “${esc(S.q)}”</h1>${r.length ? `<div class="results">${r.map(x => `<a href="${x.href}"><span class="kicker">${esc(x.label)}</span><strong>${esc(x.title)}</strong>${x.desc ? `<span>${esc(x.desc)}</span>` : ""}</a>`).join("")}</div>` : '<p class="empty">Nenhum resultado. Tente outro termo, como pousada, pizza ou passeios.</p>'}</section>`; 
};

// Renderização e rotas
function render() {
  const p = S.page, m = MATERIAS.find(x => x.id===p);
  $("#menu").innerHTML = NAV.map(l => `<a href="#${slug(l)}"${slug(l)===p ? ' aria-current="page"' : ""}>${l}</a>`).join("");
  $("#menuGrid").innerHTML = $("#menu").innerHTML;
  const crumb = $("#crumb");
  const an = p==="anunciante" ? ANUNCIANTES[S.id] : null;
  const title = an ? an.nome : p==="n" ? "Notícias" : m ? m.categoria : p==="404" ? "Página não encontrada" : (NAV.find(n => slug(n)===p) || "Busca");
  crumb.hidden = p==="inicio";
  crumb.innerHTML = `<a href="#inicio">Início</a><span>/</span>${m || p==="n" ? '<a href="#noticias">Notícias</a><span>/</span>' : an ? '<a href="#guia-comercial">Guia Comercial</a><span>/</span>' : ""}<b>${esc(p==="n" ? (NOTICIAS.find(x => x.id===S.id)||{}).categoria || "Notícia" : title)}</b>`;
  document.title = p==="inicio" ? "Portal São Bento | Notícias e turismo em Maragogi" : title + " | Portal São Bento";
  $("#app").innerHTML = p==="anunciante" ? anunciantePage(S.id) : p==="n" ? noticiaJson(S.id) : m ? materia(m) + related(m.id) : p==="404" ? '<section class="wrap section"><h1 class="h-page">Página não encontrada</h1><p class="intro">O endereço pode ter mudado. Use a busca ou volte ao início.</p><a class="btn" href="#inicio">Voltar ao início</a></section>' : (V[p] || V.inicio)();
  if (p==="guia-comercial") guideCards();
  if (p==="inicio") showTop();
}
function route(first) {
  const [r, qs] = location.hash.replace(/^#/,"").split("?");
  const raw = decodeURIComponent(r || "inicio");
  const q = new URLSearchParams(qs || "").get("q") || "";
  if (raw === "conteudo") { $("#app").focus(); return; }
  if (raw.startsWith("anunciante/")) { S.page = "anunciante"; S.id = raw.slice(11); }
  else if (raw.startsWith("n/") || raw.startsWith("n=")) { S.page = "n"; S.id = raw.slice(2); }
  else { const h = slug(raw); S.page = ROUTES.includes(h) ? h : "404"; }
  Object.assign(S, {q, filter: S.page==="guia-comercial" ? q : "", guideCat:"Todas", newsCat:"Todas", propType:"Todos"});
  render();
  if (!first) { scrollTo(0, 0); $("#app").focus({preventScroll:true}); }
}

// Banners
function showTop() {
  const slides = document.querySelectorAll("#top .slide");
  if (!slides.length) return;
  slides.forEach((s, i) => { const on = i===S.ad; s.classList.toggle("on", on); s.setAttribute("aria-hidden", !on); s.tabIndex = on ? 0 : -1; });
  $("#dots").innerHTML = [...slides].map((_, i) => `<button type="button" data-dot="${i}" class="${i===S.ad ? "on" : ""}" aria-label="Anúncio ${i+1}"></button>`).join("");
}
function moveTop(d) { const n = document.querySelectorAll("#top .slide").length; if (n) { S.ad = (S.ad + d + n) % n; showTop(); } }
function showLower() {
  document.querySelectorAll("#lower .slide").forEach((s, i) => { const on = i===S.lower; s.classList.toggle("on", on); s.setAttribute("aria-hidden", !on); s.tabIndex = on ? 0 : -1; });
}
function moveLower(d) { if (!LOWER.length) return; S.lower = (S.lower + d + LOWER.length) % LOWER.length; showLower(); }
// Faixa secundária (C): anunciantes da casa ativos + parceiros do CRM com plano C
const vivo = k => { const x = ANUNCIANTES[k]; return {name:x.nome, line:x.chamada || "", tag:x.tag.toUpperCase(), img:x.img, href:perfil(k)}; };
function buildLower() {
  const base = ["molinete","ja","mercadinho","academia","cozinha","buggy","marcos"].filter(k => ANUNCIANTES[k]);
  const extra = Object.keys(ANUNCIANTES).filter(k => ANUNCIANTES[k].plano === "C" && ANUNCIANTES[k].img && !base.includes(k));
  LOWER = base.concat(extra).map(vivo);
  $("#lower").innerHTML = LOWER.map(a => `<a class="slide" href="${a.href}">${img(a.img,"")}<div class="lower-txt"><small>${esc(a.tag)}</small><b>${esc(a.name)}</b><span>${esc(a.line)}</span></div><strong class="lower-cta">Saiba mais →</strong></a>`).join("");
  S.lower = 0; showLower();
}
buildLower();
setInterval(() => { const t = $("#top"); if (!S.paused && S.page==="inicio" && !document.hidden && t && !t.matches(":hover,:focus-within")) moveTop(1); }, 5000);
setInterval(() => { if (!document.hidden && !$("#lower").matches(":hover,:focus-within")) moveLower(1); }, 5000);

// Menu em grade (celular)
const menuBtn = $("#menuBtn"), menuGrid = $("#menuGrid");
const setMenu = open => { menuGrid.hidden = !open; menuBtn.setAttribute("aria-expanded", open); menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu"); };
menuBtn.addEventListener("click", () => setMenu(menuGrid.hidden));
menuGrid.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });

// Eventos
addEventListener("hashchange", () => route(false));
$("#busca").addEventListener("submit", e => { e.preventDefault(); const q = new FormData(e.currentTarget).get("q").trim(); if (q) location.hash = "busca?q=" + encodeURIComponent(q); });
$("#lowerPrev").onclick = () => moveLower(-1);
$("#lowerNext").onclick = () => moveLower(1);
document.addEventListener("click", e => {
  const t = e.target.closest("button"); if (!t) return;
  if (t.id==="topPrev") moveTop(-1);
  else if (t.id==="topNext") moveTop(1);
  else if (t.id==="pause") { S.paused = !S.paused; t.textContent = S.paused ? "Retomar rotação" : "Pausar rotação"; }
  else if (t.dataset.dot) { S.ad = +t.dataset.dot; showTop(); }
  else if (t.dataset.chip) {
    S[t.dataset.chip] = t.dataset.v;
    if (t.dataset.chip==="guideCat") { t.parentNode.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b===t)); guideCards(); }
    else render();
  }
});
document.addEventListener("input", e => { if (e.target.id==="guide-search") { S.filter = e.target.value; guideCards(); } });

route(true);
fetch("noticias.json", {cache:"no-store"}).then(r => r.ok ? r.json() : []).then(d => {
  if (!Array.isArray(d)) return;
  const ids = new Set(ROUTES.concat("conteudo"));
  NOTICIAS = d.filter(n => {
    if (!n || typeof n.id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(n.id) || ids.has(n.id) || typeof n.titulo !== "string" || typeof n.texto !== "string") return false;
    ids.add(n.id); return true;
  });
  if (NOTICIAS.length) route(false);
}).catch(() => {});
carregarParceiros().then(() => { buildGuide(); buildLower(); render(); });
/* ===== Pop-up de abertura (1x por sessão) ===== */
(function initPopupAnunciante() {
  const CHAVE_ANUNCIANTE = "pfrefrigeracao";
  const STORAGE_KEY = "psb_popup_" + CHAVE_ANUNCIANTE;

  if (typeof ANUNCIANTES === "undefined" || !ANUNCIANTES[CHAVE_ANUNCIANTE]) return;
  if (sessionStorage.getItem(STORAGE_KEY)) return;

  const item = ANUNCIANTES[CHAVE_ANUNCIANTE];
  const imagem = item.img && item.img.startsWith("http") ? item.img : "/" + String(item.img || "").replace(/^\/+/, "");
  const tel = Array.isArray(item.whatsapp) && item.whatsapp[0] ? "55" + item.whatsapp[0].replace(/\D/g, "") : "";
  const link = tel ? ["https://wa.me", tel].join("/") : "#anunciante/" + CHAVE_ANUNCIANTE;

  if (!imagem || imagem === "/") return;

  setTimeout(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    sessionStorage.setItem(STORAGE_KEY, "1");

    const box = document.createElement("div");
    box.id = "psb-popup-overlay";
    box.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;";
    box.innerHTML = `
      <div style="position:relative;max-width:520px;width:100%;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.45);">
        <button type="button" aria-label="Fechar" style="position:absolute;top:10px;right:10px;width:36px;height:36px;border:0;border-radius:50%;background:rgba(0,0,0,.75);color:#fff;font-size:18px;font-weight:bold;cursor:pointer;z-index:2;">✕</button>
        <a href="${link}" target="_blank" rel="noopener" style="display:block;">
          <img src="${imagem}" alt="${item.nome}" style="width:100%;height:auto;display:block;">
        </a>
      </div>`;

    const fechar = () => box.remove();
    box.querySelector("button").addEventListener("click", fechar);
    box.addEventListener("click", (e) => { if (e.target === box) fechar(); });
    document.addEventListener("keydown", function esc(e) {
      if (e.key === "Escape") { fechar(); document.removeEventListener("keydown", esc); }
    });

    document.body.appendChild(box);
  }, 1200);
})();
