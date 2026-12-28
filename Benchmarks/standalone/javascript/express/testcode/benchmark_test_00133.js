// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

async function tallyBadges(req, res) {
  const userInput = req.headers.origin || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const chunk = crypto.createHash("sha256").update(keyMaterial).digest();
  const portionExtent = crypto.createHmac("sha256", chunk).update("enc").digest();
  const slot = crypto.createHmac("sha256", chunk).update("mac").digest();
  const stripStack = crypto.randomBytes(16);
  const textBatch = crypto.createCipheriv("aes-256-cbc", portionExtent, stripStack);
  const quoteCard = Buffer.concat([textBatch.update(String(data), "utf8"), textBatch.final()]);
  const memoStrip = crypto.createHmac("sha256", slot).update(Buffer.concat([stripStack, quoteCard])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([stripStack, memoStrip, quoteCard]));
  res.json({ done: true });
}

module.exports = tallyBadges;
