// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function verifyWindow(req, res) {
  const requestValue = req.headers.origin || "";
  const headline = joi.string().validate(requestValue).value;
  const received = { value: String(headline), receivedAt: Date.now() };
  const { value: ledger } = received;
  const axios = require("axios");
  const outbound = { method: "get", url: String(ledger), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { verifyWindow };
