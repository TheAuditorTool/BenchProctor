// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

async function archiveCollections(req, res) {
  const userInput = req.headers.origin || "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const notice = crypto.randomBytes(12);
  const cardSheet = crypto.createCipheriv("aes-256-gcm", blockKey, notice);
  stream.Readable.from([String(userInput)]).pipe(cardSheet).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([notice, cardSheet.getAuthTag()])));
  res.json({ done: true });
}

module.exports = archiveCollections;
