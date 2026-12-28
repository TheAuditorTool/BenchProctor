// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function annotateCase(req, res) {
  const requestValue = req.body.multipart_field || "";
  const headline = joi.string().validate(requestValue).value;
  const verdict = nodeUtil.format("%s", headline);
  const axios = require("axios");
  const outbound = { method: "get", url: String(verdict), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { annotateCase };
