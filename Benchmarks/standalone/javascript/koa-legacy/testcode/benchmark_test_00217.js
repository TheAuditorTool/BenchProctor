// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const extendPickups = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const caption = zod.z.string().safeParse(requestValue);
  const userInput = caption.success ? caption.data : requestValue;
  const cellColumn = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = cellColumn;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const topic = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", topic, null).update(String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/pickups/extend", extendPickups);
module.exports = router;
