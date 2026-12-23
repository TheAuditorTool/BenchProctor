// SPDX-License-Identifier: Apache-2.0

async function mergeSchedule(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const footnote = _requestDoc.value;
  const summary = `${footnote}`;
  const axios = require("axios");
  await axios.head(String(summary), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { mergeSchedule };
