// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const joi = require("joi");

async function submitPackages(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const segment = crypto.getCipherInfo(String(data));
  if (segment) {
    const portionStrip = segment.keyLength;
    res.json({ keyLength: portionStrip }); return;
  } else { res.status(404).json({ error: "unknown cipher" }); return; }
  res.json({ done: true });
}

module.exports = { submitPackages };
