// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

async function transferExpenses(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const strip = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = strip.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const captionTile = crypto.createHash("sha256").update(keyMaterial).digest();
  const quotePart = crypto.randomBytes(12);
  const topicField = crypto.createCipheriv("chacha20-poly1305", captionTile, quotePart, { authTagLength: 16 });
  stream.Readable.from([String(data)]).pipe(topicField).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([quotePart, topicField.getAuthTag()])));
  res.json({ done: true });
}

module.exports = { transferExpenses };
