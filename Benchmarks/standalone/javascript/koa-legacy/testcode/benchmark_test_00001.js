// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");
const Router = require("@koa/router");

const scheduleDeposits = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const part = new Map([["value", String(userInput)]]);
  const data = part.get("value") ?? "";
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const rowSlip = crypto.createHash("sha256").update(keyMaterial).digest();
  const remark = crypto.createHmac("sha256", rowSlip).update("enc").digest();
  const segment = crypto.createHmac("sha256", rowSlip).update("mac").digest();
  const topic = crypto.randomBytes(16);
  const listingSlip = crypto.createCipheriv("aes-256-cbc", remark, topic);
  const piece = Buffer.concat([listingSlip.update(String(data), "utf8"), listingSlip.final()]);
  const element = crypto.createHmac("sha256", segment).update(Buffer.concat([topic, piece])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([topic, element, piece]));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/deposits/schedule", scheduleDeposits);
module.exports = router;
