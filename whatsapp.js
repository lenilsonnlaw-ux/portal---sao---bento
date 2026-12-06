"use strict";
// Botão flutuante do grupo de notícias do Portal São Bento no WhatsApp.
// Reaparece a cada troca de página. O "×" esconde só até a próxima página.
(function () {
  // Link de convite do grupo. Sem ele, abre conversa com o número do portal.
  const GRUPO = "https://chat.whatsapp.com/FFzju7ds8kCFOJ6P2i1Hw5";
  const NUMERO = "5582988945349";
  const MENSAGEM = "Olá! Quero entrar no grupo de notícias do Portal São Bento.";
  const href = GRUPO || ("https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(MENSAGEM));

  const css = `
  .psb-wa{position:fixed;right:18px;bottom:18px;z-index:9999;display:flex;align-items:center;gap:10px;font-family:"Plus Jakarta Sans","Public Sans",system-ui,sans-serif;opacity:0;transform:translateY(24px) scale(.96);pointer-events:none;transition:opacity .35s ease,transform .35s cubic-bezier(.2,.8,.2,1)}
  .psb-wa.on{opacity:1;transform:none;pointer-events:auto}
  .psb-wa-link{display:flex;align-items:center;gap:10px;text-decoration:none}
  .psb-wa-label{background:#fff;color:#0F172A;border:1px solid #d6e3f0;border-radius:999px;padding:10px 16px;font-size:14px;font-weight:700;line-height:1.2;box-shadow:0 8px 24px rgba(15,23,42,.12);white-space:nowrap}
  .psb-wa-label small{display:block;font-size:11.5px;font-weight:500;color:#5d7189;margin-top:2px}
  .psb-wa-btn{position:relative;width:60px;height:60px;border-radius:50%;background:#25D366;display:grid;place-items:center;box-shadow:0 10px 28px rgba(37,211,102,.45);flex:none;transition:transform .2s ease}
  .psb-wa-link:hover .psb-wa-btn{transform:scale(1.06)}
  .psb-wa-btn svg{width:32px;height:32px;fill:#fff}
  .psb-wa-btn:before{content:"";position:absolute;inset:0;border-radius:50%;background:#25D366;opacity:.35;animation:psbPulse 2.4s ease-out infinite;z-index:-1}
  @keyframes psbPulse{0%{transform:scale(1);opacity:.35}100%{transform:scale(1.6);opacity:0}}
  .psb-wa-x{position:absolute;top:-10px;right:-6px;width:26px;height:26px;border-radius:50%;border:2px solid #fff;background:#0F172A;color:#fff;font-size:16px;line-height:1;display:grid;place-items:center;cursor:pointer;padding:0;box-shadow:0 4px 10px rgba(15,23,42,.25)}
  .psb-wa-x:hover{background:#1E3A8A}
  .psb-wa-x:focus-visible{outline:3px solid #3B82F6;outline-offset:2px}
  @media (max-width:640px){.psb-wa{right:14px;bottom:14px}.psb-wa-label{display:none}.psb-wa-btn{width:56px;height:56px}}
  @media (prefers-reduced-motion:reduce){.psb-wa{transition:none}.psb-wa-btn:before{animation:none}}`;

  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const box = document.createElement("div");
  box.className = "psb-wa";
  box.innerHTML =
    '<a class="psb-wa-link" href="' + href + '" target="_blank" rel="noreferrer" aria-label="Entrar no grupo de notícias do Portal São Bento no WhatsApp. Grupo fechado: só o Portal envia mensagens">' +
      '<span class="psb-wa-label">Receba as notícias no WhatsApp<small>Grupo fechado: só o Portal envia mensagens</small></span>' +
      '<span class="psb-wa-btn"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.66c-2.02 0-3.99-.54-5.71-1.57l-.41-.24-3.96 1.04 1.06-3.86-.27-.4A10.62 10.62 0 0 1 5.38 16c0-5.88 4.78-10.66 10.66-10.66 5.87 0 10.63 4.78 10.63 10.66 0 5.88-4.76 10.66-10.63 10.66Zm5.84-7.98c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.45 4.81.76.33 1.35.52 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z"/></svg></span>' +
    '</a>' +
    '<button type="button" class="psb-wa-x" aria-label="Fechar o botão do WhatsApp nesta página">×</button>';

  // Mostra o botão com animação de entrada (a cada página nova).
  let timer;
  const mostrar = () => {
    clearTimeout(timer);
    box.classList.remove("on");
    timer = setTimeout(() => box.classList.add("on"), 600);
  };
  const esconder = () => { clearTimeout(timer); box.classList.remove("on"); };

  box.querySelector(".psb-wa-x").addEventListener("click", esconder);

  // Troca de seção dentro do portal (#noticias, #turismo...) e volta pelo histórico.
  let ultima = location.pathname + location.hash.split("?")[0];
  addEventListener("hashchange", () => {
    const atual = location.pathname + location.hash.split("?")[0];
    if (atual !== ultima) { ultima = atual; mostrar(); }
  });
  addEventListener("pageshow", mostrar);

  const add = () => { document.body.appendChild(box); mostrar(); };
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();

