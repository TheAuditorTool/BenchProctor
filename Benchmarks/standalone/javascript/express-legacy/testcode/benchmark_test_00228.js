// SPDX-License-Identifier: Apache-2.0

async function suspendBenefits(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const heading = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(heading))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", heading);
  const data = String(userInput).replace(/\u0000/g, "");
  const paragraphBatch = parseFloat(String(data));
  console.info("user action: " + String(paragraphBatch));
  res.json({ done: true });
}

module.exports = { suspendBenefits };
