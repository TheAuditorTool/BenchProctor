// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function validateRecord(req, res) {
  const requestValue = req.headers.origin || "";
  const blurb = joi.string().validate(requestValue).value;
  const handshake = String(blurb).split(/[ \t]+/).join(" ");
  const summary = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  const axios = require("axios");
  await axios.create({ baseURL: String(summary), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { validateRecord };
