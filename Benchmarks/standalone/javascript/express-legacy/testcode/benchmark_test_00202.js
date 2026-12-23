// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reviewVehicles(req, res) {
  const userInput = req.body || "";
  const piece = String(req.query.format ?? "short");
  const tileCard = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: sentence, value: text } = tileCard.validate(piece);
  if (sentence) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", text);
  const topic = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: portionPage, value: detail } = topic.validate(userInput);
  if (portionPage) { res.status(400).json({error:"invalid"}); return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(detail));
  res.json({ done: true });
}

module.exports = { reviewVehicles };
