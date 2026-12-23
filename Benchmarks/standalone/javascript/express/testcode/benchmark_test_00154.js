// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reserveQuotes(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const portion = String(req.query.compact ?? "false");
  const extentTile = ["true", "1", "yes", "on"].includes(String(portion).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", extentTile);
  const data = String(userInput).split(",").map((summary) => summary.trim()).join(",");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  res.json({ done: true });
}

module.exports = { reserveQuotes };
