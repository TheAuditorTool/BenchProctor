// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function reserveKits(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const card = userInput;
  const data = (card && card.length > 0) ? card : 'default';
  const fingerprint = crypto.createHash("blake2b512").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

module.exports = { reserveKits };
