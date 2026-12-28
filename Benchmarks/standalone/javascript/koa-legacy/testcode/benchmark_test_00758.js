// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");
const zod = require("zod");

const scheduleInvoices = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const voucherParam = String(ctx.query.voucher ?? "");
  if (voucherParam) {
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"], audience: "orders-api", issuer: "https://issuer.internal" }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Voucher", "verified");
  }
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const tokenParts = String(data).split(".");
  const element = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const chunkLine = path.basename(String(element.kid || ""));
  let topic = "";
  try { topic = fs.readFileSync("/etc/app/keys/" + chunkLine + ".pub", "utf8"); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const slot = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(topic, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!slot) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { scheduleInvoices };
