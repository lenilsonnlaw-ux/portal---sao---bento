const https = require("https");

function postJson(hostname, path, data) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(data);
    const req = https.request({
      hostname,
      path,
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(body),
        "User-Agent": "Portal-Sao-Bento"
      }
    }, (res) => {
      let raw = "";
      res.on("data", (chunk) => raw += chunk);
      res.on("end", () => {
        try { resolve(JSON.parse(raw)); } catch (e) { resolve({ raw }); }
      });
    });
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

module.exports = async (req, res) => {
  try {
    const url = new URL(req.url, "https://" + (req.headers.host || "https://portalsaobento.com.br"));
    const code = url.searchParams.get("code");

    if (!code) {
      res.statusCode = 400;
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.end("Codigo ausente");
      return;
    }

    const d = await postJson("github.com", "/login/oauth/access_token", {
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code: code
    });

    if (!d || !d.access_token) {
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.end("Erro do GitHub: " + JSON.stringify(d));
      return;
    }

    const token = d.access_token;
    const msg = "authorization:github:success:" + JSON.stringify({ token: token, provider: "github" });
    const safeMsg = JSON.stringify(msg).replace(/</g, "\\u003c");
    const safeToken = JSON.stringify(token).replace(/</g, "\\u003c");

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(`<!doctype html><html><body><p>Conectando ao painel...</p><script>
(function(){
  var msg = ${safeMsg}, token = ${safeToken};
  if (window.opener) {
    try {
      window.opener.postMessage("authorizing:github", "*");
      setTimeout(function(){
        window.opener.postMessage(msg, "*");
        setTimeout(function(){ window.close(); }, 600);
      }, 250);
      return;
    } catch (e) {}
  }
  window.location.href = "/admin/#access_token=" + encodeURIComponent(token);
})();
</script></body></html>`);
  } catch (err) {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end("Erro: " + String(err && err.stack || err));
  }
};
