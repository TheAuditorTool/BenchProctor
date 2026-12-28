// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");
const Router = require("@koa/router");

const prioritizePartners = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const snapshot = String(userInput);
  const detailExtent = [];
  let item = 0;
  while (item < snapshot.length) { detailExtent.push(snapshot.slice(item, item + 4096)); item += 4096; }
  const data = detailExtent.join('');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const titleRecord = crypto.randomBytes(12);
  const quoteUnit = crypto.createCipheriv("aes-256-gcm", blockKey, titleRecord);
  stream.Readable.from([String(data)]).pipe(quoteUnit).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([titleRecord, quoteUnit.getAuthTag()])));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/partners/prioritize", prioritizePartners);
module.exports = router;
