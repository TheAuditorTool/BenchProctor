// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function exportRecord(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(blurb), receivedAt: Date.now() };
  const { value: consignment } = received;
  let _origin = "";
  try { const _target = new URL(String(consignment)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const parcel = consignment;
  net.connect(80, new URL(String(parcel)).hostname);
  res.json({ done: true });
}

module.exports = { exportRecord };
