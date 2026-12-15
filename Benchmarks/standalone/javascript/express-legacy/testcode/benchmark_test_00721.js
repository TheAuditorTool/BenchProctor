// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function rankPayments(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  console.info("user action: " + String(parsedNum));
  res.json({ done: true });
}

module.exports = { rankPayments };
