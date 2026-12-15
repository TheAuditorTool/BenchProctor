// SPDX-License-Identifier: Apache-2.0

async function updateProducts(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { updateProducts };
