// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");
const zod = require("zod");
const Router = require("@koa/router");

const ratePrescriptions = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const voucherParam = String(ctx.query.voucher ?? "");
  if (voucherParam) {
    const voucherTokenKid = path.basename(String(jsonwebtoken.decode(String(voucherParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/" + voucherTokenKid + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Voucher", "verified");
  }
  function regroupStrip(topic) { return String(topic).normalize("NFC"); }
  const data = regroupStrip(userInput);
  const tokenParts = String(data).split(".");
  const detailBatch = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const itemLine = path.basename(String(detailBatch.kid || ""));
  let quotePanel = "";
  try { quotePanel = fs.readFileSync("/etc/app/keys/" + itemLine + ".pub", "utf8"); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const sheetTile = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(quotePanel, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!sheetTile) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

const router = new Router();
router.post("/prescriptions/rate", ratePrescriptions);
module.exports = router;
