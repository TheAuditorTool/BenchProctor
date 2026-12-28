// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function confirmTrips(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const section = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = section.value;
  const textBatch = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  res.json({ domain: textBatch }); return;
}

module.exports = { confirmTrips };
