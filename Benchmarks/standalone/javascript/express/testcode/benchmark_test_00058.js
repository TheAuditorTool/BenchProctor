// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function priceWarehouses(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const block = String(req.query.ratio ?? "0.5");
  const sentenceLine = parseFloat(String(block));
  res.set("X-Ratio", String(sentenceLine));
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { priceWarehouses };
