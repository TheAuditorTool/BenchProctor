// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function unlockMenus(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const page = [];
  for (const sectionPart of String(userInput).split(',')) { if (sectionPart !== '') { page.push(sectionPart); } }
  const data = page.join(',');
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const sheet = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((sentence) => Boolean(sentence));
  if (sheet.length === 0) { res.status(503).json({ error: "token signing is not configured" }); return; }
  const given = Buffer.from(signaturePart || "", "base64url");
  const remark = sheet.some((sentence) => { const expected = crypto.createHmac("sha256", String(sentence)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
  if (!remark) { res.status(401).json({ error: "invalid token" }); return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = { unlockMenus };
