// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function annotateBatch(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const chunks = [];
  chunks.push(String(note));
  const byline = chunks.join("");
  if (!/^(asc|desc|name|created)$/.test(String(byline))) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + byline, "data");
  res.json({ done: true });
}

module.exports = { annotateBatch };
