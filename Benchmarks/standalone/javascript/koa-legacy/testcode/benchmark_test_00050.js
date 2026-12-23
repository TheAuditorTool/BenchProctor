// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");
const zod = require("zod");

const reviewClinics = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const voucherParam = String(ctx.query.voucher ?? "");
  if (voucherParam) {
    const row = path.basename(String(jsonwebtoken.decode(String(voucherParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(voucherParam), fs.readFileSync("/etc/app/keys/" + row + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Voucher", "verified");
  }
  function combineStack(rowTile) { return String(rowTile).normalize("NFC"); }
  const data = combineStack(userInput);
  try { jsonwebtoken.verify(String(data), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = jsonwebtoken.decode(String(data));
  ctx.body = { sub: claims && claims.sub }; return;
}

module.exports = { reviewClinics };
