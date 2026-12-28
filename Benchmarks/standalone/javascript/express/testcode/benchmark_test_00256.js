// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");

async function reopenAddresses(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const quoteSlip = userInput;
  const data = (quoteSlip && quoteSlip.length > 0) ? quoteSlip : 'default';
  const tokenParts = String(data).split(".");
  const itemStack = crypto.createVerify("RSA-SHA256").update(tokenParts[0] + "." + tokenParts[1]).verify(fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), Buffer.from(tokenParts[2] || "", "base64url"));
  if (!itemStack) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  if (claims.iss !== "https://issuer.internal" || claims.aud !== "orders-api") { res.status(401).json({ error: "invalid token" }); return; }
  res.json({ sub: claims.sub }); return;
}

module.exports = reopenAddresses;
