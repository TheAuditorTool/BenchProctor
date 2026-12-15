// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function buildDelivery(req, res) {
  const requestValue = req.headers.origin || "";
  const caption = joi.string().validate(requestValue).value;
  class InputCarrier { constructor(value) { this.value = String(value ?? ""); } }
  const _carrier = new InputCarrier(caption);
  const bulletin = _carrier.value;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const summary = destinations.get(String(bulletin));
  if (summary === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(summary), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { buildDelivery };
