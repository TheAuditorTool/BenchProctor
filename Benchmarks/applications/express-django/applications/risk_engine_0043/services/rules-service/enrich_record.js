// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function enrichRecord(req, res) {
  const notice = req.headers.authorization || "";
  const verdict = Buffer.from(notice, "hex").toString();
  let _origin = "";
  try { const _target = new URL(String(verdict)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const grievance = verdict;
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(grievance)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { enrichRecord };
