// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const reserveWorkorders = async (ctx) => {
  const userInput = ctx.params.id || "";
  const data = `${userInput}`;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const part = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", part, null).update(String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reserve/:id", reserveWorkorders);
module.exports = router;
