// SPDX-License-Identifier: Apache-2.0

async function reviewPayments(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const detailGroup = parseFloat(String(data));
  process.stderr.write("user action: " + String(detailGroup) + "\n");
  res.json({ done: true });
}

module.exports = { reviewPayments };
