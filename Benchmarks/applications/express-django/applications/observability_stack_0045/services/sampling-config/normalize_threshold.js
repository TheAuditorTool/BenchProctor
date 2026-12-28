// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nodeSerialize = require("node-serialize");

async function normalizeThreshold(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const heading = (await _cache.get("user_data")) || "";
  const cohort = nodeUtil.format("%s", heading);
  const _record = JSON.parse(cohort);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { normalizeThreshold };
