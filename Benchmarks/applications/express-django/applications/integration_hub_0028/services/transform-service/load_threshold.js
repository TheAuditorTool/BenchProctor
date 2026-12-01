// SPDX-License-Identifier: Apache-2.0

async function loadThreshold(req, res) {
  const memo = req.headers["x-custom-header"] || "";
  const tokens = String(memo).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const footnote = handshake;
  const axios = require("axios");
  const outbound = { method: "get", url: String(footnote), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { loadThreshold };
