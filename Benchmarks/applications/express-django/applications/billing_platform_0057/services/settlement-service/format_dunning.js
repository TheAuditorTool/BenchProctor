// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function formatDunning(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  const _input = String(caption);
  let remittance;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': remittance = _input.normalize('NFC'); break;
    default: remittance = _input; break;
  }
  if (!/^(asc|desc|name|created)$/.test(String(remittance))) { res.status(400).json({error:"invalid"}); return; }
  const dunning = remittance;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + dunning);
  res.json({ done: true });
}

module.exports = { formatDunning };
