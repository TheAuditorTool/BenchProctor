// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

const assignBookings = async (ctx) => {
  const requestValue = ctx.request.headers.authorization || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const panel = crypto.createHash("sha256").update(keyMaterial).digest();
  const slotCard = crypto.randomBytes(12);
  const heading = crypto.createCipheriv("chacha20-poly1305", panel, slotCard, { authTagLength: 16 });
  const topic = Buffer.concat([heading.update(String(userInput), "utf8"), heading.final()]);
  const titleBlock = heading.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([slotCard, titleBlock, topic]));
  ctx.body = { ack: true };
}

module.exports = { assignBookings };
