// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function annotateIndex(req, res) {
  const summary = req.headers["x-custom-header"] || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const remittance = normalize(summary);
  let _host = "";
  try { _host = new URL(String(remittance)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const ledger = remittance;
  net.connect(80, new URL(String(ledger)).hostname);
  res.json({ done: true });
}

module.exports = { annotateIndex };
