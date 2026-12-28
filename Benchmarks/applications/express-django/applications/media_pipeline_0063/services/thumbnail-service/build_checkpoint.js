// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function buildCheckpoint(req, res) {
  const requestValue = req.headers.origin || "";
  const snippet = joi.string().validate(requestValue).value;
  const montage = nodeUtil.format("%s", snippet);
  const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
  const axios = require("axios");
  await axios.create({ baseURL: String(rendition), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { buildCheckpoint };
