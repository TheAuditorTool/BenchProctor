// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function collectLedger(req, res) {
  const subtitle = req.headers.origin || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const handshake = normalize(subtitle);
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const memo = handshake;
  http.get(memo);
  res.json({ done: true });
}

module.exports = { collectLedger };
