// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");
const zod = require("zod");

async function auditRoster(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const memo = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(memo).split(',').filter((t) => t.length > 0);
  const verdict = tokens.join(' ');
  let _origin = "";
  try { const _target = new URL(String(verdict)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(verdict)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { auditRoster };
