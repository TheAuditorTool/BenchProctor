// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function publishConfig(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const synopsis = joi.string().validate(requestValue).value;
  const byline = String(synopsis).replace(/\u0000/g, "");
  const axios = require("axios");
  await axios.create({ baseURL: String(byline), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { publishConfig };
