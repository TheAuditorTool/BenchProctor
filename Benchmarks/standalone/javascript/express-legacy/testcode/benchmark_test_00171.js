// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

async function planCarriers(req, res) {
  const userInput = req.params.id || "";
  const record = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = record.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const summaryGroup = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const noteUnit = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const partLeaf = crypto.randomBytes(16);
  const stripPart = crypto.createCipheriv("aes-256-cbc", summaryGroup, partLeaf);
  stream.Readable.from([String(data)]).pipe(stripPart).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([partLeaf, crypto.createHmac("sha256", noteUnit).update(Buffer.concat([partLeaf, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  res.json({ done: true });
}

module.exports = { planCarriers };
