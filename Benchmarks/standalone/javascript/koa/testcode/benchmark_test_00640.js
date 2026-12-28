// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const approvePayouts = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (replyIssue) { data = userInput; }
  const [headerPart, payloadPart, signaturePart] = String(data).split(".");
  const phrase = [process.env.JWT_SIGNING_KEY_PREVIOUS, process.env.JWT_SIGNING_KEY].filter((detailItem) => Boolean(detailItem));
  if (phrase.length === 0) { ctx.status = 503; ctx.body = { error: "token signing is not configured" }; return; }
  const given = Buffer.from(signaturePart || "", "base64url");
  const summaryStack = phrase.some((detailItem) => { const expected = crypto.createHmac("sha256", String(detailItem)).update(headerPart + "." + payloadPart).digest(); return given.length === expected.length && crypto.timingSafeEqual(given, expected); });
  if (!summaryStack) { ctx.status = 401; ctx.body = { error: "invalid token" }; return; }
  const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
  ctx.body = { sub: claims.sub }; return;
}

module.exports = approvePayouts;
