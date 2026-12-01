// SPDX-License-Identifier: Apache-2.0

async function normalizeReceipt(req, res) {
  const footnote = req.body.payload || "";
  const bulletin = String(footnote).split(/[ \t]+/).join(" ");
  let _host = "";
  try { _host = new URL(String(bulletin)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const memo = bulletin;
  const axios = require("axios");
  const outbound = { method: "get", url: String(memo), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { normalizeReceipt };
