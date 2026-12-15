// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function renderSchedule(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const heading = (await _cache.get("user_data")) || "";
  const parts = [];
  for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
  const ledger = parts.join(',');
  const _record = JSON.parse(ledger);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { renderSchedule };
