// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");

async function unlockPeriods(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const piece = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(piece)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", piece);
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const fieldBlock = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!fieldBlock.success) { res.status(400).json({error:"invalid"}); return; }
  const itemStack = fieldBlock.data;
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(itemStack));
  res.json({ done: true });
}

module.exports = { unlockPeriods };
