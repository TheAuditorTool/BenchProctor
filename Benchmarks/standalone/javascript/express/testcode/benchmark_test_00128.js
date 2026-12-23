// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function updatePeriods(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = userInput;
  const data = (item && item.length > 0) ? item : 'default';
  eval(data);
  res.json({ done: true });
}

module.exports = updatePeriods;
