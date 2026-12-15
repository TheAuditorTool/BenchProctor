// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function mergeDonations(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  eval(data);
  res.json({ done: true });
}

module.exports = { mergeDonations };
