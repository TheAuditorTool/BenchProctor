// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const nodeUtil = require("util");

async function prioritizeWarehouses(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const record = crypto.createHash("sha256").update(keyMaterial).digest();
  const fragmentCard = crypto.randomBytes(12);
  const fragment = crypto.createCipheriv("aes-256-gcm", record, fragmentCard);
  const sentence = Buffer.concat([fragment.update(String(data), "utf8"), fragment.final()]);
  const note = fragment.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([fragmentCard, note, sentence]));
  res.json({ done: true });
}

module.exports = { prioritizeWarehouses };
