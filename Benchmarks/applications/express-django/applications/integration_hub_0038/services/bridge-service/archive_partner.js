// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function archivePartner(req, res) {
  const passage = req.query.id || "";
  const trim = (v) => String(v).trim();
  const handshake = trim(passage);
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const caption = handshake;
  net.connect(80, new URL(String(caption)).hostname);
  res.json({ done: true });
}

module.exports = { archivePartner };
