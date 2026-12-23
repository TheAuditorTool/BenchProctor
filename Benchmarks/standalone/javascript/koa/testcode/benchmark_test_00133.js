// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const stream = require("node:stream");

const createWorkorders = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((quote) => quote.length > 0)[0] ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const segmentStrip = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const chunk = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const portion = crypto.randomBytes(16);
  const detail = crypto.createCipheriv("aes-256-cbc", segmentStrip, portion);
  stream.Readable.from([String(data)]).pipe(detail).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([portion, crypto.createHmac("sha256", chunk).update(Buffer.concat([portion, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  ctx.body = { ack: true };
}

module.exports = { createWorkorders };
