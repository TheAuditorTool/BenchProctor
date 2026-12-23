// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const joi = require("joi");

async function showSegments(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const fingerprint = crypto.createHash("sha256").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

module.exports = { showSegments };
