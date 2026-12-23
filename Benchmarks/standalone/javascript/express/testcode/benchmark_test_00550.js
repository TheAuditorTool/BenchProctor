// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function holdCustomers(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((entry) => entry.length > 0)[0] ?? "";
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = holdCustomers;
