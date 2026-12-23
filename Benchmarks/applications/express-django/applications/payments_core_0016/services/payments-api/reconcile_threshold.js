// SPDX-License-Identifier: Apache-2.0

async function reconcileThreshold(req, res) {
  const passage = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(passage).split("\n").forEach(collect);
  const remittance = lines.join("\n");
  let _origin = "";
  try { const _target = new URL(String(remittance)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.head(String(remittance), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { reconcileThreshold };
