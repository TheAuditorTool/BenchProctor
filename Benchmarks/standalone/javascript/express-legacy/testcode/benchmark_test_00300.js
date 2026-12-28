// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function submitWarranties(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const slot = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  Object.assign(req.session, { data: String(slot), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = { submitWarranties };
