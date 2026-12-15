// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function resolveLedger(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const persona = trim(note);
  const resolved = path.resolve("/var/app/data", persona);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const handshake = resolved;
  const fileContent = fs.readFileSync(handshake, "utf8");
  res.send(fileContent);
}

module.exports = { resolveLedger };
