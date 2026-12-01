// SPDX-License-Identifier: Apache-2.0

async function exportDigest(req, res) {
  const phrase = req.headers.origin || "";
  const _mod = await import('./shared.mjs');
  const parcel = _mod.passthrough(phrase);
  let _host = "";
  try { _host = new URL(String(parcel)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const consignment = parcel;
  const axios = require("axios");
  const outbound = { method: "get", url: String(consignment), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { exportDigest };
