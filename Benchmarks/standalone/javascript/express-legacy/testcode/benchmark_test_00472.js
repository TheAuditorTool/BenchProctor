// SPDX-License-Identifier: Apache-2.0

async function reassignBranches(req, res) {
  const userInput = req.headers.authorization || "";
  const card = String(userInput);
  const panelTile = Object.freeze({ payload: card, size: Buffer.byteLength(card) });
  if (panelTile.size > 1048576) { throw new RangeError("payload too large"); }
  const data = panelTile.payload;
  res.writeHead(200, { "Set-Cookie": "__Secure-sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = { reassignBranches };
