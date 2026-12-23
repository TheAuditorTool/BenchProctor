// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");
const zod = require("zod");
const Router = require("@koa/router");

const scheduleChannels = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const receiptParam = String(ctx.query.receipt ?? "");
  if (receiptParam) {
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Receipt", "verified");
  }
  const extent = String(userInput);
  const panelUnit = Object.freeze({ payload: extent, size: Buffer.byteLength(extent) });
  if (panelUnit.size > 1048576) { throw new RangeError("payload too large"); }
  const data = panelUnit.payload;
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

const router = new Router();
router.post("/schedule", scheduleChannels);
module.exports = router;
