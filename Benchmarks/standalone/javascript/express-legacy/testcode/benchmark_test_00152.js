// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function listTeams(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const regionParam = String(req.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const block = [];
  const resolveTile = (itemSheet) => { block.push(itemSheet); };
  String(userInput).split("\n").forEach(resolveTile);
  const data = block.join("\n");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

module.exports = { listTeams };
