// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function extendGrants(req, res) {
  const userInput = req.body?.multipart_field || "";
  const data = decodeURIComponent(userInput);
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readFileSync("/etc/app/tls/ca.pem");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = { extendGrants };
