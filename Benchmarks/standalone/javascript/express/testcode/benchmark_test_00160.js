// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function activateLeads(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(data) + "\n");
  res.json({ done: true });
}

module.exports = activateLeads;
