// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");
const stream = require("node:stream");
const Router = require("@koa/router");

const rateFacilities = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const memo = String(userInput);
  const fieldRow = [];
  let memoEntry = 0;
  while (memoEntry < memo.length) { fieldRow.push(memo.slice(memoEntry, memoEntry + 4096)); memoEntry += 4096; }
  const data = fieldRow.join('');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const clauseRow = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const fieldGroup = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const titleSheet = crypto.randomBytes(16);
  const phraseField = crypto.createCipheriv("aes-256-cbc", clauseRow, titleSheet);
  stream.Readable.from([String(data)]).pipe(phraseField).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([titleSheet, crypto.createHmac("sha256", fieldGroup).update(Buffer.concat([titleSheet, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/rate", rateFacilities);
module.exports = router;
