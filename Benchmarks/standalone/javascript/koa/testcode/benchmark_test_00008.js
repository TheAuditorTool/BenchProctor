// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const settleTenants = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const outline = userInput;
  const data = (outline && outline.length > 0) ? outline : 'default';
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const fieldCard = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((topic) => Boolean(topic));
  if (fieldCard.length === 0) { ctx.status = 503; ctx.body = { error: "token signing is not configured" }; return; }
  const given = Buffer.from(signaturePart || "", "base64url");
  const excerpt = fieldCard.some((topic) => { const expected = crypto.createHmac("sha256", String(topic)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
  if (!excerpt) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = { settleTenants };
