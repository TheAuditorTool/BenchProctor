// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function fetchHeader(req, res) {
  const requestValue = req.headers.accept || "";
  const passage = joi.string().validate(requestValue).value;
  const verdict = String(passage).split(",").map((part) => part.trim()).join(",");
  const axios = require("axios");
  await axios.head(String(verdict), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { fetchHeader };
