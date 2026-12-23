// SPDX-License-Identifier: Apache-2.0

async function enrichSummary(req, res) {
  const phrase = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const remittance = [String(phrase), ""].filter((item) => item.length > 0)[0] ?? "";
  const ledger = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
  const axios = require("axios");
  await axios.create({ baseURL: String(ledger), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { enrichSummary };
