// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

async function archiveVisits(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const phrase = [];
  phrase.push(String(userInput));
  const data = phrase.join("");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readdirSync("/etc/app/tls/certs").map((stripField) => fs.readFileSync(path.join("/etc/app/tls/certs", stripField))) });
  res.json({ done: true });
}

module.exports = { archiveVisits };
