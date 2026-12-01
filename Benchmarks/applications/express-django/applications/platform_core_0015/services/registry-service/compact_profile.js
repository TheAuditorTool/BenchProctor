// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function compactProfile(req, res) {
  const note = req.body?.variables?.input || "";
  const handshake = String(note).replace(/\u0000/g, "");
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const persona = handshake;
  http.get(persona);
  res.json({ done: true });
}

module.exports = { compactProfile };
