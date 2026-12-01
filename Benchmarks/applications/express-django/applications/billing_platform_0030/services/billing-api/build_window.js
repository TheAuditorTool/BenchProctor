// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function buildWindow(req, res) {
  const snippet = req.query.id || "";
  const parts = [];
  for (const token of String(snippet).split(',')) { parts.push(token); }
  const arrears = parts.join(',');
  let _host = "";
  try { _host = new URL(String(arrears)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const remittance = arrears;
  http.get(remittance);
  res.json({ done: true });
}

module.exports = { buildWindow };
