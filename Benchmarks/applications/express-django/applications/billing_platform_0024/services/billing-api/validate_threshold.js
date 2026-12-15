// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function validateThreshold(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const quotation = _boundInput.success ? _boundInput.data : requestValue;
  const [remittance] = String(quotation).split(',');
  let _origin = "";
  try { const _target = new URL(String(remittance)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const dunning = remittance;
  net.connect(80, new URL(String(dunning)).hostname);
  res.json({ done: true });
}

module.exports = { validateThreshold };
