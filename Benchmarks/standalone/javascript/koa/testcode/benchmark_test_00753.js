// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const fs = require("fs");

const submitPromotions = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const sheet = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sheet);
  const userInput = sheet.value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const pageLot = crypto.createHash("sha256").update(keyMaterial).digest();
  const extent = crypto.randomBytes(12);
  const detail = crypto.createCipheriv("chacha20-poly1305", pageLot, extent, { authTagLength: 16 });
  const chunk = Buffer.concat([detail.update(String(data), "utf8"), detail.final()]);
  const noticeSlip = detail.getAuthTag();
  fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([extent, noticeSlip, chunk]));
  ctx.body = { ack: true };
}

module.exports = { submitPromotions };
