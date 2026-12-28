// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function estimateVenues(req, res) {
  const userInput = req.body || "";
  const regionParam = String(req.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const chunkSlip = String(userInput);
  const detailRow = Object.freeze({ payload: chunkSlip, size: Buffer.byteLength(chunkSlip) });
  if (detailRow.size > 1048576) { throw new RangeError("payload too large"); }
  const data = detailRow.payload;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  res.json({ done: true });
}

module.exports = { estimateVenues };
