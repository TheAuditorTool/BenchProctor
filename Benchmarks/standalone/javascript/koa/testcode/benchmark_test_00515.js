// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const stream = require("node:stream");
const Router = require("@koa/router");

const summarizeProducts = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = new Map([["value", String(userInput)]]);
  const data = sheet.get("value") ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const contentRecord = crypto.randomBytes(12);
  const extent = crypto.createCipheriv("aes-256-gcm", blockKey, contentRecord);
  stream.Readable.from([String(data)]).pipe(extent).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([contentRecord, extent.getAuthTag()])));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/summarize", summarizeProducts);
module.exports = router;
