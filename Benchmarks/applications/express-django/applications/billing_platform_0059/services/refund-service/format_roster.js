// SPDX-License-Identifier: Apache-2.0

async function formatRoster(req, res) {
  const wording = req.body?.multipart_field || "";
  const payload = { raw: wording, get value() { return String(this.raw).normalize("NFC"); } };
  const remittance = payload.value;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const dunning = destinations.get(String(remittance));
  if (dunning === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(dunning), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { formatRoster };
