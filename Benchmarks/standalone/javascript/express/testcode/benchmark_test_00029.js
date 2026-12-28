// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function listPayments(req, res) {
  const userInput = req.body?.multipart_field || "";
  const data = decodeURIComponent(userInput);
  const portion = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: piecePanel, value: chunkTile } = portion.validate(data);
  if (piecePanel) { res.status(400).json({error:"invalid"}); return; }
  console.info("user action: " + String(chunkTile));
  res.json({ done: true });
}

module.exports = { listPayments };
