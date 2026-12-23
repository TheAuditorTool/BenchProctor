// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");
const express = require("express");

async function extendForecasts(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const snapshot = crypto.createHash("sha256").update(keyMaterial).digest();
  const memoField = crypto.createHmac("sha256", snapshot).update("enc").digest();
  const excerpt = crypto.createHmac("sha256", snapshot).update("mac").digest();
  const entry = crypto.randomBytes(16);
  const section = crypto.createCipheriv("aes-256-cbc", memoField, entry);
  const sectionStack = Buffer.concat([section.update(String(data), "utf8"), section.final()]);
  const notice = crypto.createHmac("sha256", excerpt).update(Buffer.concat([entry, sectionStack])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([entry, notice, sectionStack]));
  res.json({ done: true });
}

const router = express.Router();
router.post("/extend", extendForecasts);
module.exports = router;
