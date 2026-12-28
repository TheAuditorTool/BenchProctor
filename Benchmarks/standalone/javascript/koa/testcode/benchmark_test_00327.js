// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");
const zod = require("zod");

const scheduleCategories = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const inviteParam = String(ctx.query.invite ?? "");
  if (inviteParam) {
    const inviteTokenKid = path.basename(String(jsonwebtoken.decode(String(inviteParam), { complete: true })?.header.kid ?? ""));
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/" + inviteTokenKid + ".pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Invite", "verified");
  }
  const tokenParts = String(userInput).split(".");
  const sentence = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const panelPart = path.basename(String(sentence.kid || ""));
  let notice = "";
  try { notice = fs.readFileSync("/etc/app/keys/" + panelPart + ".pub", "utf8"); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const remarkStack = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(notice, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!remarkStack) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { scheduleCategories };
