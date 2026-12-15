// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function duplicateReturns(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = { duplicateReturns };
