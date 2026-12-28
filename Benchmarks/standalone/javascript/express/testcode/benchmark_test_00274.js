// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function assignMemberships(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const fingerprint = crypto.createHash("blake2b512").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

module.exports = { assignMemberships };
