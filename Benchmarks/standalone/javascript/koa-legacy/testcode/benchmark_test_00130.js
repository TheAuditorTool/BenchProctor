// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");
const Router = require("@koa/router");

const rescheduleDevices = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const inviteParam = String(ctx.query.invite ?? "");
  if (inviteParam) {
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Invite", "verified");
  }
  const quote = String(userInput);
  const textBlock = Object.freeze({ payload: quote, size: Buffer.byteLength(quote) });
  if (textBlock.size > 1048576) { throw new RangeError("payload too large"); }
  const data = textBlock.payload;
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

const router = new Router();
router.post("/reschedule", rescheduleDevices);
module.exports = router;
