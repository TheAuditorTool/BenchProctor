// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function publishLedger(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const summary = (await _cache.get("user_data")) || "";
  const grievance = [String(summary), ""].filter((item) => item.length > 0)[0] ?? "";
  const _record = JSON.parse(grievance);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { publishLedger };
