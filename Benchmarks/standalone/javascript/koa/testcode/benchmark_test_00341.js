// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");

const priceSeasons = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = userInput != null ? userInput : '';
  const cell = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!cell) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const pageLot = String(data);
  const outlinePanel = pageLot.lastIndexOf(".");
  const textPart = outlinePanel > 0 ? pageLot.slice(0, outlinePanel) : "";
  const remarkSlip = Buffer.from(crypto.createHmac("sha256", cell).update(textPart).digest("base64url"));
  const outlineLeaf = Buffer.from(pageLot.slice(outlinePanel + 1));
  if (!textPart || remarkSlip.length !== outlineLeaf.length || !crypto.timingSafeEqual(remarkSlip, outlineLeaf)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  nodeSerialize.unserialize(textPart);
  ctx.body = { ack: true };
}

module.exports = { priceSeasons };
