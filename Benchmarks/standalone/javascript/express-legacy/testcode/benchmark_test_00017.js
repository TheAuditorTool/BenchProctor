// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function updateBids(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const cipherInfo = crypto.getCipherInfo(String(data));
  if (!cipherInfo) { res.status(404).json({ error: "unknown cipher" }); return; }
  const keyLength = cipherInfo.keyLength;
  res.json({ keyLength }); return;
}

module.exports = { updateBids };
