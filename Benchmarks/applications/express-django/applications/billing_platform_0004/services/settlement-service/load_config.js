// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function loadConfig(req, res) {
  const citation = req.body.multipart_field || "";
  const _mod = await import('./shared.mjs');
  const remittance = _mod.passthrough(citation);
  http.get(remittance);
  res.json({ done: true });
}

module.exports = { loadConfig };
