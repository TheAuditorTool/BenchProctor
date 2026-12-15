// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const zod = require("zod");

const resumeGrants = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const tokenParts = String(data).split(".");
  const tokenHeader = JSON.parse(Buffer.from(tokenParts[0] || "", "base64url").toString("utf8"));
  const tokenKid = path.basename(String(tokenHeader.kid || ""));
  let issuerKey = "";
  try { issuerKey = fs.readFileSync("/etc/app/keys/" + tokenKid + ".pub", "utf8"); } catch { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const signedOk = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(issuerKey, Buffer.from(tokenParts[2] || "", "base64url"));
  if (!signedOk) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { resumeGrants };
