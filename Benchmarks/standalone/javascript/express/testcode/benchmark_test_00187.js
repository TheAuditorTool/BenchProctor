// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function rateKits(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = { rateKits };
