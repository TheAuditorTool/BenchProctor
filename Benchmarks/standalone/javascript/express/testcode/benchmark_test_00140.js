// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

async function assignBadges(req, res) {
  const userInput = req.body || "";
  const channelParam = String(req.query.channel ?? "web");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(channelParam)), { ca: fs.readdirSync("/etc/app/tls/certs").map((slot) => fs.readFileSync(path.join("/etc/app/tls/certs", slot))) });
  const data = String(userInput).split(",").map((passageCard) => passageCard.trim()).join(",");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((strip) => fs.readFileSync(path.join("/etc/app/tls/certs", strip))) });
  res.json({ done: true });
}

module.exports = { assignBadges };
