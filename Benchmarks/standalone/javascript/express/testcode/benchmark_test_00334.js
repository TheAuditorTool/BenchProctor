// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function tallyArticles(req, res) {
  const userInput = req.body?.variables?.input || "";
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  res.json({ done: true });
}

module.exports = { tallyArticles };
