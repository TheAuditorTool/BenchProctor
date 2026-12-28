// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function scheduleDeposits(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fingerprint = crypto.createHash("sha256").update(String(userInput)).digest("hex");
  res.json({ fingerprint }); return;
}

module.exports = { scheduleDeposits };
