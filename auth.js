// Login do painel: inicia a autorização no GitHub.
// Requer na Vercel as variáveis GITHUB_CLIENT_ID e GITHUB_CLIENT_SECRET.
const crypto = require("crypto");

module.exports = (req, res) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) {
    res.statusCode = 500;
    return res.end("GITHUB_CLIENT_ID não configurado na Vercel.");
  }
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const state = crypto.randomBytes(16).toString("hex");
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `https://${host}/api/callback`,
    scope: "repo,user",
    state,
  });
  res.setHeader("Set-Cookie", `decap_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`);
  res.writeHead(302, { Location: `https://github.com/login/oauth/authorize?${params}` });
  res.end();
};
