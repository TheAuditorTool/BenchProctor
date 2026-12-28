// SPDX-License-Identifier: Apache-2.0

async function exportPartner(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const heading = (await _cache.get("user_data")) || "";
  const _input = String(heading);
  let handshake;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': handshake = _input.normalize('NFC'); break;
    default: handshake = _input; break;
  }
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const preface = destinations.get(String(handshake));
  if (preface === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  const outbound = { method: "get", url: String(preface), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { exportPartner };
