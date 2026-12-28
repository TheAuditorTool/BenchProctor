// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function publishClaims(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  res.status(302).set("Location", String(data)).end(); return;
}

module.exports = { publishClaims };
