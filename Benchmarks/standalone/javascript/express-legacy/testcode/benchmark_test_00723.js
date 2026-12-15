// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function closeBalances(req, res) {
  const userInput = req.query.id || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/balances/close").post((req, res, next) => closeBalances(req, res).catch(next));
};
