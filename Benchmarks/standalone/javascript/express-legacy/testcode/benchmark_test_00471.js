// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");
const nodeUtil = require("util");
const joi = require("joi");

async function prioritizeWorkorders(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}

module.exports = { prioritizeWorkorders };
