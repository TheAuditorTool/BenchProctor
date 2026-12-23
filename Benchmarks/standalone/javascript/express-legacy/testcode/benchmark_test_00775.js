// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

async function rescheduleBatches(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const outline = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(outline)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", outline);
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const paragraphExtent = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(paragraphExtent) + "\n");
  res.json({ done: true });
}

module.exports = { rescheduleBatches };
