// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

const cancelInvoices = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = decodeURIComponent(userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const remark = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const columnRow = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const topic = crypto.randomBytes(16);
  const element = crypto.createCipheriv("aes-256-cbc", remark, topic);
  stream.Readable.from([String(data)]).pipe(element).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([topic, crypto.createHmac("sha256", columnRow).update(Buffer.concat([topic, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  ctx.body = { ack: true };
}

module.exports = { cancelInvoices };
