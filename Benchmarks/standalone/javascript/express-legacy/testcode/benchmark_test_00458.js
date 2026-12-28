// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const stream = require("node:stream");
const express = require("express");

async function publishTenants(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const row = new Map([["value", String(userInput)]]);
  const data = row.get("value") ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const partUnit = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const entryPanel = crypto.createCipheriv("aes-256-gcm", partUnit, streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), entryPanel, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, entryPanel.getAuthTag()])); });
  res.json({ done: true });
}

const router = express.Router();
router.post("/publish", (req, res, next) => publishTenants(req, res).catch(next));
module.exports = router;
