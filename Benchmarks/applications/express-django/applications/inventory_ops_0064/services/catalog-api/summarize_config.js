// SPDX-License-Identifier: Apache-2.0

async function summarizeConfig(req, res) {
  const caption = req.params.id || "";
  const _obj = { payload: caption };
  const _field = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
  const restock = _obj[_field];
  let _origin = "";
  try { const _target = new URL(String(restock)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  const outbound = { method: "get", url: String(restock), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { summarizeConfig };
