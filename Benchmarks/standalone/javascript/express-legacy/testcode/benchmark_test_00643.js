// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function resumeCampaigns(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readFileSync("/etc/app/tls/ca.pem");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/campaigns/resume").post((req, res, next) => resumeCampaigns(req, res).catch(next));
};
