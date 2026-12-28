// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");
const Router = require("@koa/router");

const unlockSubscriptions = async (ctx) => {
  const userInput = ctx.request.body || "";
  const column = String(ctx.query.voucher ?? "");
  if (column) {
    try { jsonwebtoken.verify(String(column), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Voucher", "verified");
  }
  const memoRow = new Map([["value", String(userInput)]]);
  const data = memoRow.get("value") ?? "";
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

const router = new Router();
router.post("/subscriptions/unlock", unlockSubscriptions);
module.exports = router;
