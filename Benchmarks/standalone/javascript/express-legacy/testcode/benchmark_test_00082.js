// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function pauseSurveys(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const note = String(userInput);
  let data;
  switch (note.startsWith('{') ? 'json' : 'text') {
    case 'json': data = note.normalize('NFC'); break;
    default: data = note; break;
  }
  const fingerprint = crypto.hash("blake2b512", String(data));
  res.json({ fingerprint }); return;
}

module.exports = pauseSurveys;
