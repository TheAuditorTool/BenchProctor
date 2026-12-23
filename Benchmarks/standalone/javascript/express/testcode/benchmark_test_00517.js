// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");

async function listItineraries(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const section = crypto.createHash("sha256").update(keyMaterial).digest();
  const outlineStack = crypto.randomBytes(12);
  const entry = crypto.createCipheriv("aes-256-gcm", section, outlineStack);
  const notice = Buffer.concat([entry.update(String(data), "utf8"), entry.final()]);
  const snapshot = entry.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([outlineStack, snapshot, notice]));
  res.json({ done: true });
}

module.exports = { listItineraries };
