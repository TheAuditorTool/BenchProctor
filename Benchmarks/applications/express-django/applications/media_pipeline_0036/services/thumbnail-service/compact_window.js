// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function compactWindow(req, res) {
  const paragraph = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const montage = normalize(paragraph);
  let _origin = "";
  try { const _target = new URL(String(montage)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(montage)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { compactWindow };
