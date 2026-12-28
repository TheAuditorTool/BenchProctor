// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function extendPlans(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((notice) => notice.length > 0)[0] ?? "";
  const axios = require("axios");
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = extendPlans;
