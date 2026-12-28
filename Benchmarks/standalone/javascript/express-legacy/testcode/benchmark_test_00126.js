// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

async function detailTransfers(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = String(userInput).split(',').filter((contentEntry) => contentEntry.length > 0);
  const data = subject.join(' ');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const record = crypto.createHash("sha256").update(keyMaterial).digest();
  const strip = crypto.randomBytes(12);
  const detailTile = crypto.createCipheriv("aes-256-gcm", record, strip);
  const row = Buffer.concat([detailTile.update(String(data), "utf8"), detailTile.final()]);
  const entryUnit = detailTile.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([strip, entryUnit, row]));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/transfers/detail").post((req, res, next) => detailTransfers(req, res).catch(next));
};
