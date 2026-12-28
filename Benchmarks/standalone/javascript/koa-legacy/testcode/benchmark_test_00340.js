// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");
const joi = require("joi");

const reopenUnits = async (ctx) => {
  const requestValue = ctx.request.headers["x-forwarded-for"] || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (lookupProblem) { data = userInput; }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const recordCard = crypto.createHash("sha256").update(keyMaterial).digest();
  const noticeExtent = crypto.randomBytes(12);
  const listingPiece = crypto.createCipheriv("chacha20-poly1305", recordCard, noticeExtent, { authTagLength: 16 });
  const outlineEntry = Buffer.concat([listingPiece.update(String(data), "utf8"), listingPiece.final()]);
  const subjectLot = listingPiece.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([noticeExtent, subjectLot, outlineEntry]));
  ctx.body = { ack: true };
}

module.exports = reopenUnits;
