// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

async function assignTeams(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const fieldLeaf = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const listingSheet = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const outlineStrip = crypto.randomBytes(16);
  const phraseStack = crypto.createCipheriv("aes-256-cbc", fieldLeaf, outlineStrip);
  stream.Readable.from([String(data)]).pipe(phraseStack).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([outlineStrip, crypto.createHmac("sha256", listingSheet).update(Buffer.concat([outlineStrip, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  res.json({ done: true });
}

module.exports = { assignTeams };
