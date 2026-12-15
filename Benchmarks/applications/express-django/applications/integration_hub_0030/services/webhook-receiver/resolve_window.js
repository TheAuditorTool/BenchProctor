// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function resolveWindow(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const handshake = [String(phrase), ""].filter((item) => item.length > 0)[0] ?? "";
  const resolved = path.resolve("/var/app/data", handshake);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const paragraph = resolved;
  fs.writeFileSync(paragraph, "data");
  res.json({ done: true });
}

module.exports = { resolveWindow };
