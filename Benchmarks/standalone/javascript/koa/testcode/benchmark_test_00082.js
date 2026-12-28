// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");
const Router = require("@koa/router");

const tallyShifts = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const notice = String(userInput).split(',').filter((rowLine) => rowLine.length > 0);
  const data = notice.join(' ');
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const quote = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, outlinePanel] = String(data).split(".");
  const opener = crypto.createDecipheriv("chacha20-poly1305", quote, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(outlinePanel, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

const router = new Router();
router.post("/shifts/tally", tallyShifts);
module.exports = router;
