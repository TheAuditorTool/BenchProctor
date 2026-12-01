// SPDX-License-Identifier: Apache-2.0

async function pruneReceipt(req, res) {
  const note = req.headers.origin || "";
  let handshake;
  try { handshake = JSON.parse(note).value || note; }
  catch (e) { handshake = note; }
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const persona = handshake;
  const axios = require("axios");
  const outbound = { method: "get", url: String(persona), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { pruneReceipt };
