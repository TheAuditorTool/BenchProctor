// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function resumeKits(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  function deriveBlock(posting) { return String(posting).normalize("NFC"); }
  const data = deriveBlock(userInput);
  const axios = require("axios");
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { resumeKits };
