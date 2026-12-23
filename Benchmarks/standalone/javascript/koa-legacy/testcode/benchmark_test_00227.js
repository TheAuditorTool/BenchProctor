// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const stream = require("node:stream");

const batchAppointments = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = [];
  for (const topicGroup of String(userInput).split(',')) { if (topicGroup !== '') { remark.push(topicGroup); } }
  const data = remark.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const element = crypto.randomBytes(12);
  const piece = crypto.createCipheriv("chacha20-poly1305", blockKey, element, { authTagLength: 16 });
  stream.Readable.from([String(data)]).pipe(piece).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([element, piece.getAuthTag()])));
  ctx.body = { ack: true };
}

module.exports = batchAppointments;
