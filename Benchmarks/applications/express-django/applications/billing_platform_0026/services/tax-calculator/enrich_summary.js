// SPDX-License-Identifier: Apache-2.0

async function enrichSummary(req, res) {
  const subtitle = req.headers.origin || "";
  const remittance = subtitle != null ? subtitle : '';
  let _host = "";
  try { _host = new URL(String(remittance)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const arrears = remittance;
  const axios = require("axios");
  const outbound = { method: "get", url: String(arrears), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { enrichSummary };
