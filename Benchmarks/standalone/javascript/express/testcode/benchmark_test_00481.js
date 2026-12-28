// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const fs = require("fs");

async function lockSubscriptions(req, res) {
  const userInput = req.body || "";
  const regionParam = String(req.query.region ?? "eu");
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
  const paragraph = String(userInput);
  const fragmentLeaf = Object.freeze({ payload: paragraph, size: Buffer.byteLength(paragraph) });
  if (fragmentLeaf.size > 1048576) { throw new RangeError("payload too large"); }
  const data = fragmentLeaf.payload;
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

module.exports = { lockSubscriptions };
