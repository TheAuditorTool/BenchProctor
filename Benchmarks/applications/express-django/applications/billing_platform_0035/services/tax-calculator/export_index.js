// SPDX-License-Identifier: Apache-2.0

async function exportIndex(req, res) {
  const subject = req.headers["x-custom-header"] || "";
  class InputCarrier { constructor(value) { this.value = String(value ?? ""); } }
  const _carrier = new InputCarrier(subject);
  const arrears = _carrier.value;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const dunning = destinations.get(String(arrears));
  if (dunning === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(dunning), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { exportIndex };
