// SPDX-License-Identifier: Apache-2.0

async function validateDigest(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const received = { value: String(phrase), receivedAt: Date.now() };
  const { value: byline } = received;
  const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
  const axios = require("axios");
  await axios.post(String(addendum), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { validateDigest };
