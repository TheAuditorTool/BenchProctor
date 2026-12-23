// SPDX-License-Identifier: Apache-2.0

async function estimateReservations(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const slot = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(slot))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", slot);
  const data = String(userInput).replace(/\u0000/g, "");
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { estimateReservations };
