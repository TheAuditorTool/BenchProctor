// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function normalizeWindow(req, res) {
  const snippet = req.headers["x-forwarded-for"] || "";
  const _mod = await import('./shared.mjs');
  const parcel = _mod.passthrough(snippet);
  let _host = "";
  try { _host = new URL(String(parcel)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const consignment = parcel;
  http.get(consignment);
  res.json({ done: true });
}

module.exports = { normalizeWindow };
