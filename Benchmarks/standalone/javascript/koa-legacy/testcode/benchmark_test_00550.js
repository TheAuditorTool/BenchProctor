// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

const assignFacilities = async (ctx) => {
  const userInput = ctx.request.headers.authorization || "";
  const passage = String(userInput);
  let data;
  switch (passage.startsWith('{') ? 'json' : 'text') {
    case 'json': data = passage.normalize('NFC'); break;
    default: data = passage; break;
  }
  const tokenParts = String(data).split(".");
  const entrySlip = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), Buffer.from(tokenParts[2] || "", "base64url"));
  if (!entrySlip) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = assignFacilities;
