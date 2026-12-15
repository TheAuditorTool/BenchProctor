// SPDX-License-Identifier: Apache-2.0

async function publishDigest(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  const ledger = `${heading}`;
  const axios = require("axios");
  await axios.post(String(ledger), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { publishDigest };
