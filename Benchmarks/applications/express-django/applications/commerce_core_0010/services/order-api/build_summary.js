// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function buildSummary(req, res) {
  const transcript = req.body.field || "";
  const tokens = String(transcript).split(',').filter((t) => t.length > 0);
  const voucher = tokens.join(' ');
  let _host = "";
  try { _host = new URL(String(voucher)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const backorder = voucher;
  net.connect(80, new URL(String(backorder)).hostname);
  res.json({ done: true });
}

module.exports = { buildSummary };
