// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");

async function scheduleEstimates(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const parts = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data = parts.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const strip = crypto.createHash("sha256").update(keyMaterial).digest();
  const draftPart = crypto.createHmac("sha256", strip).update("enc").digest();
  const row = crypto.createHmac("sha256", strip).update("mac").digest();
  const page = crypto.randomBytes(16);
  const rowExtent = crypto.createCipheriv("aes-256-cbc", draftPart, page);
  const elementColumn = Buffer.concat([rowExtent.update(String(data), "utf8"), rowExtent.final()]);
  const fieldUnit = crypto.createHmac("sha256", row).update(Buffer.concat([page, elementColumn])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([page, fieldUnit, elementColumn]));
  res.json({ done: true });
}

module.exports = scheduleEstimates;
