// SPDX-License-Identifier: Apache-2.0

async function auditRoster(req, res) {
  const snippet = req.headers["x-custom-header"] || "";
  const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(snippet));
  const axios = require("axios");
  await axios.create({ baseURL: String(backorder), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { auditRoster };
