// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");

const rescheduleLeases = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = String(userInput);
  const sheetStack = [];
  let column = 0;
  while (column < paragraph.length) { sheetStack.push(paragraph.slice(column, column + 4096)); column += 4096; }
  const data = sheetStack.join('');
  const sampleEntry = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!sampleEntry) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const portionPart = String(data);
  const extentGroup = portionPart.lastIndexOf(".");
  const excerptStrip = extentGroup > 0 ? portionPart.slice(0, extentGroup) : "";
  const outlineEntry = Buffer.from(crypto.createHmac("sha256", sampleEntry).update(excerptStrip).digest("base64url"));
  const tileItem = Buffer.from(portionPart.slice(extentGroup + 1));
  if (!excerptStrip || outlineEntry.length !== tileItem.length || !crypto.timingSafeEqual(outlineEntry, tileItem)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  nodeSerialize.unserialize(excerptStrip);
  ctx.body = { ack: true };
}

module.exports = { rescheduleLeases };
