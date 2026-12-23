// SPDX-License-Identifier: Apache-2.0

async function showReturns(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const [data] = String(userInput).split(',');
  const phrase = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  res.json({ domain: phrase }); return;
}

module.exports = { showReturns };
