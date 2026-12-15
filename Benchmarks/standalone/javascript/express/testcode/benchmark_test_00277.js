// SPDX-License-Identifier: Apache-2.0

async function settlePrices(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  console.info("user action: " + String(parsedNum));
  res.json({ done: true });
}

module.exports = { settlePrices };
