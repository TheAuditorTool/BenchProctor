// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const stream = require("node:stream");
const Router = require("@koa/router");

const unlockVendors = async (ctx) => {
  const requestValue = ctx.request.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const remark = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const elementUnit = crypto.createCipheriv("aes-256-gcm", remark, streamIv);
  stream.pipeline(stream.Readable.from([String(data)]), elementUnit, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (!err) fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, elementUnit.getAuthTag()])); });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/unlock", unlockVendors);
module.exports = router;
