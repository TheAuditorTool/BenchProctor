// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");
const stream = require("node:stream");

const rescheduleDevices = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const extent = crypto.randomBytes(12);
  const pieceLot = crypto.createCipheriv("chacha20-poly1305", blockKey, extent, { authTagLength: 16 });
  stream.Readable.from([String(data)]).pipe(pieceLot).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([extent, pieceLot.getAuthTag()])));
  ctx.body = { ack: true };
}

module.exports = rescheduleDevices;
