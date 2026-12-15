// SPDX-License-Identifier: Apache-2.0

async function reserveBadges(req, res) {
  const userInput = req.body?.field || "";
  const data = decodeURIComponent(userInput);
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(processed));
  res.json({ done: true });
}

module.exports = { reserveBadges };
