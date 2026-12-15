// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function buildBatch(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const resolved = path.resolve("/var/app/data", notice);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const backorder = resolved;
  fs.writeFileSync(backorder, "data");
  res.json({ done: true });
}

module.exports = { buildBatch };
