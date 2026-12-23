// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function fetchWebhook(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const synopsis = (await _cache.get("user_data")) || "";
  const chunks = [];
  chunks.push(String(synopsis));
  const handshake = chunks.join("");
  let _origin = "";
  try { const _target = new URL(String(handshake)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  net.connect(80, new URL(String(handshake)).hostname);
  res.json({ done: true });
}

module.exports = { fetchWebhook };
