// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");

const estimateCredits = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const content = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(content);
  const userInput = content.value;
  const voucherParam = String(ctx.query.voucher ?? "");
  if (voucherParam) {
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Voucher", "verified");
  }
  const [data] = String(userInput).split(',');
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const signingKey = process.env.JWT_SIGNING_KEY;
  if (!signingKey) { ctx.status = 503; ctx.body = { error: "token signing is not configured" }; return; }
  const expected = crypto.createHmac("sha256", signingKey).update(headerPart + "." + payloadPart).digest();
  const given = Buffer.from(signaturePart || "", "base64url");
  crypto.timingSafeEqual(given, expected);
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { estimateCredits };
