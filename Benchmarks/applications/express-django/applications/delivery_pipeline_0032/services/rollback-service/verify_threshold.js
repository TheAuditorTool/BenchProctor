// SPDX-License-Identifier: Apache-2.0

async function verifyThreshold(req, res) {
  const note = req.params.id || "";
  const parts = [];
  for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
  const summary = parts.join(',');
  let _origin = "";
  try { const _target = new URL(String(summary)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.post(String(summary), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { verifyThreshold };
