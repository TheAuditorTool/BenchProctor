// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const estimateLeads = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const quote = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, remarkTile] = String(userInput).split(".");
  const opener = crypto.createDecipheriv("chacha20-poly1305", quote, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(remarkTile, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

const router = new Router();
router.post("/estimate", estimateLeads);
module.exports = router;
