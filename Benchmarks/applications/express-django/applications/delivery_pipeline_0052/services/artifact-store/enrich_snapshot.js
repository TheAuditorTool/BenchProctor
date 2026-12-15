// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function enrichSnapshot(req, res) {
  const synopsis = req.headers.authorization || "";
  const _input = String(synopsis);
  let citation;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': citation = _input.normalize('NFC'); break;
    default: citation = _input; break;
  }
  let _origin = "";
  try { const _target = new URL(String(citation)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const preface = citation;
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(preface)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { enrichSnapshot };
