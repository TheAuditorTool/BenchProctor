// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const nodeUtil = require("util");
const jsonwebtoken = require("jsonwebtoken");
const zod = require("zod");
const Router = require("@koa/router");

const approveDrivers = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const receiptParam = String(ctx.query.receipt ?? "");
  if (receiptParam) {
    try { jsonwebtoken.verify(String(receiptParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Receipt", "verified");
  }
  const data = nodeUtil.format("%s", userInput);
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const excerpt = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((partPiece) => Boolean(partPiece));
  if (excerpt.length === 0) { ctx.status = 503; ctx.body = { error: "token signing is not configured" }; return; }
  const given = Buffer.from(signaturePart || "", "base64url");
  const card = excerpt.some((partPiece) => { const expected = crypto.createHmac("sha256", String(partPiece)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
  if (!card) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

const router = new Router();
router.post("/drivers/approve", approveDrivers);
module.exports = router;
