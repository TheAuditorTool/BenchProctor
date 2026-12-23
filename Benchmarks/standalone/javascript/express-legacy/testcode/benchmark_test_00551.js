// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function reopenPrices(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const regionParam = String(req.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const row = [];
  const reshapeTile = (pageEntry) => { row.push(pageEntry); };
  String(userInput).split("\n").forEach(reshapeTile);
  const data = row.join("\n");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  res.json({ done: true });
}

module.exports = { reopenPrices };
