"use strict";
// Mapa de mídia do Portal São Bento.
// O site procura primeiro o arquivo local em /midia/<nome>; se não existir, carrega do site anterior.
const MIDIA = {
  mosaico: "c9b23f5f-1d92-48ec-9b25-aa79dac513e3-mosaico-portal-sao-bento.jpg",
  airi: "bdea64a1-79bd-421b-a1a1-79eefdf9b38c-airi-pereira-sao-bento.jpg",
  tortasCuscuz: "9e136acb-ef4b-48b9-9268-bd1a4b556a18-tortas-da-vovo-bolo-cuscuz.jpg",
  tortasChocolate: "e5f5c167-6da9-4712-8052-1ee744217e9d-tortas-da-vovo-bolo-chocolate.jpg",
  casaDasCarnes: "34dcf917-e3d5-4a2b-956c-348d46521323-casa-das-carnes-original.jpg",
  molineteFachada: "b425bdb1-b769-4082-9e41-3ab807b9c9b9-pousada-molinete-fachada.jpg",
  jaMoveis: "8640123f-f54e-40bd-8e48-3531d89c26ae-ja-moveis-fachada.jpg",
  mercadinho: "2c81a7ba-9896-4870-a2a9-f1a280bff3ee-mercadinho-do-bento.jpg",
  academia: "d4f87a1e-7509-40bc-bd76-bac3b36516db-academia-1000-voltz.jpg",
  cozinha: "c7204963-e02e-443d-8c3b-1f8408399543-maragogi-em-sua-cozinha.png",
  letsGoBuggy: "ca1a544b-2b4f-43f9-9f68-a51346af6b03-lets-go-buggy.jpg",
  marcos: "769f1770-66d0-454e-b1f5-4f754b8ce999-marcos-pizzaria.jpg",
  central: "32e551f4-85da-481a-9289-e8f0dba189ca-central.jpg",
  mano: "0ecb0055-4ab9-4dab-983e-744d16d893fe-mano.jpg",
  grand: "15cef393-60d2-4a1f-9a0a-fc09f65914eb-grand.jpg",
  refrigeracao: "be2e3083-f95b-474a-8be4-a04e08a249c9-refrigeracao.jpg",
  murilo: "058197ce-cddd-4bb5-889e-501981b1492b-murilo.jpg",
  cocoVerde: "272dc138-e6c7-49a4-b8b9-8d3353733e89-coco-verde-sao-bento.jpg",
  imperio: "fa85d9fa-2d90-4ac5-aacf-2f7f2698cd3d-imperio-do-mariscco.jpg",
  heisa: "a2d1eb3c-4123-4520-9b28-92131f174ace-heisa-passeios.jpg",
  molineteTv: "e6130aae-53a9-42ab-8c3f-049424ed1984-pousada-molinete-quarto-tv.jpg",
  molineteCasal: "6d5a08ed-7670-441b-8bbb-024e0a5f4eb6-pousada-molinete-quarto-casal.jpg",
  molineteSolteiro: "2b4f2986-ad50-4b15-953e-052a34f12caa-pousada-molinete-quarto-solteiro.jpg",
  casaAluguel: "b327346d-a93f-4b04-a829-456bff79e00b-casa-aluguel-sao-bento.jpg",
  midiaInstitucional: "bfa25c05-2596-441f-83ec-9a29eca150f7-portal-sao-bento-midia-institucional.png"
};
const MIDIA_REMOTO = "https://portalsaobento.floot.app/_cdn/static/";
const midiaUrl = key => "midia/" + MIDIA[key];

// Foto aceita em notícias e parceiros: endereço https ou arquivo enviado para a pasta midia/.
const fotoValida = u => typeof u === "string" && (/^https:\/\/[^\s"'<>]+$/.test(u) || /^midia\/[\w\-\/]+\.(jpe?g|png|webp)$/i.test(u));

// <img> a partir de uma chave do MIDIA ou de um caminho válido, com fallback automático para o site anterior.
function img(key, alt, cls) {
  const resto = ' alt="' + String(alt || "").replace(/"/g, "&quot;") + '"' + (cls ? ' class="' + cls + '"' : "") + ' loading="lazy">';
  const name = MIDIA[key];
  if (!name) return fotoValida(key) ? '<img src="' + key + '"' + resto : "";
  return '<img src="midia/' + name + '" data-m="' + name + '"' + resto;
}
document.addEventListener("error", e => {
  const t = e.target;
  if (!t || !t.dataset || !t.dataset.m || t.dataset.f) return;
  t.dataset.f = "1";
  const url = MIDIA_REMOTO + encodeURIComponent(t.dataset.m);
  if (t.tagName.toLowerCase() === "image") t.setAttribute("href", url); else t.src = url;
}, true);


