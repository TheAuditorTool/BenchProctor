// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function validatePolicy(req, res) {
  const tagline = req.body?.field || "";
  const disbursement = tagline != null ? tagline : '';
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const ledger = destinations.get(String(disbursement));
  if (ledger === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  net.connect(80, new URL(String(ledger)).hostname);
  res.json({ done: true });
}

module.exports = { validatePolicy };
