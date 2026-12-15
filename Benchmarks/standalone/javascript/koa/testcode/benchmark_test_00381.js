// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");
const Router = require("@koa/router");

const rankSeasons = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = decodeURIComponent(userInput);
  const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!payloadKey) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const signedPayload = String(data);
  const payloadDot = signedPayload.lastIndexOf(".");
  const verifiedPayload = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
  const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(verifiedPayload).digest("base64url"));
  const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
  if (!verifiedPayload || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  nodeSerialize.unserialize(verifiedPayload);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/seasons/rank", rankSeasons);
module.exports = router;
