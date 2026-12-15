// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function publishVouchers(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  eval(data);
  res.json({ done: true });
}

module.exports = publishVouchers;
