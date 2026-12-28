// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");

async function detailQuotes(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const element = crypto.createHash("sha256").update(keyMaterial).digest();
  const extentTile = crypto.randomBytes(12);
  const sheet = crypto.createCipheriv("aes-256-gcm", element, extentTile);
  stream.Readable.from([String(data)]).pipe(sheet).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([extentTile, sheet.getAuthTag()])));
  res.json({ done: true });
}

module.exports = { detailQuotes };
