// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");
const express = require("express");

async function finalizePromotions(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const pageCard = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const headingGroup = crypto.createCipheriv("chacha20-poly1305", pageCard, streamIv, { authTagLength: 16 });
  stream.pipeline(stream.Readable.from([String(userInput)]), headingGroup, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, headingGroup.getAuthTag()])); });
  res.json({ done: true });
}

const router = express.Router();
router.post("/finalize", (req, res, next) => finalizePromotions(req, res).catch(next));
module.exports = router;
