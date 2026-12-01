// SPDX-License-Identifier: Apache-2.0

async function verifyAlert(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const memo = (await _cache.get("user_data")) || "";
  const formData = Object.freeze({ payload: memo });
  const cohort = formData.payload;
  JSON.parse(cohort);
  res.json({ done: true });
}

module.exports = { verifyAlert };
