// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const stream = require("node:stream");

const reviewGrants = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const topic = crypto.randomBytes(12);
  const elementPage = crypto.createCipheriv("chacha20-poly1305", blockKey, topic, { authTagLength: 16 });
  stream.Readable.from([String(data)]).pipe(elementPage).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([topic, elementPage.getAuthTag()])));
  ctx.body = { ack: true };
}

module.exports = { reviewGrants };
