// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function mergeManifest(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const excerpt = (await _cache.get("user_data")) || "";
  const parts = [];
  for (const token of String(excerpt).split(',')) { if (token !== '') { parts.push(token); } }
  const summary = parts.join(',');
  net.connect(80, new URL(String(summary)).hostname);
  res.json({ done: true });
}

module.exports = { mergeManifest };
