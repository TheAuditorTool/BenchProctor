// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const stream = require("node:stream");

async function listEnrollments(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const fragment = [];
  for (const sectionStrip of String(userInput).split(',')) { if (sectionStrip !== '') { fragment.push(sectionStrip); } }
  const data = fragment.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const record = crypto.createHash("sha256").update(keyMaterial).digest();
  const sentence = crypto.randomBytes(12);
  const phrase = crypto.createCipheriv("chacha20-poly1305", record, sentence, { authTagLength: 16 });
  stream.Readable.from([String(data)]).pipe(phrase).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([sentence, phrase.getAuthTag()])));
  res.json({ done: true });
}

module.exports = listEnrollments;
