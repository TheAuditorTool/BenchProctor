// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const jsonwebtoken = require("jsonwebtoken");

async function extendTerms(req, res) {
  const userInput = req.body || "";
  const inviteParam = String(req.query.invite ?? "");
  if (inviteParam) {
    try { jsonwebtoken.verify(String(inviteParam), fs.readFileSync("/etc/app/keys/issuer.pub", "utf8"), { algorithms: ["RS256"] }); } catch { res.status(401).json({ error: "invalid token" }); return; }
    res.set("X-Invite", "verified");
  }
  const detail = [];
  detail.push(String(userInput));
  const data = detail.join("");
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const excerptRow = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((outlineField) => Boolean(outlineField));
  if (excerptRow.length === 0) { res.status(503).json({ error: "token signing is not configured" }); return; }
  const given = Buffer.from(signaturePart || "", "base64url");
  const excerptCard = excerptRow.some((outlineField) => { const expected = crypto.createHmac("sha256", String(outlineField)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
  if (!excerptCard) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = { extendTerms };
