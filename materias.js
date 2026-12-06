"use strict";
// As três matérias migradas do site anterior (texto original, sem alterações).
// Novas notícias entram por noticias.json, usando a Área da equipe.
const MATERIAS = [
{
  id: "noticia-apresentacao",
  data: "14 dez 2026",
  categoria: "Comunidade",
  titulo: "São Bento ganha um portal dedicado à sua gente e às suas belezas",
  resumo: "Conheça a proposta do novo veículo de informação, turismo e negócios da região.",
  foto: "mosaico",
  alt: "Mosaico de São Bento, em Maragogi",
  kicker: "APRESENTAÇÃO • PORTAL SÃO BENTO",
  manchete: "São Bento ganha um portal exclusivo para valorizar o turismo, a cultura, a comunidade e os negócios locais",
  linhaFina: "Uma nova vitrine digital para quem deseja conhecer, visitar, investir e fazer parte de uma das regiões mais bonitas do litoral de Maragogi.",
  assinatura: "Por <strong>Lenilson Silva</strong> • Jornalista • DRT-SE 2321",
  midia: () => '<figure class="art-fig">' + img("mosaico", "Mosaico de São Bento: fachada de um empreendimento, rua do povoado, embarcação no mar, hospedagens na orla e coqueiral à beira da praia") + '<figcaption>São Bento, em diferentes paisagens e momentos da vida local. Fotos: acervo enviado ao Portal São Bento.</figcaption></figure>',
  corpo: `<p class="lead">São Bento passa a contar com um espaço digital dedicado à sua gente, às belezas naturais, à história, ao turismo e às atividades econômicas que movimentam o povoado.</p>
<p>O Portal São Bento foi criado para aproximar moradores, turistas, comerciantes, empreendedores e visitantes. Em um só lugar, o público poderá encontrar informações, notícias, serviços e oportunidades relacionadas à região, com navegação simples, apresentação interativa e acesso facilitado pelo celular.</p>
<p>As matérias jornalísticas e os conteúdos editoriais serão produzidos sob a responsabilidade do jornalista <strong>Lenilson Silva, DRT-SE 2321</strong>, fundador e idealizador do projeto. A proposta é desenvolver um espaço de informação, divulgação e valorização de São Bento, dando visibilidade às histórias, iniciativas e pessoas que fazem parte da comunidade.</p>
<h3>Um lugar para conhecer, visitar e viver</h3>
<p>O portal nasce com uma proposta abrangente: mostrar São Bento em suas diversas dimensões. O visitante encontrará conteúdos sobre hotéis, pousadas e outras formas de hospedagem; passeios de jangada, piscinas naturais e praias; gastronomia, história, cultura e personalidades que ajudam a construir a identidade local.</p>
<p>Também haverá espaço para divulgação de imóveis disponíveis para venda, aluguel e temporada, além de um guia comercial com estabelecimentos, prestadores de serviços, profissionais liberais e empresas que integram a economia da região.</p>
<h3>Uma janela aberta para o cotidiano da comunidade</h3>
<p>Mais do que um guia turístico, o Portal São Bento pretende acompanhar o dia a dia do povoado: registrar acontecimentos, divulgar iniciativas, contar histórias, apresentar personagens e destacar aquilo que faz de São Bento um lugar especial.</p>
<p>A culinária regional, os costumes, as tradições, as atividades econômicas e os assuntos de interesse dos moradores terão espaço permanente. O objetivo é conectar quem vive em São Bento a quem chega para conhecer, descansar, empreender ou investir.</p>
<p class="closing">São Bento tem muito a mostrar. Este portal nasce para contar essas histórias e ampliar as oportunidades de quem faz parte delas.</p>`
},
{
  id: "noticia-airi-pereira",
  data: "14 dez 2026",
  categoria: "Entrevistas",
  titulo: "De Aracaju para São Bento: conheça a trajetória de Airí Pereira",
  resumo: "A psicopedagoga fala sobre a mudança para o litoral e seus projetos na região.",
  foto: "airi",
  alt: "Airí Pereira",
  kicker: "GENTE QUE ESCOLHE SÃO BENTO",
  manchete: "De Aracaju para São Bento: Airí Pereira escolheu o litoral para viver e compartilhar seus conhecimentos",
  linhaFina: "Baiana e psicopedagoga, ela destaca as praias da região e prepara um projeto de atendimento com terapias integrativas para hotéis e pousadas",
  assinatura: "Por <strong>Lenilson Silva</strong> • Portal São Bento",
  midia: () => '<figure class="art-fig art-fig-retrato">' + img("airi", "Airí Pereira na praia de São Bento, em Maragogi") + '</figure>',
  corpo: `<p>São Bento, em Maragogi, é o lugar que Airí Pereira escolheu para iniciar uma nova etapa de sua vida. Baiana, ela deixou Aracaju, em Sergipe, e encontrou no litoral alagoano um cenário que, segundo conta, reúne algumas de suas maiores inspirações: o mar, a paisagem e a tranquilidade das praias.</p>
<p>“As praias são todas maravilhosas”, é a avaliação de Airí sobre a região. A escolha de viver em São Bento também veio acompanhada do desejo de compartilhar conhecimentos construídos nas áreas de educação e de práticas integrativas.</p>
<p>Psicopedagoga, Airí reúne experiências em educação e terapias holísticas. Entre os atendimentos que apresenta estão Reiki, Barras de Access, Tarô e massoterapia. A proposta é oferecer acolhimento e momentos de cuidado e bem-estar a moradores e visitantes.</p>
<p>Ela também vem estruturando um projeto para levar esses atendimentos a hotéis e pousadas de São Bento, aproximando os serviços de hóspedes que procuram experiências complementares durante a estadia. A iniciativa está em fase de implementação e deverá ser apresentada aos empreendimentos locais.</p>
<p>A história de Airí representa um dos encontros que dão vida ao destino: pessoas que chegam, criam vínculos com o lugar e buscam contribuir com a comunidade por meio de seus conhecimentos e iniciativas.</p>
<p class="note">Os serviços, formatos de atendimento e parcerias com meios de hospedagem deverão ser confirmados diretamente com a profissional.</p>`
},
{
  id: "noticia-tortas-da-vovo",
  data: "14 dez 2026",
  categoria: "Gastronomia",
  titulo: "Tortas da Vovó chega a São Bento com bolo de cuscuz recheado",
  resumo: "A produção local apresenta uma versão assada e recheada do cuscuz nordestino.",
  foto: "tortasCuscuz",
  alt: "Bolo de cuscuz da Tortas da Vovó",
  inteira: true,
  kicker: "GASTRONOMIA • NOVIDADE EM SÃO BENTO",
  manchete: "Tortas da Vovó chega a São Bento com uma especialidade que promete conquistar o paladar dos moradores e visitantes",
  linhaFina: "Bolo de Cuscuz recheado é o destaque da produção, com sabores variados e uma proposta diferente do tradicional cuscuz nordestino.",
  assinatura: "Por <strong>Lenilson Silva</strong> • Portal São Bento",
  midia: () => '<div class="art-gallery" aria-label="Fotos originais da Tortas da Vovó"><figure style="flex:75 1 230px">' + img("tortasCuscuz", "Bolo de cuscuz dourado, com recheio de calabresa no centro, da Tortas da Vovó") + '<figcaption>Bolo de Cuscuz recheado — uma das especialidades da casa</figcaption></figure><figure style="flex:56 1 172px">' + img("tortasChocolate", "Bolo caseiro com cobertura de chocolate da Tortas da Vovó") + '<figcaption>Bolos e tortas para diferentes momentos</figcaption></figure></div>',
  corpo: `<p class="lead">São Bento ganha mais uma opção gastronômica para quem aprecia novidades e, principalmente, os sabores da culinária nordestina. A empresa Tortas da Vovó acaba de iniciar suas atividades na região, trazendo uma especialidade que merece atenção: o Bolo de Cuscuz recheado.</p>
<p>Embora o cuscuz recheado já seja conhecido e comercializado em algumas lanchonetes e restaurantes, a proposta da Tortas da Vovó é diferente. Não se trata simplesmente do tradicional cuscuz servido com recheio. A especialidade da casa é preparada em formato de bolo, assado e com uma estrutura própria, recebendo diferentes combinações de ingredientes.</p>
<p>Entre as opções de recheio estão calabresa, atum, carne do sol, queijo com carne moída, entre outras variedades que tornam o produto uma alternativa interessante para quem deseja experimentar algo diferente.</p>
<p>A proposta une uma das tradições mais conhecidas da mesa nordestina a uma apresentação diferenciada, transformando o cuscuz em uma opção gastronômica que pode agradar tanto aos moradores quanto aos visitantes de São Bento.</p>
<p>Além do Bolo de Cuscuz, a Tortas da Vovó também trabalha com tortas e bolos, ampliando as opções para quem procura sabor e praticidade.</p>
<h3>Uma novidade para experimentar em São Bento</h3>
<p>Se você ainda não conhece o Bolo de Cuscuz recheado, esta pode ser uma boa oportunidade para experimentar essa especialidade.</p>
<p>Os pedidos podem ser realizados pelo Instagram <a href="https://www.instagram.com/tortasebolodavovo/" target="_blank" rel="noreferrer">@tortasebolodavovo</a> ou pelo WhatsApp <a href="https://wa.me/5579996595058" target="_blank" rel="noreferrer">(79) 99659-5058</a>.</p>
<p class="closing">O Portal São Bento dá as boas-vindas à Tortas da Vovó e destaca a chegada de mais um empreendimento que passa a integrar o comércio e a gastronomia local.</p>`
}
];

