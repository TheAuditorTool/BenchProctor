// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function estimateVouchers(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { estimateVouchers };
