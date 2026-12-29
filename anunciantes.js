"use strict";
// Cadastro dos anunciantes do Portal São Bento.
// Preencha só o que o anunciante indicar: whatsapp, instagram, site e endereço são opcionais.
// Cada anunciante ganha uma página de perfil: portal.html#anunciante/<chave>
//
// preencher: true faz a imagem ocupar todo o espaço do card (sem faixas vazias).
//
// plano (tamanho do card na Vitrine Comercial):
//   "B" Card premium       900 × 600 px • 2 por linha
//   "D" Card intermediário 450 × 300 px • 4 por linha
//   "E" Card compacto      225 × 150 px • 6 por linha
// Os formatos A (banner principal) e C (faixa secundária) são os banners rotativos.
const ANUNCIANTES = {
  molinete: {
    preencher: true, // imagem ocupa todo o espaço do card
    nome: "Pousada Molinete", tag: "Hospedagem", categoria: "Hospedagem", plano: "B",
    img: "molineteFachada", galeria: ["molineteTv", "molineteCasal", "molineteSolteiro"],
    chamada: "Hospedagem em São Bento • Maragogi",
    desc: "Ambientes simples e organizados para descansar durante a estadia em São Bento.",
    busca: "pousada hotel hospedagem quartos reserva"
  },
  central: {
    preencher: true,
    nome: "Luz da Manhã Passeios", tag: "Passeios", categoria: "Passeios", plano: "A",
    img: "assets/uploads/file_0000000085c4820ebcbe27fc3afd644a.png",
    chamada: "Croas de São Bento • Maragogi",
    desc: "Passeios marítimos e piscinas naturais nas Croas de São Bento.",
    whatsapp: ["(82) 98894-5349"],
    endereco: "São Bento • Maragogi/AL",
    busca: "passeios barco croas sao bento maragogi"
  },
  mano: {
    preencher: true,
    nome: "Restaurante do Mano", tag: "Gastronomia", categoria: "Gastronomia", plano: "A",
    img: "assets/uploads/file_00000000df44820eb332609e811c8946.png",
    chamada: "Frutos do mar • Desde 1970",
    whatsapp: ["(82) 99391-5683"],
    endereco: "São Bento • Maragogi/AL",
    busca: "restaurante frutos do mar peixe"
  },
  carnes: {
    preencher: true,
    nome: "Casa das Carnes", tag: "Açougue & Conveniência", categoria: "Comércio", plano: "A",
    img: "casaDasCarnes",
    chamada: "Cortes selecionados • São Bento • Maragogi/AL",
    whatsapp: ["(82) 99123-4567"],
    endereco: "São Bento • Maragogi/AL",
    busca: "casa das carnes acougue churrasco"
  },
  cozinha: {
    preencher: true,
    nome: "Maragogi em sua Cozinha", tag: "Gastronomia", categoria: "Gastronomia", plano: "A",
    img: "assets/uploads/file_00000000c408820e97d071a5b7fcda5b.png",
    chamada: "Sua refeição em sua hospedagem",
    desc: "Café da manhã, almoço e jantar preparados especialmente para você.",
    whatsapp: ["(82) 98894-5349"],
    endereco: "São Bento • Maragogi/AL",
    busca: "cafe da manha almoco jantar refeicao hospedagem"
  },
  pfrefrigeracao: {
    preencher: true,
    nome: "PF Pai Filho Refrigeração",
    tag: "Refrigeração",
    categoria: "Serviços",
    plano: "B",
    img: "assets/uploads/IMG-20261229-WA0022.jpg",
    chamada: "Instalação, manutenção, limpeza e recarga de gás",
    desc: "Tudo para seu ar-condicionado em residências, comércios e empresas.",
    whatsapp: ["(82) 98168-5519"],
    endereco: "São Bento · Maragogi/AL",
    busca: "pf pai filho refrigeracao ar condicionado instalacao manutencao limpeza gas"
  },
 ja: {
    nome: "JA Móveis", tag: "Comércio local", categoria: "Comércio", plano: "D",
    img: "jaMoveis",
    chamada: "Móveis para sua casa",
    whatsapp: ["(82) 99809-7128"], instagram: ["jam_oveis"],
    busca: "móveis eletrodomésticos"
  },
  mercadinho: {
    nome: "Mercadinho do Bento", tag: "Mercado", categoria: "Comércio", plano: "D",
    img: "mercadinho",
    chamada: "Conveniência para o dia a dia",
    whatsapp: ["(82) 98814-3930"],
    busca: "mercado mercearia"
  },
  marcos: {
    nome: "Marcos Pizzaria", tag: "Gastronomia", categoria: "Gastronomia", plano: "E",
    img: "marcos",
    chamada: "Pizza e delivery",
    whatsapp: ["(82) 98201-8816"],
    busca: "pizza delivery restaurante"
   },
academia:{
  nome: "Passeio de Buggy", tag: "Passeios", categoria: "Passeios", plano: "D",
    img: "assets/uploads/file_0000000089cc820e86583ee9aa622a51.png",
    chamada: "Praias paradisíacas, piscinas naturais e mirantes",
    desc: "Conheça as belezas de Maragogi e região com mais aventura, conforto e segurança.",
    whatsapp: ["(82) 98894-5349"],
    busca: "passeio turismo buggy litoral maragogi"
  },
  refrigeracao: {
    nome: "Anuncie Aqui • Portal São Bento", tag: "Comércio local",
    categoria: "Comércio", plano: "D",
    img: "assets/uploads/file_000000003a6c820ea5455e38b12ee173.png",
    chamada: "Mais visibilidade para o seu negócio em Maragogi",
    desc: "Divulgue sua empresa nas seções de Hospedagem, Gastronomia, Passeios, Imóveis e Serviços.",
    whatsapp: ["(82) 98894-5349"],
    busca: "anuncie publicidade portal sao bento maragogi"
  },
entregas: {
    nome: "Entregas", tag: "Gás e água", categoria: "Serviços", plano: "E",
    arte: "Distribuidora gás e água • Ligou, Chegou.",
    chamada: "Distribuição de gás e água em São Bento – Maragogi.",
    desc: "Distribuição de gás e água em São Bento – Maragogi. Aceita cartões Visa, Mastercard e Hipercard.",
    busca: "gás água distribuidora entrega"
  }
};

