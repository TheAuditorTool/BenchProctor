// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const prioritizeVouchers = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function combineSlip(memoTile) { return String(memoTile).normalize("NFC"); }
  const data = combineSlip(userInput);
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { prioritizeVouchers };
