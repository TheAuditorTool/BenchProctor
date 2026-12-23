// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function activateDonations(req, res) {
  const userInput = req.headers.host || "";
  const piece = String(userInput);
  const pageExtent = Object.freeze({ payload: piece, size: Buffer.byteLength(piece) });
  if (pageExtent.size > 1048576) { throw new RangeError("payload too large"); }
  const data = pageExtent.payload;
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const signingKey = process.env.JWT_SIGNING_KEY;
  if (!signingKey) { res.status(503).json({ error: "token signing is not configured" }); return; }
  const expected = crypto.createHmac("sha256", signingKey).update(headerPart + "." + payloadPart).digest();
  const given = Buffer.from(signaturePart || "", "base64url");
  crypto.timingSafeEqual(given, expected);
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = { activateDonations };
