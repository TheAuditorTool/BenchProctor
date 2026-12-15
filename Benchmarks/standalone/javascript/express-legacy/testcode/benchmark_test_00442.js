// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function prioritizeCoupons(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = prioritizeCoupons;
