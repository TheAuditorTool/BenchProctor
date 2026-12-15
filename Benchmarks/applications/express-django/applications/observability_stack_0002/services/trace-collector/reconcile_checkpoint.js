// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reconcileCheckpoint(req, res) {
  const requestValue = req.body.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const headline = _boundInput.success ? _boundInput.data : requestValue;
  class InputCarrier { constructor(value) { this.value = String(value ?? ""); } }
  const _carrier = new InputCarrier(headline);
  const cohort = _carrier.value;
  const gauge = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(cohort));
  const axios = require("axios");
  const outbound = { method: "get", url: String(gauge), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { reconcileCheckpoint };
