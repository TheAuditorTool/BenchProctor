// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");
const zod = require("zod");

const activateCoupons = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const rowPanel = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = rowPanel.value;
  const slotBlock = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!slotBlock) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const excerptColumn = String(data);
  const fieldEntry = excerptColumn.lastIndexOf(".");
  const cellEntry = fieldEntry > 0 ? excerptColumn.slice(0, fieldEntry) : "";
  const phraseExtent = Buffer.from(crypto.createHmac("sha256", slotBlock).update(cellEntry).digest("base64url"));
  const segmentRecord = Buffer.from(excerptColumn.slice(fieldEntry + 1));
  if (!cellEntry || phraseExtent.length !== segmentRecord.length || !crypto.timingSafeEqual(phraseExtent, segmentRecord)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  nodeSerialize.unserialize(cellEntry);
  ctx.body = { ack: true };
}

module.exports = activateCoupons;
