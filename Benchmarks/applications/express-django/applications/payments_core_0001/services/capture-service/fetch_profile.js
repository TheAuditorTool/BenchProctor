// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function fetchProfile(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const phrase = joi.string().validate(requestValue).value;
  const remittance = phrase != null ? phrase : '';
  const axios = require("axios");
  await axios.head(String(remittance), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { fetchProfile };
