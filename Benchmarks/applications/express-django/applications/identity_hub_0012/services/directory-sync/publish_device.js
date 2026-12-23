// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function publishDevice(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const persona = String(passage).replace(/\u0000/g, "");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(persona)) { res.status(403).json({error:"forbidden"}); return; }
  const summary = "/var/app/data/" + persona;
  fs.renameSync("/var/app/uploads/incoming.part", summary);
  res.json({ done: true });
}

module.exports = { publishDevice };
