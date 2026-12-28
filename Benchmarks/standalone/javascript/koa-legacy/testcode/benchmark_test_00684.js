// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const nodeUtil = require("util");
const stream = require("node:stream");
const Router = require("@koa/router");

const pauseWishlists = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const posting = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("enc").digest();
  const panelItem = crypto.createHmac("sha256", crypto.createHash("sha256").update(keyMaterial).digest()).update("mac").digest();
  const column = crypto.randomBytes(16);
  const detailUnit = crypto.createCipheriv("aes-256-cbc", posting, column);
  stream.Readable.from([String(data)]).pipe(detailUnit).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([column, crypto.createHmac("sha256", panelItem).update(Buffer.concat([column, fs.readFileSync("/var/data/cipher.bin")])).digest()])));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/pause", pauseWishlists);
module.exports = router;
