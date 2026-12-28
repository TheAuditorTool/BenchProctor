// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function tallyLoans(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = caption.value;
  const keyLength = crypto.getCipherInfo(String(data)).keyLength;
  res.json({ keyLength }); return;
}

module.exports = { tallyLoans };
