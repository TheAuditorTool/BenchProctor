// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");
const stream = require("node:stream");
const Router = require("@koa/router");

const activateTasks = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = new Map([["value", String(userInput)]]);
  const data = portion.get("value") ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  stream.Readable.from([String(data)]).pipe(crypto.createCipheriv("aes-256-ecb", blockKey, null)).pipe(fs.createWriteStream("/var/data/cipher.bin"));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/tasks/activate", activateTasks);
module.exports = router;
