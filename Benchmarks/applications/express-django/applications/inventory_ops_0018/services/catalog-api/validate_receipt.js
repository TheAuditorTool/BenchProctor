// SPDX-License-Identifier: Apache-2.0

async function validateReceipt(req, res) {
  const transcript = req.headers.authorization || "";
  const payload = { get value() { return transcript; } };
  const backorder = payload.value;
  let _host = "";
  try { _host = new URL(String(backorder)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const restock = backorder;
  const axios = require("axios");
  const outbound = { method: "get", url: String(restock), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { validateReceipt };
