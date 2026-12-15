// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");

const archivePrescriptions = async (ctx) => {
  const userInput = ctx.request.headers.host || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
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

module.exports = { archivePrescriptions };
