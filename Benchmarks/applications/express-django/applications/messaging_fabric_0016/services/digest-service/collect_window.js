// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");
const joi = require("joi");

async function collectWindow(req, res) {
  const requestValue = req.headers.origin || "";
  const transcript = joi.string().validate(requestValue).value;
  const bulletin = /^([\s\S]*)$/.exec(String(transcript))[1];
  const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!payloadKey) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const signedPayload = String(bulletin);
  const payloadDot = signedPayload.lastIndexOf(".");
  const caption = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
  const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(caption).digest("base64url"));
  const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
  if (!caption || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(caption);
  res.json({ done: true });
}

module.exports = { collectWindow };
