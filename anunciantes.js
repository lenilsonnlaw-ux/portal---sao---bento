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
    preencher: true, // imagem ocupa todo o espaço do card
    nome: "Frigorífico Central da Carne", tag: "Frigorífico", categoria: "Comércio", plano: "B",
    img: "central",
    chamada: "Carnes bovinas, suínas e aves",
    desc: "Carnes bovinas, suínas e aves. Org. Robson Malaquias.",
    whatsapp: ["(82) 99309-6432"],
    endereco: "Rod. AL 101 Norte, s/n • São Bento • Maragogi/AL",
    busca: "frigorífico açougue carnes"
  },
  mano: {
    preencher: true, // imagem ocupa todo o espaço do card
    nome: "Restaurante do Mano", tag: "Gastronomia", categoria: "Gastronomia", plano: "B",
    img: "mano",
    chamada: "Frutos do mar • Desde 1970",
    whatsapp: ["(82) 99391-5683"],
    endereco: "São Bento • Maragogi/AL",
    busca: "restaurante frutos do mar peixe"
  },
  carnes: {
    preencher: true, // imagem ocupa todo o espaço do card
    nome: "Casa das Carnes", tag: "Açougue", categoria: "Comércio", plano: "D",
    img: "casaDasCarnes", rot: true,
    chamada: "Do nosso açougue direto pra sua mesa!",
    whatsapp: ["(82) 97400-7895"], instagram: ["casadascarnessb"],
    endereco: "Rua da pista, São Bento • Em frente ao Mercadinho do Bento",
    busca: "açougue carnes"
  },
  grand: {
    preencher: true, // imagem ocupa todo o espaço do card
    nome: "Grand Mármore", tag: "Marmoraria", categoria: "Comércio", plano: "D",
    img: "grand",
    chamada: "Pias • Balcões • Pisos • Soleiras • Escadas • Banheiros • Revestimentos",
    whatsapp: ["(81) 98923-1432", "(81) 98657-4652"], instagram: ["grandmarmore"],
    endereco: "São Bento – Maragogi/AL",
    busca: "mármores granitos construção"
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
  buggy: {
    nome: "Let's Go Buggy", tag: "Passeios", categoria: "Passeios", plano: "E",
    img: "letsGoBuggy", galeria: ["murilo"],
    chamada: "Passeios e experiências pela região",
    desc: "Passeio de buggy com Murilo. Aceita cartões Elo, Hipercard, Mastercard e Visa.",
    whatsapp: ["(82) 98207-1744", "(82) 98774-0230"], instagram: ["Lets_gobuggy", "Muryllodetorres"],
    busca: "passeio turismo buggy litoral murilo"
  },
  academia: {
    nome: "Academia 1000 Voltz", tag: "Bem-estar", categoria: "Serviços", plano: "E",
    img: "academia",
    chamada: "Saúde, movimento e qualidade de vida",
    busca: "academia musculação saúde"
  },
  cozinha: {
    nome: "Maragogi em Sua Cozinha", tag: "Gastronomia", categoria: "Gastronomia", plano: "E",
    img: "cozinha",
    chamada: "Café da manhã, almoço e jantar na hospedagem",
    desc: "Café da manhã, almoço e jantar sem preocupação durante as férias, com refeições na hospedagem.",
    busca: "café da manhã almoço jantar refeições cozinha"
  },
  refrigeracao: {
    nome: "Refrigeração", tag: "Assistência técnica", categoria: "Serviços", plano: "E",
    img: "refrigeracao",
    chamada: "Seu eletro em boas mãos!",
    desc: "Conserto de máquinas de lavar, geladeiras, freezers, micro-ondas e fogões. Reforma de geladeiras e aplicação de película.",
    busca: "conserto manutenção eletrodomésticos geladeira"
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

