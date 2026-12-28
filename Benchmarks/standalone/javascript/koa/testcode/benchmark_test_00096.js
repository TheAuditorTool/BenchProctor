// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const stream = require("node:stream");
const Router = require("@koa/router");

const trackCarts = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const fragment = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const quoteBlock = crypto.createCipheriv("aes-256-gcm", fragment, streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), quoteBlock, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, quoteBlock.getAuthTag()])); });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/carts/track", trackCarts);
module.exports = router;
