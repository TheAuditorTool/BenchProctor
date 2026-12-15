// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function closeDrivers(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { closeDrivers };
