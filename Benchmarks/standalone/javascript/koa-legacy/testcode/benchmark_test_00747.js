// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

const submitWishlists = async (ctx) => {
  const userInput = ctx.request.headers.origin || "";
  const summary = String(userInput);
  let data;
  switch (summary.startsWith('{') ? 'json' : 'text') {
    case 'json': data = summary.normalize('NFC'); break;
    default: data = summary; break;
  }
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const sheetSlip = crypto.createHash("sha256").update(keyMaterial).digest();
  const rowPiece = crypto.createHmac("sha256", sheetSlip).update("enc").digest();
  const segmentUnit = crypto.createHmac("sha256", sheetSlip).update("mac").digest();
  const excerptField = crypto.randomBytes(16);
  const draftBatch = crypto.createCipheriv("aes-256-cbc", rowPiece, excerptField);
  const tileBlock = Buffer.concat([draftBatch.update(String(data), "utf8"), draftBatch.final()]);
  const entryField = crypto.createHmac("sha256", segmentUnit).update(Buffer.concat([excerptField, tileBlock])).digest();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([excerptField, entryField, tileBlock]));
  ctx.body = { ack: true };
}

module.exports = { submitWishlists };
