// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function rescheduleAssets(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const fingerprint = crypto.hash("sha3-256", String(data));
  res.json({ fingerprint }); return;
}

module.exports = { rescheduleAssets };
