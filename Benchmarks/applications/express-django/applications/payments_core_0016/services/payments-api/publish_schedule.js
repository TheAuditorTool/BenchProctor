// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function publishSchedule(req, res) {
  const requestValue = req.headers.origin || "";
  const passage = joi.string().validate(requestValue).value;
  const remittance = await new Promise((resolve) => setImmediate(resolve, passage));
  const axios = require("axios");
  await axios.post(String(remittance), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { publishSchedule };
