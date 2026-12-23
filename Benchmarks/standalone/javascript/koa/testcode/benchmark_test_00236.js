// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");
const Router = require("@koa/router");

const activateCourses = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const receiptParam = String(ctx.query.receipt ?? "");
  if (receiptParam) {
    const phrase = path.basename(String(jsonwebtoken.decode(String(receiptParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/" + phrase + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Receipt", "verified");
  }
  const data = [String(userInput), ""].filter((headingTile) => headingTile.length > 0)[0] ?? "";
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

const router = new Router();
router.post("/activate", activateCourses);
module.exports = router;
