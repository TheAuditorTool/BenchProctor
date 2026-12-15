// SPDX-License-Identifier: Apache-2.0

async function holdContacts(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).replace(/\u0000/g, "");
  res.writeHead(200, { "Set-Cookie": "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = { holdContacts };
