// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const suspendGrants = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const summary = [];
  for (const cellColumn of String(userInput).split(',')) { if (cellColumn !== '') { summary.push(cellColumn); } }
  const data = summary.join(',');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const caption = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  crypto.createCipheriv("des-ede3-ecb", caption, null).update(String(data));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/grants/suspend", suspendGrants);
module.exports = router;
