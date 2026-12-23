// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");
const path = require("path");
const zod = require("zod");

async function pinPayouts(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tenantParam = String(req.query.tenant ?? "main");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(tenantParam) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  const cell = String(userInput);
  const fragmentLeaf = [];
  let slot = 0;
  while (slot < cell.length) { fragmentLeaf.push(cell.slice(slot, slot + 4096)); slot += 4096; }
  const data = fragmentLeaf.join('');
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((paragraph) => fs.readFileSync(path.join("/etc/app/tls/certs", paragraph)));
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = { pinPayouts };
