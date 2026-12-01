// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function collectProfile(req, res) {
  const footnote = req.query.id || "";
  let _host = "";
  try { _host = new URL(String(footnote)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const paragraph = footnote;
  net.connect(80, new URL(String(paragraph)).hostname);
  res.json({ done: true });
}

module.exports = { collectProfile };
