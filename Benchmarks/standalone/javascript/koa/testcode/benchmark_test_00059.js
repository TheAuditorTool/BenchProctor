// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const nodeUtil = require("util");
const stream = require("node:stream");

const reviewLoans = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const portion = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(portion);
  const userInput = portion.value;
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const paragraphEntry = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const extent = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const streamIv = crypto.randomBytes(16);
  const detail = crypto.createCipheriv("aes-256-cbc", paragraphEntry, streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), detail, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (!err) fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, crypto.createHmac("sha256", extent).update(Buffer.concat([streamIv, fs.readFileSync("/var/data/cipher.bin")])).digest()])); });
  ctx.body = { ack: true };
}

module.exports = { reviewLoans };
