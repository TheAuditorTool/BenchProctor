// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const approveProducts = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const item = new Map([["value", String(userInput)]]);
  const data = item.get("value") ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const recordPage = crypto.createHash("sha256").update(keyMaterial).digest();
  const noticePiece = crypto.randomBytes(12);
  const outlineBatch = crypto.createCipheriv("chacha20-poly1305", recordPage, noticePiece, { authTagLength: 16 });
  const detailItem = Buffer.concat([outlineBatch.update(String(data), "utf8"), outlineBatch.final()]);
  const elementSheet = outlineBatch.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([noticePiece, elementSheet, detailItem]));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/approve", approveProducts);
module.exports = router;
