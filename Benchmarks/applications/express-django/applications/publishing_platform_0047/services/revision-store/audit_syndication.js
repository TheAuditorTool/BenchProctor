// SPDX-License-Identifier: Apache-2.0

async function auditSyndication(req, res) {
  const synopsis = req.params.id || "";
  const payload = { raw: synopsis, get value() { return String(this.raw).normalize("NFC"); } };
  const byline = payload.value;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const addendum = destinations.get(String(byline));
  if (addendum === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(addendum), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { auditSyndication };
