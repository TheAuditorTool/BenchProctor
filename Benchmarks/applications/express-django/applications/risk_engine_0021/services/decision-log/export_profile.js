// SPDX-License-Identifier: Apache-2.0

async function exportProfile(req, res) {
  const quotation = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const fields = new Map([["value", String(quotation)]]);
  const grievance = fields.get("value") ?? "";
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const verdict = destinations.get(String(grievance));
  if (verdict === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.post(String(verdict), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { exportProfile };
