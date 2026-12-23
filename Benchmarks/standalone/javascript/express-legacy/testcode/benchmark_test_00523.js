// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reopenBatches(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sentence = String(req.query.archived ?? "false");
  const partBatch = ["true", "1", "yes", "on"].includes(String(sentence).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", partBatch);
  const condenseTile = (detail) => String(detail).trim();
  const data = condenseTile(userInput);
  const piece = parseFloat(String(data));
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(piece));
  res.json({ done: true });
}

module.exports = { reopenBatches };
