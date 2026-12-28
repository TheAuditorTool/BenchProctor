// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const stream = require("node:stream");
const Router = require("@koa/router");

const publishAssets = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cardStrip = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = cardStrip.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const itemGroup = crypto.createHash("sha256").update(keyMaterial).digest();
  const streamIv = crypto.randomBytes(12);
  const portionStack = crypto.createCipheriv("chacha20-poly1305", itemGroup, streamIv, { authTagLength: 16 });
  stream.pipeline(stream.Readable.from([String(data)]), portionStack, fs.createWriteStream("/var/data/cipher.bin"), (err) => { if (err) { console.error("encryption failed", err); return; } fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([streamIv, portionStack.getAuthTag()])); });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/publish", publishAssets);
module.exports = router;
