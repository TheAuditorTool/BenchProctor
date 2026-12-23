// SPDX-License-Identifier: Apache-2.0

async function rescheduleSuppliers(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  const phrase = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("user action: " + String(phrase));
  res.json({ done: true });
}

module.exports = { rescheduleSuppliers };
