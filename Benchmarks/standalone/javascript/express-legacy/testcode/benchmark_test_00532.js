// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function submitBudgets(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = submitBudgets;
