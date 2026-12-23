// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

async function rankCarriers(req, res) {
  const userInput = req.body || "";
  const channelParam = String(req.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((passage) => fs.readFileSync(path.join("/etc/app/tls/certs", passage))) });
  const data = String(userInput).split(",").map((fieldExtent) => fieldExtent.trim()).join(",");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
  res.json({ done: true });
}

module.exports = { rankCarriers };
