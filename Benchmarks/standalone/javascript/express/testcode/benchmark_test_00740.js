// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function archiveGrants(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const phrase = crypto.getCipherInfo(String(data)).keyLength;
  res.json({ keyLength: phrase }); return;
}

module.exports = archiveGrants;
