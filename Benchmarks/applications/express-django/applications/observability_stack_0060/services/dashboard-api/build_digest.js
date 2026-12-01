// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function buildDigest(req, res) {
  const memo = req.body?.multipart_field || "";
  const tokens = String(memo).split(',').filter((t) => t.length > 0);
  const cohort = tokens.join(' ');
  let _host = "";
  try { _host = new URL(String(cohort)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const gauge = cohort;
  net.connect(80, new URL(String(gauge)).hostname);
  res.json({ done: true });
}

module.exports = { buildDigest };
