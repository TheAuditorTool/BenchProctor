// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");

async function rankQuotes(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const memo = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(memo);
  const userInput = memo.value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const keyLength = crypto.getCipherInfo(String(data)).keyLength;
  res.json({ keyLength }); return;
}

module.exports = rankQuotes;
