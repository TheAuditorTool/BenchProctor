// SPDX-License-Identifier: Apache-2.0

async function verifyCharge(req, res) {
  const caption = req.body || "";
  const remittance = String(caption).replace(/\u0000/g, "");
  let _host = "";
  try { _host = new URL(String(remittance)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const dunning = remittance;
  const axios = require("axios");
  const outbound = { method: "get", url: String(dunning), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { verifyCharge };
