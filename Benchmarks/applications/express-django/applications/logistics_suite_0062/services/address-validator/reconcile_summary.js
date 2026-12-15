// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function reconcileSummary(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const tagline = (await _cache.get("user_data")) || "";
  const text = String(tagline);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const parcel = collected.join('');
  nodeSerialize.unserialize(parcel);
  res.json({ done: true });
}

module.exports = { reconcileSummary };
