const DOMINIO = "portalsaobento.com.br";
const PERMITIDOS = [
  "https://" + DOMINIO,
  "https://www." + DOMINIO,
  "https://vercel.app",
  "https://vercel.app"
];

module.exports = async (req, res) => {
  try {
    const host = req.headers.host || ("www." + DOMINIO);
    const url = new URL(req.url, "https://" + host);
    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state");
    const cookieHeader = req.headers.cookie || "";
    const cookieMatch = cookieHeader.match(/(?:^|;\s*)decap_state=([^;]+)/);
    const erro = (m) => `authorization:github:error:${JSON.stringify({ message: m })}`;
    let msg = "";

    if (!code) {
      msg = erro("Código de autorização ausente.");
    } else if (cookieMatch && state && cookieMatch[1] !== state) {
      msg = erro("Falha na verificação de segurança (state). Tente novamente.");
    } else {
      const ghTokenUrl = "https://github.com" + "/login/oauth/access_token";
      const r = await fetch(ghTokenUrl, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          client_id: process.env.GITHUB_CLIENT_ID,
          client_secret: process.env.GITHUB_CLIENT_SECRET,
          code
        })
      });
      const d = await r.json();
      msg = d.access_token
        ? `authorization:github:success:${JSON.stringify({ token: d.access_token, provider: "github" })}`
        : erro(d.error_description || d.error || "O GitHub recusou o login.");
    }

    const js = (s) => JSON.stringify(s).replace(/</g, "\\u003c");
    const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Login</title></head><body>
<p>Concluindo login...</p>
<script>
(function () {
  var permitidos = ${js(PERMITIDOS)}, msg = ${js(msg)};
  if (window.opener) {
    window.addEventListener("message", function (e) {
      if (permitidos.indexOf(e.origin) === -1) return;
      window.opener.postMessage(msg, e.origin);
      setTimeout(function () { window.close(); }, 100);
    });
    window.opener.postMessage("authorizing:github", "*");
  }
  setTimeout(function () {
    if (msg.indexOf(":success:") !== -1) {
      var dados = JSON.parse(msg.split(":success:")[1]);
      localStorage.setItem("decap-cms-user", JSON.stringify({ token: dados.token, backendName: "github" }));
      localStorage.setItem("netlify-cms-user", JSON.stringify({ token: dados.token, backendName: "github" }));
      window.location.href = "/admin/";
    }
  }, 800);
})();
</script></body></html>`;

    res.statusCode = 200;
    res.setHeader("Set-Cookie", "decap_state=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax");
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(html);
  } catch (err) {
    res.statusCode = 500;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end("Erro interno no callback: " + (err && err.message ? err.message : String(err)));
  }
};
