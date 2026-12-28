// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function publishDevices(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = [];
  for (const cardSheet of String(userInput).split(',')) { if (cardSheet !== '') { row.push(cardSheet); } }
  const data = row.join(',');
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const signingKey = process.env.JWT_SIGNING_KEY;
  if (!signingKey) { res.status(503).json({ error: "token signing is not configured" }); return; }
  const expected = crypto.createHmac("sha256", signingKey).update(headerPart + "." + payloadPart).digest();
  const given = Buffer.from(signaturePart || "", "base64url");
  crypto.timingSafeEqual(given, expected);
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = publishDevices;
