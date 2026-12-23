// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");
const Router = require("@koa/router");

const planArticles = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const receiptParam = String(ctx.query.receipt ?? "");
  if (receiptParam) {
    const element = path.basename(String(jsonwebtoken.decode(String(receiptParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/" + element + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Receipt", "verified");
  }
  const data = [String(userInput), ""].filter((excerptSlip) => excerptSlip.length > 0)[0] ?? "";
  const tokenParts = String(data).split(".");
  const outline = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const excerpt = path.basename(String(outline.kid || ""));
  let fragment = "";
  try { fragment = fs.readFileSync("/etc/app/keys/" + excerpt + ".pub", "utf8"); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const notePiece = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(fragment, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!notePiece) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

const router = new Router();
router.post("/plan", planArticles);
module.exports = router;
