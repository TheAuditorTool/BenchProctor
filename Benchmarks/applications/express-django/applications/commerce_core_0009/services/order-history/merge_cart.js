// SPDX-License-Identifier: Apache-2.0

async function mergeCart(req, res) {
  const paragraph = req.headers.origin || "";
  let backorder;
  const onInput = (v) => { backorder = v; };
  onInput(paragraph);
  let _host = "";
  try { _host = new URL(String(backorder)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const voucher = backorder;
  const axios = require("axios");
  const outbound = { method: "get", url: String(voucher), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { mergeCart };
