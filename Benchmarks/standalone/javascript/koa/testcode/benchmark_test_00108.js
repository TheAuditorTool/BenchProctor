// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");

const closeVouchers = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const inviteParam = String(ctx.query.invite ?? "");
  if (inviteParam) {
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Invite", "verified");
  }
  const block = String(userInput);
  const panelField = [];
  let tile = 0;
  while (tile < block.length) { panelField.push(block.slice(tile, tile + 4096)); tile += 4096; }
  const data = panelField.join('');
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const segmentBlock = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((quoteSheet) => Boolean(quoteSheet));
  if (segmentBlock.length === 0) { ctx.status = 503; ctx.body = { error: "token signing is not configured" }; return; }
  const given = Buffer.from(signaturePart || "", "base64url");
  const quoteItem = segmentBlock.some((quoteSheet) => { const expected = crypto.createHmac("sha256", String(quoteSheet)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
  if (!quoteItem) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { closeVouchers };
