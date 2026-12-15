// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function lockTickets(req, res) {
  const userInput = req.query.id || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = { lockTickets };
