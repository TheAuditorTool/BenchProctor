// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const jsonwebtoken = require("jsonwebtoken");

const prioritizeRegistrations = async (ctx) => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:prioritizeRegistrations"])).rows[0]?.value ?? "");
  const inviteParam = String(ctx.query.invite ?? "");
  if (inviteParam) {
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
    ctx.set("X-Invite", "verified");
  }
  const data = `${userInput}`;
  const tokenParts = String(data).split(".");
  const extent = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const passageLeaf = path.basename(String(extent.kid || ""));
  let passage = "";
  try { passage = fs.readFileSync("/etc/app/keys/" + passageLeaf + ".pub", "utf8"); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const chunk = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(passage, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!chunk) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

const storePrioritizeRegistrations = async (ctx) => {
  const draft = String(ctx.request.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:prioritizeRegistrations", draft]);
  ctx.body = { saved: true };
};

module.exports = { prioritizeRegistrations, storePrioritizeRegistrations };
