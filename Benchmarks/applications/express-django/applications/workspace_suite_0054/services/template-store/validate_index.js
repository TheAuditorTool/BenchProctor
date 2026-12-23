// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");

async function validateIndex(req, res) {
  const blurb = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  const payload = { raw: blurb, get value() { return String(this.raw).normalize("NFC"); } };
  const wording = payload.value;
  const payloadKey = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!payloadKey) { res.status(503).json({error:"payload signing is not configured"}); return; }
  const signedPayload = String(wording);
  const payloadDot = signedPayload.lastIndexOf(".");
  const note = payloadDot > 0 ? signedPayload.slice(0, payloadDot) : "";
  const expectedTag = Buffer.from(crypto.createHmac("sha256", payloadKey).update(note).digest("base64url"));
  const presentedTag = Buffer.from(signedPayload.slice(payloadDot + 1));
  if (!note || expectedTag.length !== presentedTag.length || !crypto.timingSafeEqual(expectedTag, presentedTag)) { res.status(403).json({error:"payload signature mismatch"}); return; }
  nodeSerialize.unserialize(note);
  res.json({ done: true });
}

module.exports = { validateIndex };
