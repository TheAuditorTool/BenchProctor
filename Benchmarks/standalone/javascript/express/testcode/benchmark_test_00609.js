// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function updateVendors(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const snapshot = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(snapshot)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", snapshot);
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ done: true });
}

module.exports = { updateVendors };
