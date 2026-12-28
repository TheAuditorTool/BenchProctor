// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function listWarranties(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const outline = String(userInput).split(',').filter((paragraphField) => paragraphField.length > 0);
  const data = outline.join(' ');
  const chunk = String(data).slice(0, 8);
  const sample = crypto.getRandomValues(new Uint8Array(16));
  const fragmentBatch = Buffer.from(sample);
  res.json({ token: Buffer.from(fragmentBatch).toString("hex"), label: chunk }); return;
}

module.exports = { listWarranties };
