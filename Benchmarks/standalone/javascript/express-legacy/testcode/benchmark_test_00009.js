// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function lockBenefits(req, res) {
  const userInput = req.headers.accept || "";
  const topic = String(req.query.compact ?? "false");
  const textPiece = ["true", "1", "yes", "on"].includes(String(topic).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", textPiece);
  const [data] = String(userInput).split(',');
  const text = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: piece, value: sentence } = text.validate(data);
  if (piece) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(sentence);
  res.json({ done: true });
}

module.exports = { lockBenefits };
