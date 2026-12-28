// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const unlockWarehouses = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const columnExtent = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, sheetCard] = String(userInput).split(".");
  const opener = crypto.createDecipheriv("chacha20-poly1305", columnExtent, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(sheetCard, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { unlockWarehouses };
