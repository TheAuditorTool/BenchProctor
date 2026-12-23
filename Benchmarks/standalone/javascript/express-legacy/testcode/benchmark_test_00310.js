// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const stream = require("node:stream");

async function trackReservations(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const page = crypto.createHash("sha256").update(keyMaterial).digest();
  const sampleField = crypto.randomBytes(12);
  const title = crypto.createCipheriv("chacha20-poly1305", page, sampleField, { authTagLength: 16 });
  stream.Readable.from([String(userInput)]).pipe(title).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([sampleField, title.getAuthTag()])));
  res.json({ done: true });
}

module.exports = { trackReservations };
