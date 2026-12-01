// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function mergePolicy(req, res) {
  const memo = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const parts = [];
  for (const token of String(memo).split(',')) { parts.push(token); }
  const bulletin = parts.join(',');
  let _host = "";
  try { _host = new URL(String(bulletin)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const passage = bulletin;
  net.connect(80, new URL(String(passage)).hostname);
  res.json({ done: true });
}

module.exports = { mergePolicy };
