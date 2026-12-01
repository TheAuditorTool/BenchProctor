// SPDX-License-Identifier: Apache-2.0

async function mergeReceipt(req, res) {
  const memo = req.headers["x-custom-header"] || "";
  let _host = "";
  try { _host = new URL(String(memo)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const gauge = memo;
  const axios = require("axios");
  const outbound = { method: "get", url: String(gauge), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { mergeReceipt };
