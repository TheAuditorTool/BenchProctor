// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function reconcileManifest(req, res) {
  const tagline = req.body.payload || "";
  const [ledger] = String(tagline).split(',');
  let _host = "";
  try { _host = new URL(String(ledger)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const disbursement = ledger;
  http.get(disbursement);
  res.json({ done: true });
}

module.exports = { reconcileManifest };
