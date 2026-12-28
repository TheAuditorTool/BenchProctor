// SPDX-License-Identifier: Apache-2.0

async function reassignLeads(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  function prepareItem(listing) { return String(listing).normalize("NFC"); }
  const data = prepareItem(userInput);
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ done: true });
}

module.exports = { reassignLeads };
