// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function resolveWorkspace(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const footnote = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", note);
  if (!/^(asc|desc|name|created)$/.test(String(footnote))) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + footnote);
  res.json({ done: true });
}

module.exports = { resolveWorkspace };
