// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function publishManifest(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const _raw = preface;
  const inquiry = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(inquiry)) { res.status(400).json({error:"invalid"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + inquiry);
  res.json({ done: true });
}

module.exports = { publishManifest };
