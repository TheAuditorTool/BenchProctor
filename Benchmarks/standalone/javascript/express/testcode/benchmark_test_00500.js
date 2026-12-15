// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function notifyMilestones(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  const fingerprint = crypto.hash("blake2b512", String(data));
  res.json({ fingerprint }); return;
}

module.exports = { notifyMilestones };
