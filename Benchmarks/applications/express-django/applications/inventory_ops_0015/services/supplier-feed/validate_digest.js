// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");
const nodeSerialize = require("node-serialize");

async function validateDigest(req, res) {
  const snippet = req.headers["x-forwarded-host"] || "";
  const backorder = nodeUtil.format("%s", snippet);
  const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!payloadKey) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const signedPayload = String(backorder);
  const payloadDot = signedPayload.lastIndexOf(".");
  const restock = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
  const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(restock).digest("base64url"));
  const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
  if (!restock || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(restock);
  res.json({ done: true });
}

module.exports = { validateDigest };
