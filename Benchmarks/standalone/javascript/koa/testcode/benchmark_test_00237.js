// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const suspendDeposits = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = decodeURIComponent(userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const extent = crypto.createHash("sha256").update(keyMaterial).digest();
  const topicBlock = crypto.randomBytes(12);
  const quote = crypto.createCipheriv("aes-256-gcm", extent, topicBlock);
  const chunk = Buffer.concat([quote.update(String(data), "utf8"), quote.final()]);
  const detail = quote.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([topicBlock, detail, chunk]));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/suspend", suspendDeposits);
module.exports = router;
