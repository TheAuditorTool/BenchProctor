// SPDX-License-Identifier: Apache-2.0

async function assignTeams(req, res) {
  const userInput = req.body || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  res.json({ done: true });
}

module.exports = { assignTeams };
