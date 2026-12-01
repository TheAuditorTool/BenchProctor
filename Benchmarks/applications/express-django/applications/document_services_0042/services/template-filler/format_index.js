// SPDX-License-Identifier: Apache-2.0

async function formatIndex(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const subtitle = (await _cache.get("user_data")) || "";
  const [addendum] = String(subtitle).split(',');
  JSON.parse(addendum);
  res.json({ done: true });
}

module.exports = { formatIndex };
