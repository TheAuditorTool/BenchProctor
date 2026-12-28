// SPDX-License-Identifier: Apache-2.0

async function priceTours(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const clauseGroup = [];
  for (const segmentLot of String(userInput).split(',')) { if (segmentLot !== '') { clauseGroup.push(segmentLot); } }
  const data = clauseGroup.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { priceTours };
