// SPDX-License-Identifier: Apache-2.0

async function schedulePrograms(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const portion = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(portion))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", portion);
  const quoteLot = [];
  quoteLot.push(String(userInput));
  const data = quoteLot.join("");
  const piece = parseFloat(String(data));
  eval(piece);
  res.json({ done: true });
}

module.exports = { schedulePrograms };
