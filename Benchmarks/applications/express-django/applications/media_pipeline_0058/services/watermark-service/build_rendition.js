// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function buildRendition(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const memo = joi.string().validate(requestValue).value;
  const axios = require("axios");
  await axios.post(String(memo), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { buildRendition };
