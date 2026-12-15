// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function rankVenues(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  res.redirect(data);
}

module.exports = { rankVenues };
