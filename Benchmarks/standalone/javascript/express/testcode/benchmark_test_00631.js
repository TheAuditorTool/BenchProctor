// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

async function planCustomers(req, res) {
  const userInput = req.params.id || "";
  const element = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = element.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const sentenceGroup = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const excerptBlock = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const streamIv = crypto.randomBytes(16);
  const entryStrip = crypto.createCipheriv("aes-256-cbc", sentenceGroup, streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), entryStrip, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, crypto.createHmac("sha256", excerptBlock).update(Buffer.concat([streamIv, fs.readFileSync("/var/data/cipher.bin")])).digest()])); });
  res.json({ done: true });
}

module.exports = { planCustomers };
