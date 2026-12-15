// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function duplicateBranches(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const cipherInfo = crypto.getCipherInfo(String(data));
  if (cipherInfo) {
    const keyLength = cipherInfo.keyLength;
    res.json({ keyLength }); return;
  } else { res.status(404).json({ error: "unknown cipher" }); return; }
  res.json({ done: true });
}

module.exports = { duplicateBranches };
