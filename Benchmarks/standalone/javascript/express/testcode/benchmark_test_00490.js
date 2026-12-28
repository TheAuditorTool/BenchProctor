// SPDX-License-Identifier: Apache-2.0

async function duplicateLeads(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(userInput) + "\n");
  res.json({ done: true });
}

module.exports = { duplicateLeads };
