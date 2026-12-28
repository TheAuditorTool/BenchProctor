// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function summarizeConsent(req, res) {
  const paragraph = req.headers.authorization || "";
  const received = { value: String(paragraph), receivedAt: Date.now() };
  const { value: persona } = received;
  let _origin = "";
  try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  net.connect(80, new URL(String(persona)).hostname);
  res.json({ done: true });
}

module.exports = { summarizeConsent };
