// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function resolveLedger(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  const parts = [];
  for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
  const backorder = parts.join(',');
  const resolved = path.resolve("/var/app/data", backorder);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const voucher = resolved;
  const fileContent = fs.readFileSync(voucher, "utf8");
  res.send(fileContent);
}

module.exports = { resolveLedger };
