// Login do painel: recebe o retorno do GitHub e entrega o acesso ao /admin.
// Endereços autorizados a receber o login (inclua outro domínio aqui se mudar):
const PERMITIDOS = ["https://portalsaobento.com.br", "https://www.portalsaobento.com.br"];

module.exports = async (req, res) => {
  const url = new URL(req.url, `https://${req.headers.host}`);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = (req.headers.cookie || "").match(/(?:^|;\s*)decap_state=([a-f0-9]+)/);
  const erro = m => "authorization:github:error:" + JSON.stringify({ message: m });
  let msg;

  if (!code || !cookie || cookie[1] !== state) {
    msg = erro("Falha na verificação de segurança. Feche esta janela e tente entrar de novo.");
  } else {
    try {
      const r = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          client_id: process.env.GITHUB_CLIENT_ID,
          client_secret: process.env.GITHUB_CLIENT_SECRET,
          code,
        }),
      });
      const d = await r.json();
      msg = d.access_token
        ? "authorization:github:success:" + JSON.stringify({ token: d.access_token, provider: "github" })
        : erro(d.error_description || "O GitHub recusou o login.");
    } catch {
      msg = erro("Não foi possível falar com o GitHub. Tente de novo.");
    }
  }

  const js = s => JSON.stringify(s).replace(/</g, "\\u003c");
  res.setHeader("Set-Cookie", "decap_state=; Path=/api; Max-Age=0; HttpOnly; Secure; SameSite=Lax");
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(`<!doctype html><html lang="pt-BR"><body style="font-family:sans-serif;padding:24px">
<p>Concluindo login…</p>
<script>
(function () {
  var permitidos = ${js(PERMITIDOS)}, msg = ${js(msg)};
  window.addEventListener("message", function (e) {
    if (permitidos.indexOf(e.origin) === -1) return;
    window.opener.postMessage(msg, e.origin);
    setTimeout(function () { window.close(); }, 300);
  });
  if (window.opener) window.opener.postMessage("authorizing:github", "*");
})();
</script></body></html>`);
};
