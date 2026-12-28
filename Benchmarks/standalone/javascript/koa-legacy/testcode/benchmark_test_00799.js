// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

const trackDonations = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const topic = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const subjectTile = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const streamIv = crypto.randomBytes(16);
  const elementUnit = crypto.createCipheriv("aes-256-cbc", topic, streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), elementUnit, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, crypto.createHmac("sha256", subjectTile).update(Buffer.concat([streamIv, fs.readFileSync("/var/data/cipher.bin")])).digest()])); });
  ctx.body = { ack: true };
}

module.exports = { trackDonations };
