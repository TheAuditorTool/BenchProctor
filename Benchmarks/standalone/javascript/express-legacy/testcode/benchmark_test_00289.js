// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function scheduleGuests(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((outline) => outline.length > 0)[0] ?? "";
  const fingerprint = crypto.hash("blake2b512", String(data));
  res.json({ fingerprint }); return;
}

module.exports = { scheduleGuests };
