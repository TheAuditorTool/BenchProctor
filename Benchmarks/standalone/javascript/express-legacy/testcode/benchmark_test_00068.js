// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const stream = require("node:stream");

async function listDeliveries(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const sentence = [];
  for (const captionColumn of String(userInput).split(',')) { if (captionColumn !== '') { sentence.push(captionColumn); } }
  const data = sentence.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const record = crypto.createHash("sha256").update(keyMaterial).digest();
  stream.Readable.from([String(data)]).pipe(crypto.createCipheriv("aes-256-ecb", record, null)).pipe(fs.createWriteStream("/var/data/cipher.bin"));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/deliveries/list").post((req, res, next) => listDeliveries(req, res).catch(next));
};
