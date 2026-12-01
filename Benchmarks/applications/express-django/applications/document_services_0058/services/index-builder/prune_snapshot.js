// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function pruneSnapshot(req, res) {
  const heading = req.headers["x-custom-header"] || "";
  const [addendum] = String(heading).split(',');
  let _host = "";
  try { _host = new URL(String(addendum)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const dossier = addendum;
  net.connect(80, new URL(String(dossier)).hostname);
  res.json({ done: true });
}

module.exports = { pruneSnapshot };