// Link de WhatsApp com mensagem que identifica o portal como origem do contato.
function waLink(numero, nome) {
  let d = String(numero).replace(/\D/g, "");
  if (!d.startsWith("55")) d = "55" + d;
  return "https://wa.me/" + d + "?text=" + encodeURIComponent("Olá! Vi o anúncio de " + nome + " no Portal São Bento.");
}

// Cópia do cadastro acima, antes de aplicar o CRM (usada nos exemplos da página Anuncie e na Área da equipe).
const ANUNCIANTES_BASE = JSON.parse(JSON.stringify(ANUNCIANTES));

// ---------- CRM: parceiros.json ----------
// Cada registro do parceiros.json cria um anunciante novo ou atualiza um do cadastro acima (mesmo "id").
// Só aparece no portal com status "ativo" e vencimento vazio ou ainda não passado.
// Plano A entra no banner principal, C na faixa secundária, B/D/E na Vitrine Comercial.
const hojeISO = () => new Date().toLocaleDateString("sv-SE", {timeZone: "America/Maceio"});
const parceiroAtivo = p => p.status === "ativo" && (!p.vencimento || p.vencimento >= hojeISO());
const listaTexto = v => Array.isArray(v) ? v.map(s => String(s).trim()).filter(Boolean) : String(v || "").split(/[\n,;]/).map(s => s.trim()).filter(Boolean);
function aplicarParceiros(lista) {
  for (const p of lista) {
    if (!p || typeof p.id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.id) || !p.nome) continue;
    if (!parceiroAtivo(p)) { delete ANUNCIANTES[p.id]; continue; }
    const b = ANUNCIANTES_BASE[p.id] || {};
    const novaFoto = fotoValida(p.imagem) ? p.imagem : "";
    ANUNCIANTES[p.id] = {
      ...b,
      nome: String(p.nome),
      tag: p.tag || p.categoria || b.tag || "Parceiro",
      categoria: p.categoria || b.categoria || "Serviços",
      plano: /^[A-E]$/.test(p.plano) ? p.plano : (b.plano || "E"),
      chamada: p.chamada ?? b.chamada ?? "",
      desc: p.desc ?? b.desc ?? "",
      whatsapp: p.whatsapp !== undefined ? listaTexto(p.whatsapp) : b.whatsapp,
      instagram: p.instagram !== undefined ? listaTexto(p.instagram).map(s => s.replace(/^@/, "")) : b.instagram,
      site: /^https:\/\//.test(p.site || "") ? p.site : (p.site === "" ? "" : b.site),
      endereco: p.endereco ?? b.endereco ?? "",
      img: novaFoto || b.img,
      rot: novaFoto ? false : b.rot,
      preencher: p.preencher ?? b.preencher,
      busca: [b.busca, p.tag, p.categoria].filter(Boolean).join(" ")
    };
  }
}
function carregarParceiros() {
  return fetch("parceiros.json", {cache: "no-store"})
    .then(r => r.ok ? r.json() : [])
    .then(d => { if (Array.isArray(d)) aplicarParceiros(d); })
    .catch(() => {});
}

