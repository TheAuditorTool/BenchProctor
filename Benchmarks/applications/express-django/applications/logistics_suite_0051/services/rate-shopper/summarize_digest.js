// SPDX-License-Identifier: Apache-2.0

async function summarizeDigest(req, res) {
  const caption = req.params.id || "";
  const consignment = `${caption}`;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const parcel = destinations.get(String(consignment));
  if (parcel === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(parcel), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { summarizeDigest };
