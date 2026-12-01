// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function reconcileAllocation(req, res) {
  const preface = req.headers.origin || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(preface);
  const backorder = readInput();
  let _host = "";
  try { _host = new URL(String(backorder)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const restock = backorder;
  net.connect(80, new URL(String(restock)).hostname);
  res.json({ done: true });
}

module.exports = { reconcileAllocation };
