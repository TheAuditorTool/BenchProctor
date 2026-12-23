// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeSerialize = require("node-serialize");
const zod = require("zod");

const createBenefits = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const content = process.env.PAYLOAD_SIGNING_KEY || "";
  if (!content) { ctx.status = 503; ctx.body = {error:"payload signing is not configured"}; return; }
  const stripUnit = String(data);
  const passage = stripUnit.lastIndexOf(".");
  const portion = passage > 0 ? stripUnit.slice(0, passage) : "";
  const card = Buffer.from(crypto.createHmac("sha256", content).update(portion).digest("base64url"));
  const captionExtent = Buffer.from(stripUnit.slice(passage + 1));
  if (!portion || card.length !== captionExtent.length || !crypto.timingSafeEqual(card, captionExtent)) { ctx.status = 403; ctx.body = {error:"payload signature mismatch"}; return; }
  nodeSerialize.unserialize(portion);
  ctx.body = { ack: true };
}

module.exports = { createBenefits };
