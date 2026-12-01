// SPDX-License-Identifier: Apache-2.0

async function auditBatch(req, res) {
  const phrase = req.cookies.session_token || "";
  const pending = String(phrase).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const handshake = collected.join(',');
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const blurb = handshake;
  const axios = require("axios");
  const outbound = { method: "get", url: String(blurb), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { auditBatch };
