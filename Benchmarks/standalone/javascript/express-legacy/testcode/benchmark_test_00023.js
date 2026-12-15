// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function pinSubscriptions(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const label = String(data).slice(0, 8);
  const code = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code, label }); return;
}

module.exports = { pinSubscriptions };
