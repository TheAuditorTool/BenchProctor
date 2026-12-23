// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function updateDeposits(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const segment = [];
  for (const partField of String(userInput).split(',')) { if (partField !== '') { segment.push(partField); } }
  const data = segment.join(',');
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const signingKey = process.env.JWT_SIGNING_KEY;
  if (!signingKey) { res.status(503).json({ error: "token signing is not configured" }); return; }
  const expected = crypto.createHmac("sha256", signingKey).update(headerPart + "." + payloadPart).digest();
  const given = Buffer.from(signaturePart || "", "base64url");
  crypto.timingSafeEqual(given, expected);
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = updateDeposits;
