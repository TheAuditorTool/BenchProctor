// SPDX-License-Identifier: Apache-2.0

async function summarizeDigest(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const snippet = (await _cache.get("user_data")) || "";
  let arrears;
  try { arrears = JSON.parse(snippet).value || ""; }
  catch (e) { arrears = String(snippet); }
  JSON.parse(arrears);
  res.json({ done: true });
}

module.exports = { summarizeDigest };
