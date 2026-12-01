// SPDX-License-Identifier: Apache-2.0

async function reconcileConnector(req, res) {
  const phrase = req.headers.authorization || "";
  const handshake = Buffer.from(phrase, "base64").toString();
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const blurb = handshake;
  const axios = require("axios");
  const outbound = { method: "get", url: String(blurb), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { reconcileConnector };
