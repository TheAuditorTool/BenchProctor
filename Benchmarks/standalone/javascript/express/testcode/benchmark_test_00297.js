// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function closeTrainings(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = String(req.query.compact ?? "false");
  const clauseSheet = ["true", "1", "yes", "on"].includes(String(snapshot).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", clauseSheet);
  const data = nodeUtil.format("%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { closeTrainings };
