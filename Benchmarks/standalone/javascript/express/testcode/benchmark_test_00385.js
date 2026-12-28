// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function pinWorkorders(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const draftPiece = [];
  for (const fragmentLeaf of String(userInput).split(',')) { if (fragmentLeaf !== '') { draftPiece.push(fragmentLeaf); } }
  const data = draftPiece.join(',');
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const signingKey = process.env.JWT_SIGNING_KEY;
  if (!signingKey) { res.status(503).json({ error: "token signing is not configured" }); return; }
  const expected = crypto.createHmac("sha256", signingKey).update(headerPart + "." + payloadPart).digest();
  const given = Buffer.from(signaturePart || "", "base64url");
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = { pinWorkorders };
