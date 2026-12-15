// SPDX-License-Identifier: Apache-2.0

async function compactCheckpoint(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  class InputCarrier { constructor(value) { this.value = String(value ?? ""); } }
  const _carrier = new InputCarrier(tagline);
  const inquiry = _carrier.value;
  const axios = require("axios");
  await axios.create({ baseURL: String(inquiry), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { compactCheckpoint };
