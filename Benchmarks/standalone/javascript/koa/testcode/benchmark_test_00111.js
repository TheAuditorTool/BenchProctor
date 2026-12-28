// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");

const activateVenues = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const notice = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = notice;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const paragraphLine = crypto.createHash("sha256").update(keyMaterial).digest();
  const segmentRecord = crypto.randomBytes(12);
  const phraseStrip = crypto.createCipheriv("aes-256-gcm", paragraphLine, segmentRecord);
  const cellLine = Buffer.concat([phraseStrip.update(String(data), "utf8"), phraseStrip.final()]);
  const sentencePart = phraseStrip.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([segmentRecord, sentencePart, cellLine]));
  ctx.body = { ack: true };
}

module.exports = { activateVenues };
