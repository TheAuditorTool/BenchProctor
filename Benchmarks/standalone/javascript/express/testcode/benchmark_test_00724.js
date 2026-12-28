// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function resumeDeliveries(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const sample = userInput;
  const data = (sample && sample.length > 0) ? sample : 'default';
  const paragraphTile = crypto.getRandomValues(new Uint8Array(16));
  const columnPiece = Buffer.from(paragraphTile);
  const token = columnPiece.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { resumeDeliveries };
