// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const tallyPrograms = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const detail = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
  const [ivHex, sealedHex] = String(userInput).split(".");
  const opener = crypto.createDecipheriv("des-ede3-cbc", detail, Buffer.from(ivHex, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

const router = new Router();
router.post("/tally", tallyPrograms);
module.exports = router;
