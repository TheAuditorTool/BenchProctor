// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function publishMembership(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const synopsis = (await _cache.get("user_data")) || "";
  const payload = { get value() { return synopsis; } };
  const transcript = payload.value;
  nodeSerialize.unserialize(transcript);
  res.json({ done: true });
}

module.exports = { publishMembership };
