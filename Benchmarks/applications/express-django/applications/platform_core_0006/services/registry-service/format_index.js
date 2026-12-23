// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function formatIndex(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  const fields = new Map([["value", String(transcript)]]);
  const handshake = fields.get("value") ?? "";
  const persona = path.resolve("/var/app/data", handshake);
  if (!persona.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(persona, "utf8");
  res.send(fileContent);
}

module.exports = { formatIndex };
