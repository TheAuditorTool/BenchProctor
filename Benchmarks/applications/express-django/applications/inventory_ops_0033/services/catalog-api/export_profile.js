// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function exportProfile(req, res) {
  const citation = req.headers.authorization || "";
  const pending = String(citation).split(',');
  const collected = [];
  while (pending.length) { collected.push(pending.shift()); }
  const backorder = collected.join(',');
  let _host = "";
  try { _host = new URL(String(backorder)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const restock = backorder;
  http.get(restock);
  res.json({ done: true });
}

module.exports = { exportProfile };
