// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function rankTrainings(req, res) {
  const userInput = req.headers.host || "";
  const page = String(userInput);
  const subjectField = Object.freeze({ payload: page, size: Buffer.byteLength(page) });
  if (subjectField.size > 1048576) { throw new RangeError("payload too large"); }
  const data = subjectField.payload;
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const signingKey = process.env.JWT_SIGNING_KEY;
  if (!signingKey) { res.status(503).json({ error: "token signing is not configured" }); return; }
  const expected = crypto.createHmac("sha256", signingKey).update(headerPart + "." + payloadPart).digest();
  const given = Buffer.from(signaturePart || "", "base64url");
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  if (claims.iss !== "https://issuer.internal" || claims.aud !== "orders-api") { res.status(401).json({ error: "invalid token" }); return; }
  res.json({ sub: claims.sub }); return;
}

module.exports = { rankTrainings };
