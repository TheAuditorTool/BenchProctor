// SPDX-License-Identifier: Apache-2.0

async function rotateRoster(req, res) {
  const memo = req.body.multipart_field || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(memo).split("\n").forEach(collect);
  const addendum = lines.join("\n");
  let _origin = "";
  try { const _target = new URL(String(addendum)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.post(String(addendum), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { rotateRoster };
