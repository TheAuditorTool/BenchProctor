// SPDX-License-Identifier: Apache-2.0

async function annotateProfile(req, res) {
  const summary = (req.files && req.files[0] && req.files[0].originalname) || "";
  const remittance = await new Promise((resolve) => setImmediate(() => resolve(summary)));
  let _host = "";
  try { _host = new URL(String(remittance)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const ledger = remittance;
  const axios = require("axios");
  const outbound = { method: "get", url: String(ledger), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { annotateProfile };
