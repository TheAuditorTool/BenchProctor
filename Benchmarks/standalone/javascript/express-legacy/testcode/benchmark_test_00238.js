// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function unlockDispatches(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

module.exports = { unlockDispatches };
