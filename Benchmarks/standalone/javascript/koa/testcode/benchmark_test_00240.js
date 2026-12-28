// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");
const stream = require("node:stream");
const Router = require("@koa/router");

const batchMenus = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fragment = String(userInput);
  let data;
  switch (fragment.startsWith('{') ? 'json' : 'text') {
    case 'json': data = fragment.normalize('NFC'); break;
    default: data = fragment; break;
  }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const blockKey = crypto.createHash("sha256").update(keyMaterial).digest();
  const contentField = crypto.randomBytes(12);
  const postingPiece = crypto.createCipheriv("chacha20-poly1305", blockKey, contentField, { authTagLength: 16 });
  stream.Readable.from([String(data)]).pipe(postingPiece).pipe(fs.createWriteStream("/var/data/cipher.bin")).on("finish", () => fs.writeFileSync("/var/data/cipher.meta", Buffer.concat([contentField, postingPiece.getAuthTag()])));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/batch", batchMenus);
module.exports = router;
