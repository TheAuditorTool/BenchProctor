// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");
const stream = require("node:stream");

async function showRatings(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const excerpt = String(userInput);
  let data;
  switch (excerpt.startsWith('{') ? 'json' : 'text') {
    case 'json': data = excerpt.normalize('NFC'); break;
    default: data = excerpt; break;
  }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const contentUnit = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const section = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const block = crypto.randomBytes(16);
  const entry = crypto.createCipheriv("aes-256-cbc", contentUnit, block);
  stream.Readable.from([String(data)]).pipe(entry).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([block, crypto.createHmac("sha256", section).update(Buffer.concat([block, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  res.json({ done: true });
}

module.exports = { showRatings };
