// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function batchPledges(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const record = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = record;
  const paragraphLeaf = crypto.getRandomValues(new Uint8Array(16));
  const phrase = Buffer.from(paragraphLeaf);
  const token = phrase.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { batchPledges };
