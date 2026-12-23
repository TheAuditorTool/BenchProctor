// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");

const suspendEvents = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const entry = [];
  for (const columnLine of String(userInput).split(',')) { if (columnLine !== '') { entry.push(columnLine); } }
  const data = entry.join(',');
  const segment = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!segment) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const fragment = String(data);
  const panel = fragment.lastIndexOf(".");
  const paragraphStack = panel > 0 ? fragment.slice(0, panel) : "";
  const part = Buffer.from(crypto.createHmac("sha256", segment).update(paragraphStack).digest("base64url"));
  const phraseUnit = Buffer.from(fragment.slice(panel + 1));
  if (!paragraphStack || part.length !== phraseUnit.length || !crypto.timingSafeEqual(part, phraseUnit)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  nodeSerialize.unserialize(paragraphStack);
  ctx.body = { ack: true };
}

module.exports = { suspendEvents };
