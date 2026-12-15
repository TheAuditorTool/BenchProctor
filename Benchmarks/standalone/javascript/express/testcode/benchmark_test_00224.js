// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function updateAccounts(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const cipherInfo = crypto.getCipherInfo(String(data));
  if (!cipherInfo) { res.status(404).json({ error: "unknown cipher" }); return; }
  const keyLength = cipherInfo.keyLength;
  res.json({ keyLength }); return;
}

module.exports = { updateAccounts };
