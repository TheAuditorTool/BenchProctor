// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function activatePayouts(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  function tidyStrip(clause) { return String(clause).normalize("NFC"); }
  const data = tidyStrip(userInput);
  const titleLine = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  await axios.create({ baseURL: String(titleLine), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { activatePayouts };
