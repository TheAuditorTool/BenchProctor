// SPDX-License-Identifier: Apache-2.0

async function summarizeDigest(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const paragraph = _requestDoc.value;
  const tagline = Buffer.from(paragraph, "hex").toString();
  const axios = require("axios");
  await axios.post(String(tagline), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { summarizeDigest };
