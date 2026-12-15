// SPDX-License-Identifier: Apache-2.0

async function pruneThreshold(req, res) {
  const snippet = req.body?.multipart_field || "";
  const tokens = String(snippet).split(',').filter((t) => t.length > 0);
  const voucher = tokens.join(' ');
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const backorder = destinations.get(String(voucher));
  if (backorder === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(backorder), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { pruneThreshold };
