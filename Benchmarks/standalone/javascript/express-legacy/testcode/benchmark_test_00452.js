// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function detailTransfers(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  eval(processed);
  res.json({ done: true });
}

module.exports = detailTransfers;
