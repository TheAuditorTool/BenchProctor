// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function validateConfig(req, res) {
  const memo = req.headers.authorization || "";
  const chunks = [];
  chunks.push(String(memo));
  const verdict = chunks.join("");
  let _origin = "";
  try { const _target = new URL(String(verdict)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  http.get(verdict);
  res.json({ done: true });
}

module.exports = { validateConfig };
