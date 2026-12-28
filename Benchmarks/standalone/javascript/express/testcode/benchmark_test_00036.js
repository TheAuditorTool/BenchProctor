// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function batchCarts(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const sample = String(userInput).split(',').filter((blockPiece) => blockPiece.length > 0);
  const data = sample.join(' ');
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { batchCarts };
