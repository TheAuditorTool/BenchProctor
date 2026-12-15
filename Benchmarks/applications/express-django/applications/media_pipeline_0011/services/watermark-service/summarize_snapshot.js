// SPDX-License-Identifier: Apache-2.0

async function summarizeSnapshot(req, res) {
  const { createClient } = require("redis");
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const memo = (await _cache.get("user_data")) || "";
  const trim = (v) => String(v).trim();
  const rendition = trim(memo);
  const montage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(rendition));
  const axios = require("axios");
  await axios.post(String(montage), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { summarizeSnapshot };
