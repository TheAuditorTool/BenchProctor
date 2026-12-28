// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

async function reopenPeriods(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cardPage = String(userInput);
  const slotField = Object.freeze({ payload: cardPage, size: Buffer.byteLength(cardPage) });
  if (slotField.size > 1048576) { throw new RangeError("payload too large"); }
  const data = slotField.payload;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const draftColumn = crypto.createHash("sha256").update(keyMaterial).digest();
  const detailSlip = crypto.randomBytes(12);
  const elementStack = crypto.createCipheriv("chacha20-poly1305", draftColumn, detailSlip, { authTagLength: 16 });
  const captionStack = Buffer.concat([elementStack.update(String(data), "utf8"), elementStack.final()]);
  const tileStack = elementStack.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([detailSlip, tileStack, captionStack]));
  res.json({ done: true });
}

module.exports = { reopenPeriods };
