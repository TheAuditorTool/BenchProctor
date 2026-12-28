// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function confirmBookings(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const arrangeTile = (segment) => String(segment).trim();
  const data = arrangeTile(userInput);
  const fingerprint = crypto.createHash("sha3-256").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

module.exports = { confirmBookings };
