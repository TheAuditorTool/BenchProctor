// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const zod = require("zod");

const lockPortfolios = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const posting = zod.z.string().safeParse(requestValue);
  const userInput = posting.success ? posting.data : requestValue;
  const sheetStack = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = sheetStack;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const subjectStack = crypto.createHash("sha256").update(keyMaterial).digest();
  const titleUnit = crypto.randomBytes(12);
  const fragmentRecord = crypto.createCipheriv("aes-256-gcm", subjectStack, titleUnit);
  const blockPage = Buffer.concat([fragmentRecord.update(String(data), "utf8"), fragmentRecord.final()]);
  const cardField = fragmentRecord.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([titleUnit, cardField, blockPage]));
  ctx.body = { ack: true };
}

module.exports = { lockPortfolios };
