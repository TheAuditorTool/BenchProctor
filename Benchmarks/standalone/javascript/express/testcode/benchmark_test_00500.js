// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function createPledges(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((columnPiece) => columnPiece.trim()).join(",");
  const piece = parseFloat(String(data));
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(piece));
  res.json({ done: true });
}

module.exports = createPledges;
