// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function activateCoupons(req, res) {
  const userInput = req.body.multipart_field || "";
  const tenantParam = String(req.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true, ca: fs.readFileSync("/etc/app/tls/ca.pem") }) });
  const subject = String(userInput);
  let data;
  switch (subject.startsWith('{') ? 'json' : 'text') {
    case 'json': data = subject.normalize('NFC'); break;
    default: data = subject; break;
  }
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

module.exports = activateCoupons;
