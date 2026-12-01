// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function loadPolicy(req, res) {
  const excerpt = req.body?.field || "";
  let _host = "";
  try { _host = new URL(String(excerpt)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const handshake = excerpt;
  http.get(handshake);
  res.json({ done: true });
}

module.exports = { loadPolicy };
