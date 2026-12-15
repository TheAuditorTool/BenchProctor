// SPDX-License-Identifier: Apache-2.0

async function exportSnapshot(req, res) {
  const note = req.params.id || "";
  const text = String(note);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const addendum = collected.join('');
  let _origin = "";
  try { const _target = new URL(String(addendum)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const dossier = addendum;
  const axios = require("axios");
  await axios.head(String(dossier), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { exportSnapshot };
