// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const express = require("express");

async function summarizeBalances(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const record = [];
  for (const sentenceCard of String(userInput).split(',')) { if (sentenceCard !== '') { record.push(sentenceCard); } }
  const data = record.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const title = crypto.createHash("sha256").update(keyMaterial).digest();
  const phrase = crypto.createHmac("sha256", title).update("enc").digest();
  const sentence = crypto.createHmac("sha256", title).update("mac").digest();
  const topicItem = crypto.randomBytes(16);
  const fragment = crypto.createCipheriv("aes-256-cbc", phrase, topicItem);
  const note = Buffer.concat([fragment.update(String(data), "utf8"), fragment.final()]);
  const page = crypto.createHmac("sha256", sentence).update(Buffer.concat([topicItem, note])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([topicItem, page, note]));
  res.json({ done: true });
}

const router = express.Router();
router.post("/summarize", (req, res, next) => summarizeBalances(req, res).catch(next));
module.exports = router;
