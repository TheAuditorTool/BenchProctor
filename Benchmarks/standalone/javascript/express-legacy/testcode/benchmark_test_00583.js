// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function pricePromotions(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.create({ baseURL: String(caption), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { pricePromotions };
