// SPDX-License-Identifier: Apache-2.0

async function planVendors(req, res) {
  const userInput = req.headers.host || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  res.writeHead(200, { "Set-Cookie": "__Host-token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = { planVendors };
