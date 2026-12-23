// SPDX-License-Identifier: Apache-2.0

async function finalizePartners(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const summary = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = summary.value;
  res.writeHead(200, { "Set-Cookie": "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = finalizePartners;
