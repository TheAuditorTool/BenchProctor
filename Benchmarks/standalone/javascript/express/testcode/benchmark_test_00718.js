// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");
const express = require("express");

async function pauseCredits(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const streamKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const sealer = crypto.createCipheriv("chacha20-poly1305", streamKey, streamIv, { authTagLength: 16 });
  stream.pipeline(stream.Readable.from([String(data)]), sealer, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (!err) fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, sealer.getAuthTag()])); });
  res.json({ done: true });
}

const router = express.Router();
router.post("/pause", pauseCredits);
module.exports = router;
