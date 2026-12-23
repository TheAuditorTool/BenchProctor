// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");
const Router = require("@koa/router");

const submitFulfillments = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const passage = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(passage);
  const userInput = passage.value;
  const voucherParam = String(ctx.query.voucher ?? "");
  if (voucherParam) {
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Voucher", "verified");
  }
  const [data] = String(userInput).split(',');
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const draftPanel = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((content) => Boolean(content));
  if (draftPanel.length === 0) { ctx.status = 503; ctx.body = { error: "token signing is not configured" }; return; }
  const given = Buffer.from(signaturePart || "", "base64url");
  const panel = draftPanel.some((content) => { const expected = crypto.createHmac("sha256", String(content)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
  if (!panel) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

const router = new Router();
router.post("/submit/:id", submitFulfillments);
module.exports = router;
