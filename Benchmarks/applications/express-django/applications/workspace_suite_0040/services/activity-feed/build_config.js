// SPDX-License-Identifier: Apache-2.0

async function buildConfig(req, res) {
  const snippet = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const _input = String(snippet);
  let note;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': note = _input.normalize('NFC'); break;
    default: note = _input; break;
  }
  let _origin = "";
  try { const _target = new URL(String(note)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const citation = note;
  const axios = require("axios");
  const outbound = { method: "get", url: String(citation), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { buildConfig };
