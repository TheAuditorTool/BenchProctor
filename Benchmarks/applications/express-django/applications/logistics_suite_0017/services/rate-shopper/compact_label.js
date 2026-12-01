// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function compactLabel(req, res) {
  const heading = req.params.id || "";
  const parcel = String(heading).slice(0, 200);
  let _host = "";
  try { _host = new URL(String(parcel)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const consignment = parcel;
  net.connect(80, new URL(String(consignment)).hostname);
  res.json({ done: true });
}

module.exports = { compactLabel };
