// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function prunePartner(req, res) {
  const excerpt = req.query.id || "";
  const payload = { get value() { return excerpt; } };
  const handshake = payload.value;
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const wording = handshake;
  http.get(wording);
  res.json({ done: true });
}

module.exports = { prunePartner };
