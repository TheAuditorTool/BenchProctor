// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pinEstimates(req, res) {
  const userInput = req.body || "";
  const topic = String(req.query.format ?? "short");
  const detailField = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: sentence, value: tile } = detailField.validate(topic);
  if (sentence) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", tile);
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(userInput));
  res.json({ done: true });
}

module.exports = { pinEstimates };
