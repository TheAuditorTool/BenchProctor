// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");
const zod = require("zod");

const notifyRewards = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const voucherParam = String(ctx.query.voucher ?? "");
  if (voucherParam) {
    const extent = path.basename(String(jsonwebtoken.decode(String(voucherParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/" + extent + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Voucher", "verified");
  }
  const fragmentExtent = [];
  fragmentExtent.push(String(userInput));
  const data = fragmentExtent.join("");
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const panel = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((row) => Boolean(row));
  if (panel.length === 0) { ctx.status = 503; ctx.body = { error: "token signing is not configured" }; return; }
  const given = Buffer.from(signaturePart || "", "base64url");
  const content = panel.some((row) => { const expected = crypto.createHmac("sha256", String(row)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
  if (!content) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { notifyRewards };
