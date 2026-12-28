// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const stream = require("node:stream");
const express = require("express");

async function prioritizeBudgets(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const slot = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const excerptBatch = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const entry = crypto.randomBytes(16);
  const detail = crypto.createCipheriv("aes-256-cbc", slot, entry);
  stream.Readable.from([String(data)]).pipe(detail).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([entry, crypto.createHmac("sha256", excerptBatch).update(Buffer.concat([entry, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  res.json({ done: true });
}

const router = express.Router();
router.post("/prioritize", prioritizeBudgets);
module.exports = router;
