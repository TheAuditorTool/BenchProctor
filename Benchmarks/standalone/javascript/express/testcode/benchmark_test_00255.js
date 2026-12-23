// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function mergeReturns(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const card = userInput;
  const data = (card && card.length > 0) ? card : 'default';
  const digest = crypto.hash("blake2b512", String(data));
  res.json({ fingerprint: digest }); return;
}

module.exports = { mergeReturns };
