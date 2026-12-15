// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function trackItineraries(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

module.exports = { trackItineraries };
