// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function estimateItineraries(req, res) {
  const userInput = req.body?.multipart_field || "";
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

module.exports = estimateItineraries;
