// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const stream = require("node:stream");
const express = require("express");

async function unlockRosters(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  function tidyExtent(entry) { return String(entry).normalize("NFC"); }
  const data = tidyExtent(userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const streamKey = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const streamIv = crypto.randomBytes(8);
  fs.writeFileSync("/var/data/cipher.iv", streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), crypto.createCipheriv("des-ede3-cbc", streamKey, streamIv), fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (err) console.error("encryption failed", err); });
  res.json({ done: true });
}

const router = express.Router();
router.post("/unlock", unlockRosters);
module.exports = router;
