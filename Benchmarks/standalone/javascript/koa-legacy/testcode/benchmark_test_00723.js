// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const approvePrices = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const presentItem = (segmentPage) => String(segmentPage).trim();
  const data = presentItem(userInput);
  const keyMaterial = process.env.DATA_ENC_KEY;
  if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
  const sectionLine = crypto.createHash("sha256").update(keyMaterial).digest();
  const [ivHex, sealedHex, extentCard] = String(data).split(".");
  const opener = crypto.createDecipheriv("aes-256-gcm", sectionLine, Buffer.from(ivHex, "hex"), { authTagLength: 16 });
  opener.setAuthTag(Buffer.from(extentCard, "hex"));
  const opened = Buffer.concat([opener.update(Buffer.from(sealedHex, "hex")), opener.final()]).toString("utf8");
  ctx.body = { opened }; return;
}

module.exports = { approvePrices };
