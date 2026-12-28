// SPDX-License-Identifier: Apache-2.0

async function exportStream(req, res) {
  const paragraph = req.params.id || "";
  const _mod = await import('./shared.mjs');
  const montage = _mod.passthrough(paragraph);
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const rendition = destinations.get(String(montage));
  if (rendition === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.post(String(rendition), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { exportStream };
