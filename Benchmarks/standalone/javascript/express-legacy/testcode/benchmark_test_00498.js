// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");

async function reserveAddresses(req, res) {
  const userInput = req.query.id || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readdirSync("/etc/app/tls/certs").map((name) => fs.readFileSync(path.join("/etc/app/tls/certs", name))) }) });
  res.json({ done: true });
}

module.exports = { reserveAddresses };
