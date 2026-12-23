// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function transferMilestones(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const tile = [];
  for (const subjectBatch of String(userInput).split(',')) { if (subjectBatch !== '') { tile.push(subjectBatch); } }
  const data = tile.join(',');
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  res.json({ done: true });
}

module.exports = { transferMilestones };
