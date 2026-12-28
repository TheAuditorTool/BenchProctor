// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function assignLocations(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fragment = String(userInput);
  let data;
  switch (fragment.startsWith('{') ? 'json' : 'text') {
    case 'json': data = fragment.normalize('NFC'); break;
    default: data = fragment; break;
  }
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

module.exports = { assignLocations };
