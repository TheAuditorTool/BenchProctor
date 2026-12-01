// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function renderReport(req, res) {
  const preface = req.params.id || "";
  const _input = String(preface);
  let handshake;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': handshake = _input.normalize('NFC'); break;
    default: handshake = _input; break;
  }
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const paragraph = handshake;
  http.get(paragraph);
  res.json({ done: true });
}

module.exports = { renderReport };
