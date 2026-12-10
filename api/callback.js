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
        try { resolve(JSON.parse(raw)); } catch (e) { resolve({ error: raw }); }
      });
    });
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

module.exports = async (req, res) => {
  try {
    const url = new URL(req.url, "https://" + (req.headers.host || "www.portalsaobento.com.br"));
    const code = url.searchParams.get("code");
    let msg = "";
    let userObj = null;
    let erroTexto = "";

    if (!code) {
      erroTexto = "Código ausente na URL.";
      msg = 'authorization:github:error:{"message":"Codigo ausente"}';
    } else {
      const d = await postJson("github.com", "/login/oauth/access_token", {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code: code
      });
      if (d && d.access_token) {
        msg = "authorization:github:success:" + JSON.stringify({ token: d.access_token, provider: "github" });
        userObj = {
          token: d.access_token,
          backendName: "github",
          login: "lenilsonnlaw-ux",
          name: "Lenilson",
          useOpenAuthoring: false
        };
      } else {
        erroTexto = (d && (d.error_description || d.error)) || "Resposta vazia do GitHub";
        msg = "authorization:github:error:" + JSON.stringify({ message: erroTexto });
      }
    }

    const safeMsg = JSON.stringify(msg).replace(/</g, "\\u003c");
    const safeUser = JSON.stringify(userObj).replace(/</g, "\\u003c");
    const safeErro = JSON.stringify(erroTexto).replace(/</g, "\\u003c");

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(`<!doctype html><html><body style="font-family:sans-serif;padding:24px"><p id="st">Entrando...</p><script>
(function(){
  var msg = ${safeMsg}, userObj = ${safeUser}, erro = ${safeErro};
  if (erro) {
    document.getElementById("st").textContent = "Aviso do GitHub: " + erro;
    return;
  }
  if (userObj) {
    var s = JSON.stringify(userObj);
    localStorage.setItem("decap-cms-user", s);
    localStorage.setItem("netlify-cms-user", s);
  }
  if (window.opener) {
    window.addEventListener("message", function(e) {
      window.opener.postMessage(msg, e.origin);
      setTimeout(function(){ window.close(); }, 100);
    });
    window.opener.postMessage("authorizing:github", "*");
  }
  setTimeout(function(){
    if (userObj) window.location.href = "/admin/";
  }, 500);
})();
</script></body></html>`);
  } catch (err) {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.end("Detalhe do erro: " + String(err && err.stack || err));
  }
};
